"""Do the judges rank the anchor ideas the way the human does? Kendall tau per judge role.

Usage: python -m engine.calibrate
"""
from scipy.stats import kendalltau

from engine.common import read_jsonl
from engine.tournament import bradley_terry

anchors = read_jsonl("data/anchors.jsonl")
human = {a["aid"]: a["human_rank"] for a in anchors}
names = {a["aid"]: a["name"] for a in anchors}
js = read_jsonl("runs/calib-*.jsonl")
for judge in sorted({j["judge"] for j in js}) + ["ALL"]:
    sub = js if judge == "ALL" else [j for j in js if j["judge"] == judge]
    s = bradley_terry(list(human), sub)
    order = sorted(human, key=lambda k: -s[k])
    tau, p = kendalltau([human[k] for k in order], range(1, len(order) + 1))
    print(f"{judge:<12} tau={tau:+.2f} (p={p:.2f})  " + " > ".join(names[k] for k in order))
print("human        " + " > ".join(a["name"] for a in sorted(anchors, key=lambda a: a["human_rank"])))
