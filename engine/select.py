"""Shortlist for the tournament: drop fatal flaws, combine screen scores with measured novelty, cap per cluster.

Usage: python -m engine.select round1 --top 24 --per-cluster 3
"""
import argparse

from engine.common import read_jsonl, write_jsonl
from engine.novelty import cluster, embed

WEIGHTS = {"nonobvious": 2.0, "trigger": 1.5, "payer": 1.0, "size": 1.0, "demo": 0.5}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("round")
    ap.add_argument("--top", type=int, default=24)
    ap.add_argument("--per-cluster", type=int, default=3)
    a = ap.parse_args()
    ideas = read_jsonl(f"data/candidates/{a.round}.jsonl")
    # one or more screening judges (e.g. -screen.jsonl, -screen-claude.jsonl, -screen-gpt.jsonl): average scores, any fatal flag counts
    screen = {}
    for s in read_jsonl(f"data/candidates/{a.round}-screen*.jsonl"):
        cur = screen.setdefault(s["id"], {"n": 0, "fatal": [], **{k: 0 for k in WEIGHTS}})
        cur["n"] += 1
        for k in WEIGHTS:
            cur[k] += s[k]
        if s.get("fatal"):
            cur["fatal"].append(s["fatal"])
    for cur in screen.values():
        for k in WEIGHTS:
            cur[k] /= cur["n"]
        cur["fatal"] = " | ".join(cur["fatal"]) if len(cur["fatal"]) == cur["n"] else ""  # fatal only if every screener says so
    labels = cluster(embed(ideas), 0.5)
    for i, l in zip(ideas, labels):
        s = screen[i["id"]]
        i["cluster"] = int(l)
        i["fatal"] = s.get("fatal", "")
        i["screen"] = round(sum(w * s[k] for k, w in WEIGHTS.items()) / sum(WEIGHTS.values()), 2)
        i["score"] = round(i["screen"] + 10 * (i["novelty"] - 0.5), 2)  # novelty 0.6 adds +1
    alive = sorted([i for i in ideas if not i["fatal"]], key=lambda i: -i["score"])
    shortlist, per = [], {}
    for i in alive:
        if per.get(i["cluster"], 0) < a.per_cluster and len(shortlist) < a.top:
            shortlist.append(i)
            per[i["cluster"]] = per.get(i["cluster"], 0) + 1
    write_jsonl(f"data/candidates/{a.round}-shortlist.jsonl", shortlist)
    print(f"{len(ideas)} ideas, {len(ideas) - len(alive)} fatal, shortlist {len(shortlist)}:")
    for i in shortlist:
        print(f"{i['score']:.2f} (screen {i['screen']:.2f}, novelty {i['novelty']:.2f}) {i['name']}")


if __name__ == "__main__":
    main()
