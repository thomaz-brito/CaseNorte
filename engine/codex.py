"""Run prompts through Codex CLI (GPT family) in parallel. Prompts go via stdin; the last message is saved to a file.

Usage from Python:
    from engine.codex import run_many
    run_many([(prompt_text, "runs/x/out-1.txt"), ...], workers=4)
"""
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from engine.common import ROOT


def run(prompt, out, timeout=900):
    out = ROOT / out
    out.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["codex", "exec", "--skip-git-repo-check", "--sandbox", "read-only", "-o", str(out), "-"]
    p = subprocess.run(cmd, input=prompt, text=True, capture_output=True, timeout=timeout, cwd="/tmp")
    return out, p.returncode


def run_many(jobs, workers=4):
    with ThreadPoolExecutor(workers) as ex:
        return list(ex.map(lambda j: run(*j), jobs))


def parse_jsonl(path):
    import json
    rows = []
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        line = line.strip().strip(",")
        if line.startswith("{"):
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError:
                pass
    return rows
