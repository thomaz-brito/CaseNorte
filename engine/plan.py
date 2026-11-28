"""Builds generation jobs from the world premises (stage 2).

  cascade   -> one job per selected premise
  collision -> pairs of premises from different domains, chosen far apart in embedding space
  inversion -> one job per "solution that is winning today"

Usage: python -m engine.plan round1 --cascade 12 --collisions 14 --shards 6
Writes runs/<round>-jobs.jsonl (each job has its fully rendered prompt and a shard number).
"""
import argparse
import random

import numpy as np

from engine.common import ROOT, read_jsonl, write_jsonl

OBVIOUS = ("extreme heat and cooling; elder care with sensors; deepfake/provenance; skill credentials and reskilling; "
           "water leaks and aquifers; Amazon telehealth and drones; rooftop solar and batteries; carbon/supply-chain "
           "verification; AI tutors for public schools; parametric flood insurance")

INVERSIONS = [
    "GLP-1 weight-loss drugs become cheap generics and mass-market",
    "Pix becomes the default way every Brazilian pays and gets paid",
    "Online distance learning (EAD) becomes the main entry door to higher education",
    "Regulated online betting becomes a mass, legal habit",
    "AI agents handle most customer service, scheduling and shopping on people's behalf",
    "Robotaxis and autonomous trucks work reliably in large cities and highways",
    "Personal AI companions/assistants become as common as smartphones",
    "Dengue is largely controlled by vaccine and Wolbachia mosquitoes",
]


def render(name, **kw):
    text = (ROOT / f"prompts/gen_{name}.md").read_text(encoding="utf-8")
    for k, v in kw.items():
        text = text.replace("{{" + k + "}}", v)
    return text.replace("{{OBVIOUS}}", OBVIOUS)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("round")
    ap.add_argument("--cascade", type=int, default=12)
    ap.add_argument("--collisions", type=int, default=14)
    ap.add_argument("--shards", type=int, default=6)
    ap.add_argument("--seed", type=int, default=7)
    a = ap.parse_args()
    rng = random.Random(a.seed)
    world = read_jsonl("data/world/*.jsonl") + read_jsonl("data/seeds/*.jsonl")
    for k, w in enumerate(world):
        w.setdefault("id", f"w{k:03d}")

    from engine.novelty import embed
    vecs = embed([{"problem": w["premise"]} for w in world])
    jobs = []

    # cascade: prefer high-probability premises, sampled across domains
    by_domain = {}
    for w in sorted(world, key=lambda w: -float(w.get("probability", 0.5))):
        by_domain.setdefault(w["domain"], []).append(w)
    picks, doms = [], list(by_domain)
    while len(picks) < a.cascade and any(by_domain.values()):
        for d in doms:
            if by_domain[d] and len(picks) < a.cascade:
                picks.append(by_domain[d].pop(rng.randrange(min(4, len(by_domain[d])))))
    for w in picks:
        jobs.append({"op": "cascade", "inputs": [w["id"]], "prompt": render("cascade", PREMISE=w["premise"])})

    # collision: random cross-domain pairs, keep the most distant ones
    sims = vecs @ vecs.T
    cands = [(i, j) for i in range(len(world)) for j in range(i + 1, len(world))
             if world[i]["domain"] != world[j]["domain"]]
    rng.shuffle(cands)
    used, chosen = {}, []
    for i, j in sorted(cands[:600], key=lambda p: sims[p]):  # most distant first, each premise used at most twice
        if used.get(i, 0) < 2 and used.get(j, 0) < 2 and len(chosen) < a.collisions:
            chosen.append((i, j))
            used[i] = used.get(i, 0) + 1
            used[j] = used.get(j, 0) + 1
    for i, j in chosen:
        jobs.append({"op": "collision", "inputs": [world[i]["id"], world[j]["id"]],
                     "prompt": render("collision", PREMISE_A=world[i]["premise"], PREMISE_B=world[j]["premise"])})

    for s in INVERSIONS:
        jobs.append({"op": "inversion", "inputs": [s], "prompt": render("inversion", SOLUTION=s)})

    rng.shuffle(jobs)
    for k, j in enumerate(jobs):
        j["job_id"] = f"{a.round}-j{k:02d}"
        j["shard"] = k % a.shards
    write_jsonl(f"runs/{a.round}-jobs.jsonl", jobs)
    print(f"{len(jobs)} jobs ({sum(j['op']=='cascade' for j in jobs)} cascade, "
          f"{sum(j['op']=='collision' for j in jobs)} collision, {sum(j['op']=='inversion' for j in jobs)} inversion) "
          f"in {a.shards} shards -> runs/{a.round}-jobs.jsonl")


if __name__ == "__main__":
    main()
