# CaseNorte — problem discovery engine

Case: *Invent a company for 2035.* Before building the company, this repo builds the process that finds the problem.

The trap with AI-assisted ideation is that every model, asked cold, converges on the same ideas. So the engine first
**maps what AI suggests by default**, then generates on purpose outside that map, and ranks candidates with a calibrated,
bias-checked tournament, with the human (me) in the loop deciding.

## Pipeline
| Stage | What it does | Where |
|---|---|---|
| 0. Rubric + anchors | What "better" means; judges must order known anchor ideas the way I do before they count | `prompts/rubric.md`, `data/anchors.jsonl` |
| 1. World 2035 | Near-certain, dated developments with sources and probabilities | `prompts/world_2035.md` → `data/world/` |
| 2. Generation | Three operators instead of "list ideas": **cascade** (2nd/3rd-order effects), **collision** (two unrelated premises meet), **inversion** (today's winning solution creates tomorrow's problem) | `prompts/gen_*.md` → `data/candidates/` |
| 3. Anti-obvious filter | Baseline corpus from models given no context (Claude family + GPT via Codex). Multilingual embeddings; novelty = distance to nearest baseline ideas | `engine/novelty.py` |
| 4. Tournament | Pairwise judging by four roles (VC, skeptical customer, engineer, originality), both orders to expose position bias, Bradley-Terry ranking, inter-judge agreement | `engine/tournament.py`, `prompts/judge_pairwise.md`, `prompts/roles.md` |
| 5. Human loop | Top candidates as fixed-length cards; my yes/no + one-line reason conditions the next round | `data/feedback/` |
| 6. Deepen | Pre-mortem, red team, why-only-in-2035 with sources, who pays and how much | `data/finalist/` |

Everything is logged as JSONL in `data/` and `runs/`; the charts come from the logs.

## Run
```bash
python -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt
python -m engine.novelty map                                   # cloud of the obvious
python -m engine.novelty score data/candidates/round1.jsonl    # novelty of candidates
python -m engine.tournament pairs data/candidates/round1.jsonl --rounds 4
python -m engine.tournament rank data/candidates/round1.jsonl runs/round1-judgments.jsonl
```
LLM calls (generation, judging, research) run through Claude Code subagents and Codex CLI using the prompts in `prompts/`.

## First finding (2026-11-27)
45 ideas from three Claude models given no context fell into a handful of themes that **all three** produced:
AI-era trust (deepfakes, credentials, agents), water, elder care, extreme heat. Two models independently named an idea "Prova".
Even the ideas that *felt* fresh (agents of the dead, liability for shopping agents) sit inside the biggest cluster.
