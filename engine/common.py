"""Shared helpers: JSONL I/O and the text we embed for each idea."""
import glob
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read_jsonl(pattern):
    rows = []
    for path in sorted(glob.glob(str(ROOT / pattern))):
        with open(path, encoding="utf-8") as f:
            rows += [json.loads(line) for line in f if line.strip()]
    return rows


def write_jsonl(path, rows):
    path = ROOT / path
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")


def idea_text(idea):
    # Name left out on purpose: we compare problems and enablers, not branding.
    return f"{idea['problem']} | {idea.get('enabler', '')}"
