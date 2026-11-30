# Status (2026-11-30, end of session)

**THESIS DECIDED (2026-11-30): advance payment on small legal claims** (the human's idea). Brief: `pitch/microcausas-tese.html`;
landscape: `data/landscape/microcausas.md`. Buy the claim once the lawsuit exists (before or after judgment), against large solvent
defendants; 2035 change = lower variance between judges + time to payment predictable from data (DataJud). Origination through
lawyers is a viability detail, not the core (his call). A law-firm model was considered and dropped (OAB ownership rules, predatory
litigation profile, conflict of interest). Raiz is parked. Next: company name (his), site, demo, process page, video.
DataJud public API is allowed in the environment and authenticates, but its cluster was overloaded twice on 2026-11-30.

## What exists now (reusable whatever the pivot)
- **Site v2 live:** https://thomaz-brito.github.io/CaseNorte/ (source `site/`, Vite; push to `main` deploys via
  `.github/workflows/pages.yml` to the `gh-pages` branch). Raiz launch page "set in 2035": product hero photo, problem, threat
  timeline, live attack demo (real ECDH / ML-KEM-768 / AES-GCM / HMAC in the browser; only the quantum break simulated),
  in-browser PQC benchmark (SVG), triage diagram, Module R1 technical drawing, FAQ, prices, `sources.html`, `credits.html`.
  `process.html` ("How it was found") is a placeholder.
- **Design system:** built with the `design-taste-frontend` skill (dealt: product hero, stone-blueprint palette, Host Grotesk +
  JetBrains Mono, moments letters-assemble and iris-opens). Kit copied to `site/public/assets/`. Gate ended OPEN 5 after 3
  rounds; waivers in `site/.taste-skill/waivers.json`.
- **Skills** (project, `skills-lock.json`; files git-ignored, reinstall with `npx skills add ...`): design-taste-frontend,
  algorithmic-art, and MengTo's no-ai-design-slop, audit-ai-design-slop, build-awwwards-quality-sites,
  light-mode-paper-technical, technical-wireframe-info-layout, gsap-scrolltrigger-storytelling, scroll-progress-timeline,
  iterate-until-verified, stitched-full-page-capture. Video skills were removed at his request.
- **Discovery engine and data:** everything under `engine/`, `data/`, `runs/`, `prompts/`; the runner-up thesis is Termo
  (`data/landscape/termo.md`); the other finalists are in `data/landscape/`.

## Environment notes (cloud container)
- Cloud environment "TB + casenorte (Codex)" allows auth.openai.com, chatgpt.com, api.openai.com, thomaz-brito.github.io,
  commons.wikimedia.org, upload.wikimedia.org. jsDelivr is blocked: seed the icon cache from npm (see PROCESS.md).
- Node fetch needs `NODE_USE_ENV_PROXY=1`. Headless Chrome for the skill's checkers needs a `--no-sandbox` wrapper set as
  `CHROME_PATH` (root user). The skill's WebP encoder produced broken files here; re-encode with Pillow.
- Codex: `npm install -g @openai/codex` then `codex login --device-auth` (he enters the code).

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
