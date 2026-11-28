"""Anti-obvious filter.

The baseline corpus (ideas from models given no context) approximates what AI suggests by default.
  map    -> clusters the baseline and draws a 2D map (the "cloud of the obvious")
  score  -> novelty of candidate ideas = distance to their nearest baseline neighbours

Usage:
  python -m engine.novelty map
  python -m engine.novelty score data/candidates/round1.jsonl
"""
import sys

import numpy as np

from engine.common import ROOT, idea_text, read_jsonl, write_jsonl

MODEL = "paraphrase-multilingual-MiniLM-L12-v2"
BASELINE = "data/baseline/*.jsonl"
_model = None


def embed(ideas):
    global _model
    if _model is None:
        from sentence_transformers import SentenceTransformer
        _model = SentenceTransformer(MODEL)
    return _model.encode([idea_text(i) for i in ideas], normalize_embeddings=True)


def cluster(vecs, threshold=0.55):
    from sklearn.cluster import AgglomerativeClustering
    if len(vecs) < 2:
        return np.zeros(len(vecs), dtype=int)
    return AgglomerativeClustering(
        n_clusters=None, distance_threshold=threshold, metric="cosine", linkage="average"
    ).fit_predict(vecs)


def project_2d(vecs):
    if len(vecs) >= 15:
        import umap
        return umap.UMAP(n_neighbors=min(15, len(vecs) - 1), metric="cosine", random_state=7).fit_transform(vecs)
    from sklearn.decomposition import PCA
    return PCA(n_components=2).fit_transform(vecs)


def cmd_map(out="runs/baseline-map.png"):
    base = read_jsonl(BASELINE)
    vecs = embed(base)
    labels = cluster(vecs)
    sources = sorted({b["source"] for b in base})
    groups = {}
    for b, l in zip(base, labels):
        groups.setdefault(int(l), []).append(b)
    print(f"{len(base)} baseline ideas from {len(sources)} sources -> {len(groups)} clusters\n")
    for l, items in sorted(groups.items(), key=lambda kv: -len(kv[1])):
        srcs = {i["source"] for i in items}
        if len(items) > 1:
            print(f"[{len(items)} ideas, {len(srcs)}/{len(sources)} sources] " + " · ".join(i["name"] for i in items))
    singles = [items[0]["name"] for items in groups.values() if len(items) == 1]
    print(f"\nsingletons ({len(singles)}): " + " · ".join(singles))

    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    xy = project_2d(vecs)
    fig, ax = plt.subplots(figsize=(10, 7), dpi=160)
    markers = dict(zip(sources, "osD^v"))
    for s in sources:
        idx = [k for k, b in enumerate(base) if b["source"] == s]
        ax.scatter(xy[idx, 0], xy[idx, 1], marker=markers[s], s=40, alpha=0.75, label=s)
    for k, b in enumerate(base):
        ax.annotate(b["name"], xy[k], fontsize=6, alpha=0.7, xytext=(3, 3), textcoords="offset points")
    ax.set_title("What AI suggests by default: baseline ideas, no context")
    ax.set_xticks([]); ax.set_yticks([])
    ax.legend(fontsize=7)
    fig.tight_layout()
    (ROOT / out).parent.mkdir(exist_ok=True)
    fig.savefig(ROOT / out)
    print(f"\nmap -> {out}")


def cmd_score(path, k=3):
    base = read_jsonl(BASELINE)
    cands = read_jsonl(path)
    bv, cv = embed(base), embed(cands)
    sims = cv @ bv.T
    for c, row in zip(cands, sims):
        top = np.argsort(-row)[:k]
        c["novelty"] = round(float(1 - row[top].mean()), 3)
        c["nearest_obvious"] = [base[t]["name"] for t in top]
    cands.sort(key=lambda c: -c["novelty"])
    for c in cands:
        print(f"{c['novelty']:.3f}  {c['name']:<28} nearest: {', '.join(c['nearest_obvious'])}")
    write_jsonl(path, cands)


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "map"
    cmd_map() if cmd == "map" else cmd_score(sys.argv[2])
