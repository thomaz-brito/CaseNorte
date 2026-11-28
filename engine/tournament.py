"""Pairwise tournament.

LLM judges are more reliable comparing two ideas than scoring one in isolation. Every pair is judged twice,
in both orders, to expose position bias. Rankings come from a Bradley-Terry fit.

  pairs  -> writes runs/<name>-pairs.jsonl: each idea meets ~`rounds` random opponents, both orders
  rank   -> reads judgments {pair_id, judge, first, second, winner} and prints ranking + bias diagnostics

Usage:
  python -m engine.tournament pairs data/candidates/round1.jsonl --rounds 4
  python -m engine.tournament rank data/candidates/round1.jsonl runs/round1-judgments.jsonl
"""
import argparse
import random
from collections import defaultdict
from pathlib import Path

import numpy as np

from engine.common import read_jsonl, write_jsonl


def make_pairs(ideas, rounds, seed=7):
    rng = random.Random(seed)
    ids = [i["id"] for i in ideas]
    seen, pairs = set(), []
    for _ in range(rounds):
        order = ids[:]
        rng.shuffle(order)
        for a, b in zip(order[::2], order[1::2]):
            key = tuple(sorted((a, b)))
            if key in seen:
                continue
            seen.add(key)
            pid = f"{key[0]}__{key[1]}"
            pairs += [{"pair_id": pid, "first": a, "second": b}, {"pair_id": pid, "first": b, "second": a}]
    return pairs


def bradley_terry(ids, judgments, iters=500):
    idx = {k: n for n, k in enumerate(ids)}
    wins = np.zeros((len(ids), len(ids)))
    for j in judgments:
        if j["winner"] in idx:
            loser = j["second"] if j["winner"] == j["first"] else j["first"]
            wins[idx[j["winner"]], idx[loser]] += 1
    p = np.ones(len(ids))
    games = wins + wins.T
    for _ in range(iters):  # Hunter's MM algorithm, with a tiny prior to keep unbeaten ideas finite
        denom = (games / (p[:, None] + p[None, :] + 1e-12)).sum(1) + 0.1 / (p + 1)
        p = (wins.sum(1) + 0.1) / denom
        p /= p.mean()
    return dict(zip(ids, np.log(p)))


def diagnostics(judgments):
    by_pair = defaultdict(list)
    for j in judgments:
        by_pair[(j["pair_id"], j["judge"])].append(j)
    both = [v for v in by_pair.values() if len(v) == 2]
    consistent = sum(v[0]["winner"] == v[1]["winner"] for v in both)
    first_wins = sum(j["winner"] == j["first"] for j in judgments)
    print(f"position consistency: {consistent}/{len(both)} pairs gave the same winner in both orders")
    print(f"first-position win rate: {first_wins / max(len(judgments), 1):.0%} (50% = no position bias)")
    judges = sorted({j["judge"] for j in judgments})
    for jd in judges:  # shortcut detector: a judge that scored ideas once and templated the pairs
        js = [j for j in judgments if j["judge"] == jd]
        uniq = len({j.get("reason", "") for j in js}) / max(len(js), 1)
        pairs = defaultdict(list)
        for j in js:
            pairs[j["pair_id"]].append(j["winner"])
        cons = sum(len(set(v)) == 1 for v in pairs.values() if len(v) == 2) / max(len(pairs), 1)
        flag = "  <-- SUSPICIOUS: templated or not really pairwise" if uniq < 0.5 or cons == 1.0 else ""
        print(f"{jd}: distinct reasons {uniq:.0%}, order-consistency {cons:.0%}{flag}")
    if len(judges) > 1:
        verdict = defaultdict(dict)
        for j in judgments:
            verdict[(j["pair_id"], j["first"])][j["judge"]] = j["winner"]
        for a in judges:
            for b in judges:
                if a < b:
                    common = [v for v in verdict.values() if a in v and b in v]
                    agree = sum(v[a] == v[b] for v in common)
                    print(f"agreement {a} vs {b}: {agree}/{len(common)}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["pairs", "rank"])
    ap.add_argument("ideas")
    ap.add_argument("judgments", nargs="?")
    ap.add_argument("--rounds", type=int, default=4)
    a = ap.parse_args()
    ideas = read_jsonl(a.ideas)
    if a.cmd == "pairs":
        out = f"runs/{Path(a.ideas).stem}-pairs.jsonl"
        pairs = make_pairs(ideas, a.rounds)
        write_jsonl(out, pairs)
        print(f"{len(pairs)} judgments to make -> {out}")
        return
    judgments = read_jsonl(a.judgments)
    names = {i["id"]: i["name"] for i in ideas}
    for judge in sorted({j["judge"] for j in judgments}) + ["ALL"]:
        js = judgments if judge == "ALL" else [j for j in judgments if j["judge"] == judge]
        score = bradley_terry(list(names), js)
        print(f"\n== {judge} ==")
        for k, s in sorted(score.items(), key=lambda kv: -kv[1])[:15]:
            print(f"{s:+.2f}  {names[k]}")
    print()
    diagnostics(judgments)


if __name__ == "__main__":
    main()
