"""Turns raw Codex outputs (runs/codex/baseline-*.txt) into data/baseline/codex.jsonl."""
import glob
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from engine.common import write_jsonl  # noqa: E402

rows = []
for path in sorted(glob.glob("runs/codex/baseline-*.txt")):
    run = Path(path).stem
    for line in open(path, encoding="utf-8"):
        line = line.strip().strip(",")
        if line.startswith("{"):
            try:
                d = json.loads(line)
            except json.JSONDecodeError:
                continue
            rows.append({"id": f"codex-{run}-{len(rows) + 1:03d}", "source": "codex", "run": run, **d})
write_jsonl("data/baseline/codex.jsonl", rows)
print(f"{len(rows)} ideas -> data/baseline/codex.jsonl")
