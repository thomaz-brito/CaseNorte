# Status (2026-11-30)

**Where we are:** problem discovery is done; the deliverable is not built yet. Deadline 2026-12-04 23:59 BRT (target: 18:00).

## Thesis
- Leading candidate: **Raiz** — prepares the *installed* power grid for post-quantum cryptography (NIST IR 8547: quantum-vulnerable
  public-key crypto deprecated after 2030, disallowed after 2035). Inventory → triage (firmware update / protect with module / replace)
  → **own bump-in-the-wire PQC module** with dedicated hardware to stay inside ~3 ms protection budgets → key management as a service.
  Landscape: `data/landscape/raiz-pos-quantica.md`. Pitch: `pitch/raiz-tese.html`.
- Runner-up: **Termo** — reference price index for AI by capability tier (Platts model). Weakened on 2026-11-30: buyers pay per token
  and switch models, so they rarely lock prices; the real demand is from data-centre financiers, already served by GPU-hour indices.
  Landscape: `data/landscape/termo.md`. Pitch: `pitch/termo-tese.html`.
- Final call pending from the human.

## How we got here (full log: `PROCESS.md`)
baseline (120 ideas, 4 sources) → world-2035 premises (68 + 8 from diligence) → round 1 (126 ideas, novelty, screen, shortlist 24,
tournament; first judges cheated → detector, re-run) → human feedback + calibration (judges don't predict the human) → diligence →
round 2 (96 ideas from Claude and GPT by veins, two screeners, fact-check killed 3, 9-judge tournament, 702 verdicts) → human
doubts → competitive landscape (4 of 6 finalists killed or weakened) → Termo vs Raiz.

## Deliverable plan (proposed, awaiting approval)
1. Raiz website "as of 2035" (fiction labelled as fiction; today's facts sourced).
2. Real technical demo: in-browser substation simulator (forged trip command accepted with broken classical crypto → rejected behind
   the module) + live ML-DSA sign/verify timing and signature size measured in the visitor's browser vs the ~3 ms budget.
3. Triage product: load a fictional utility's device inventory → agent classifies devices and builds schedule and cost.
4. "How this company was found": real charts from `runs/` and `data/`, link to this repo.
5. 3-minute video scripted from `PROCESS.md`.
Open decisions: thesis; language (English suggested); make this repo public + GitHub Pages.

## Environment notes
- Python: `python -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt`
- GPT via Codex CLI (`engine/codex.py`): in a fresh container run `npm install -g @openai/codex` and `codex login --device-auth`.
- `pitch/shot.js` and `pitch/pdf1.js` render the pitch HTML to PNG/PDF with Playwright; outputs go to `share/` (git-ignored).
