# Process log
- 2026-11-27 — Baseline: same no-context prompt to three Claude models (Opus, Sonnet, Haiku), 15 ideas each. Most ideas fell into
  themes shared by all three; two models named an idea "Prova". Lesson: the good ones were second-order effects with a dated trigger.
- 2026-11-28 — Built the engine skeleton: embeddings-based novelty vs the baseline, pairwise tournament with Bradley-Terry and
  position-bias checks, generation prompts (cascade / collision / inversion), Codex script to add a GPT-family baseline.
  First map: 45 ideas → 19 clusters; the "fresh-looking" ideas (Inventário, Fiador) landed in the biggest cluster (AI-era trust).
- 2026-11-28 — World 2035: 5 research agents (demography/health, Brazil regulation, technology, work/behaviour, finance/climate) → 68 dated premises with sources (most checked via search snippets only; flagged in text). Round 1 plan: 34 jobs (12 cascade, 14 collision between distant premises, max 2 uses each, 8 inversion), run by 6 parallel workers.
- 2026-11-28 — Round 1: 126 ideas from 6 workers. Median novelty vs the no-context baseline rose from 0.47 (baseline vs itself) to 0.57.
  Emergent themes nobody asked for: the dead and inheritance in a digital, aging Brazil (Pix keys of the deceased, orphan agents,
  cemeteries, pets of the elderly); tax credits trapped by the tax reform; crypto signatures that stop being valid evidence.
  Screening judge flagged 33 as fatally flawed. Shortlist of 24 (screen + novelty, max 3 per cluster) → 4-role pairwise tournament (94 ordered comparisons per role).
- 2026-11-28 — **What didn't work:** the first 4 judges took a shortcut. Instead of comparing pairs, they scored each idea once and
  templated 94 verdicts (17 seconds, 1-21% distinct reasons, 100% identical winners in both orders). Added a shortcut detector to
  the tournament diagnostics and re-ran: judges forbidden to write code, each judge sees each pair only once (swapped orders go to a
  different judge instance, so position bias is measured across instances), reasons must cite both ideas. Old runs kept in `runs/discarded/`.
- 2026-11-28 — Re-run tournament: 376 real pairwise verdicts (100% distinct reasons). Honest read of the judges: cross-instance
  order consistency 36-89% and inter-judge agreement 43-75%; the "originality" judge is close to a coin flip. The ensemble ranking
  is a signal to show a human, not an answer. Top of the ensemble: stacked Pix Automático salary pulls outside the consignado cap;
  GLP-1 side effects (life underwriting on drug-dependent BMI, hidden pre-op aspiration risk, catering portions); betting churn
  poisoning automated income checks. GLP-1 "inversion" produced 3 of the top 8 → a vein worth mining.
- 2026-11-28 — Human loop, round 1: of the top 10, 6 "maybe" and 4 "no" (`data/feedback/round1.jsonl`). The recurring human question
  was "how big is it, how bad, and who already solves it?", which the pipeline did not answer → added a due-diligence stage
  (`prompts/deepdive.md`), run on the four "maybe" ideas that lacked evidence. Human ranking of 10 anchor ideas recorded
  (`data/anchors.jsonl`); calibration run started (each judge role ranks the anchors pairwise; Kendall tau vs the human).
  Rubric updated: no constraint on capital/team; a conservative company is fine.
  The human declined to supply personal "seeds": everyday problems are either already crowded or blocked by infrastructure.
- 2026-11-28 — **Calibration failed, usefully.** Kendall tau between each judge role's ranking of the 10 anchors and the human's:
  customer -0.20, vc +0.07, engineer +0.16, originality +0.42 (n=10, none significant), ensemble +0.11. The role judges do not
  predict this human's taste; only the originality judge leans his way. Consequence: the round-1 ranking cannot be trusted as a
  proxy for the decision maker → next: a judge conditioned on the human's own feedback, validated on held-out feedback.
- 2026-11-28 — Due diligence on 4 "maybe" ideas: betting churn in income checks → premise wrong (CadÚnico checks don't read Pix;
  the e-Financeira Pix rule was revoked in 2025; bets blocked for Bolsa Família/BPC) → kill. Orphan inverters → no orphan wave
  in evidence, big vendors alive → reshape/narrow. Stacked Pix Automático salary pulls → mechanism not yet in use (salary-account
  Pix Automático only from 2027-07, optional) but the gap is real: 74% of private-payroll borrowers hold 2+ loans, household debt
  service at a record 29% of income → reshape into a cross-institution view of payroll commitment.
- 2026-11-28 — CBS credit factoring → reshape: no CBS credit stock before 2027 and LC 214 already sets 30/60/180-day refunds with
  Selic; live angle is ICMS balance monetisation (transfer to third parties from 2033) or audit-risk-priced refund advances.
  **Lesson:** all four survivors carried a confident but wrong or untested factual premise. Generation needs a fact-check stage
  before the tournament, otherwise judges rank fiction.
- 2026-11-28 — GPT joined the loop: Codex CLI logged in inside the cloud container (device auth), called from Python with prompts
  via stdin. Baseline now 120 ideas from 4 sources (3 Claude + GPT x5 runs): GPT lands in the same top clusters (AI-era trust, elder
  care, water, heat; all 4 sources) and even repeats its own names across independent runs ("Safra de Sombra" x3).
- 2026-11-28 — Human-proxy judge validated on held-out data: built only from the profile + anchor ranking, it predicted the human's
  round-1 maybe/no verdicts 6/10, exactly the always-"maybe" baseline. It over-learned "dislikes GLP-1" from the anchors.
  Kept as one perspective with no special weight, as the human asked ("my opinion is not absolute truth").
- 2026-11-28 — Round 2 generation by six veins (AI-agent economy off-centre, household credit/payroll, tax-reform transition,
  demographic turn, GLP-1 outside the clinic, heavy infrastructure), each run by Claude AND GPT, with diligence facts as ground
  truth, an explicit avoid-list (obvious clusters + round-1 kills), and no constraint on capital or MVP.
- 2026-11-28 — Round 2: 96 ideas (48 Claude, 48 GPT). Novelty vs the 120-idea baseline: baseline vs itself 0.35, round 1 0.52,
  round 2 0.51 (steering into veins costs a little novelty, buys relevance). Two screeners, Claude and GPT, agree strongly
  (Spearman 0.84) and **both** rate Claude-generated ideas higher, so no self-preference by GPT here. GPT as screener is a harsh
  critic: it attached a specific objection to 91 of 96 ideas; kept as critic text, not as a kill switch (kill only if both screeners
  flag). Shortlist 24 → fact-check stage (6 web-research agents check premises and whether the critics' objections hold).
- 2026-11-28 — Fact-check of the 24: premises ok 7, partly 14, wrong 3 (the "wrong" ones killed: anti-bet pact via Open Finance,
  ICMS-credit market in 2033 (transfer only from 2038 in the bill texts), Pix Automático refund guarantee (the 80-day window is
  fraud-only MED)). Critics' objections held fully in 3, partly in 19. Each surviving card now carries its fact-check note, so judges
  rank corrected ideas. Round-2 tournament: 21 ideas, 78 ordered comparisons, judges = 4 Claude roles + 4 GPT roles + human proxy.
- 2026-11-28 — Round-2 tournament: 702 pairwise verdicts from 9 judges (4 Claude roles, 4 GPT roles, human proxy). Claude judges
  were more order-consistent (77-87%) than GPT judges (48-69%); GPT judges agree more with each other than with their Claude
  counterparts. Ensemble top: inference-price forwards by capability tier (Termo); post-quantum retrofit of grid field hardware;
  CBAM anode retrofit for Brazilian aluminium; a mandate ledger for agent-created Pix Automático mandates; tax-reform contract
  rebalancing engine; IBS destination-attribution audit for municipalities. All top 6 were generated by Claude (both screeners also
  preferred Claude's ideas). The post-quantum grid idea is #1 for both model families and #17 for the human proxy: the clearest
  disagreement to put in front of the human.
- 2026-11-28 — Human loop, round 2: liked all six much more than round 1, but asked the question the pipeline had not asked
  systematically: "when a regulation or a socio-economic shift is scheduled, someone is already building for it; who?" →
  added a competitive-landscape stage (`prompts/landscape.md`, 6 research agents), each also answering his specific doubt
  (`data/feedback/round2.jsonl`).
- 2026-11-28 — Landscape results (`data/landscape/`): the human's prior ("scheduled changes already have builders") was right
  for 4 of 6. Inference forwards: exchanges are already racing (CME/Silicon Data, ICE/Ornn, Nodal, Kalshi, Compute Exchange token
  forwards) → reshape into the reference curve/index for capability tiers (the Platts/Argus role in jet fuel). Grid PQC: the
  hardware argument holds (immutable boot ROM/fuse roots of trust, 20-40x larger signatures, ~3 ms GOOSE budgets) but daughterboards
  need OEM cooperation → narrow to inventory, triage and bump-in-the-wire with OEM partners; nobody does it in Brazil. Anode retrofit:
  anode-effect control is mature and owned by 2-3 smelters → kill. Mandate ledger: banks already list/cancel their own mandates;
  cross-bank read scope not found → weak. Contract rebalancing: legal route exists, one-off 2027-33 wave → weak. IBS destination
  audit: 80-90% of municipal IBS stays tied to 2019-26 history; destination drives ~10% in 2033 → weak before ~2040.
- 2026-11-30 — Thesis chosen by the human: **Raiz** (post-quantum retrofit of the installed grid). Framing, his: it is 2035 and he
  is launching the company; the site is the launch page, with 2027-2035 marked as fiction and earlier facts sourced. Before building
  the demo, measured the claim it rests on (Node, @noble/post-quantum): ML-DSA-44 sign ~4.8 ms, verify ~1.1 ms, 2,420-byte
  signature vs 64 for ECDSA, so one PQ signature already exceeds a 3 ms trip budget on a server CPU (~60 ms on an STM32 per wolfSSL).
  Correction caught while designing the demo: IEC 62351-6 authenticates GOOSE frames with a symmetric HMAC, which quantum does not
  break; the exposure is the classical key distribution (and firmware signing). The demo was built around that, not around
  "signing every frame with ML-DSA", which a protection engineer would reject.
- 2026-11-30 — Site v1 (`site/`, Vite, deployed to GitHub Pages): launch page + live attack demo with real ECDH / ML-KEM-768 / AES-GCM /
  HMAC in the browser (only the quantum break is simulated, and says so) + benchmark run in the visitor's browser in a Web Worker.
  Tested with Playwright on desktop and 390 px mobile: attack accepted in the classical scenario, rejected behind the module.
- 2026-11-30 — Site v2. The human disliked v1 and asked for every tool gathered so far to be used together. Installed skills:
  design-taste-frontend (a strict web-design system with a browser-run finish gate), algorithmic-art (Anthropic), and from
  MengTo/Skills the web, anti-slop and verification ones (video skills removed at his request). The design skill dealt,
  not chose: product hero with a photograph, stone-and-blueprint palette, Host Grotesk + JetBrains Mono, two scroll moments
  (letters assembling the threat line; an iris opening into the dark demo band). Stand-in photographs from a live Wikimedia
  Commons search (licensed, credited; most candidates rejected for logos, faces or wrong subject); the skill's WebP encoder
  produced undecodable files here, so they were re-encoded by hand. New visuals: the benchmark as an SVG chart drawn at the
  container's width, and a technical front view of the Raiz Module R1 with dimensions and callouts.
- 2026-11-30 — Checks: copy-lint 0 FAIL; consistency checker 34 FAIL → 5 over three gate rounds, then GATE: OPEN 5
  (remaining: section gaps from fixed-height screens, the diagram's small labels at 390 px, the demo's phone height) with
  five written waivers. Then Codex (GPT) as an independent critic on the screenshots: its strongest point held, the page
  never said how an old relay trusts the module. Fixed in the copy: the module speaks post-quantum to the network and the
  relay's own protocol over a short cable inside the locked panel; a module failure never blocks local protection.
  Its "one section per screen leaves blank space" point conflicts with the design skill's own rule and was not taken.
- 2026-11-30 — Outside review of the live Raiz site by a friend in the startup/VC world: the thesis has no belief of the author's
  behind it, people who run grids or PQC know far more and have more leverage, and the copy and design read as AI-generic. The
  human agreed: the gap between him and Raiz is too large. The engine had flagged this (Raiz #1 for both model families, #17 for
  his proxy judge), and the choice went against his own ranking. Pivot to an AI thesis grounded in what he believes; Raiz parked.
- 2026-11-30 — New base, the human's own belief: with the full context and without emotional interference, an AI decides more
  fairly than a judge. Rejected along the way: "invisible talent" (AI finds outliers in public schools), killed by him because the
  payers are the talent buyers (biased advice) and it serves only the gifted. Second-order step: if deciding becomes cheap and
  unbiased, justice quality becomes context quality. His idea: a neutral AI that finds bias and gaps in both parties' context.
  First check: lawyers are partial by design; Brazilian judges may order evidence (CPC art. 370) but face 75.5M pending cases
  (CNJ, end of 2025); Brazilian ODR startups (Resolva AI, Justto, KOR) and consumidor.gov.br close settlements, they do not audit
  context; litigation AI tools serve one side. No neutral two-sided context auditor found in a short search.
- 2026-11-30 — New thesis from the human, after he killed "neutral record" (no clear reason to pay, let alone recurring): advance
  payment on small legal claims. Combines his receivables background, his belief that AI removes human noise from courts, and his
  habit of thinking in expected value. He corrected my claim that equal pricing kills the spread (it removes only the information
  premium; the edge moves to origination and cost of funding) and reframed the 2035 change as predictability of time, not speed.
  Landscape: `data/landscape/microcausas.md` (gap real outside airlines; legal and backlash risks; post-judgment shape proposed).
- 2026-11-30 — Thesis brief for outside review (`pitch/microcausas-tese.html` → A4 PDF via `pitch/pdf-a4.js`). Design
  deliberately plain (printed memo, serif, one accent) after the review that the earlier pitch looked AI-generic. DataJud public
  API opened in the environment and reached with the public key; the cluster was overloaded (search queue full, shards
  rejected), so no data pulled yet; retry later with small, filtered queries per court.
- 2026-11-30 — Second outside review (same friend) on the one-page brief: become a small-claims law firm with financing built in
  (own data, own origination). The human disagreed (it demotes the core idea). Considered and dropped: OAB rules (only lawyers own
  firms), the predatory-litigation profile, conflict of interest. Kept his underlying point as viability: origination through
  partner lawyers. Thesis decided.
- 2026-11-30 — Company named **PayLaw** (the human's choice). New site `paylaw/` (Vite + GSAP ScrollTrigger + Lenis), built as
  if opened in 2035, in Portuguese: hero with the process-number field, a pinned scroll story (number → reading the case file →
  chance and time to payment → offer and Pix), a live proposal app (deterministic stand-in model: expected value discounted over
  the median time to payment, with a time-to-payment histogram and the "why this number" factors), a lawyers' portfolio panel,
  FAQ, final masked headline. No price list (his call). The Raiz site stays in `site/` but is no longer deployed. Skills
  reinstalled from GitHub (taste-skill, MengTo web-design and motion skills, Anthropic algorithmic-art and frontend-design);
  logo and photographs to be generated with Codex's built-in image tool (`prompts/paylaw-images.md`), placeholder mark for now.
- 2026-11-30 — Codex logged in, but built-in image generation is not exposed on a free ChatGPT plan (tool absent in `codex exec`).
  Logo drawn as a vector instead (a P whose bowl returns as an arrow: money brought back from the future). The human generated
  the two photographs in the ChatGPT app from `prompts/paylaw-images.md` and sent them; the hero keeps a transparent canvas on
  top of the photo where thin streams cross the evening sky and converge into the phone in her hand.
- 2026-12-01 — DataJud still overloaded (search queue full on every court tried). Resumable harvester written
  (`scripts/datajud_harvest.py`, retries with backoff) and left running. Fallback that works now: CNJ Justiça em Números open
  base (23 Jun 2026). Implied months to clear the civil Juizados Especiais backlog (stock / closed per year), per state court,
  2009-2025 (`scripts/jn_index.py` → `data/jn/index.json`). 2025, knowledge phase: from ~4 months (TJAC) to ~23 (TJMG); TJSP ~14.
  The spread between courts is the variable PayLaw prices.
- 2026-12-01 — Harvester ran for ~2h (00:03-01:58): every request to DataJud (TJRJ, first combo) failed with HTTP errors, 0
  records. Dropped as a source for the deadline; the index runs on Justiça em Números only, with the caveat that it is a
  stock/flow estimate, not a per-case median.
- 2026-12-02 — Review round: clipped descender in the closing headline, notification copy trimmed, hero flow made
  refresh-rate independent (it ran faster on a high-Hz desktop monitor) and slower. The proposal app looked empty before the
  first analysis; three empty-state mockups (search-first, auto-run example, live market panel) → the human chose search-first
  but said it still read as AI-made. Ran an anti-slop pass: dropped the fake browser chrome, pill tags, identical cards and
  icon tiles; examples became a list of processes (case, court, stage, number) and the four result numbers show as dashes
  until filled. Applied to the site.
- 2026-12-02 — Looking for a way around DataJud. Still overloaded (429 queue full, 504). Two other public CNJ sources found:
  the national judicial gazette API (DJEN, `comunicaapi.pje.jus.br`: published court communications, which include sentence
  texts, parties and amounts) and the statistics panel downloads (times per court unit and subject). Both answer only to
  Brazilian IPs (CloudFront: "configured to block access from your country"), so they cannot be reached from the cloud
  container. Next: test from the author's machine in Brazil.
- 2026-12-02 — DJEN probe run from the author's machine in Brazil (`scripts/djen_probe.ps1`). Findings: full-text search
  works (`texto`; "JULGO PROCEDENTE" = 428 hits in TJRJ on one day); party name, court unit and medium filters work; class
  and document-type filters are silently ignored; pages up to 500 items; ~17 rapid calls then HTTP 429; full history by
  process number works. First collector (120 days, 10 companies chosen by me) dropped before running: the human objected to
  the arbitrary cut, rightly. New design (`scripts/djen_collect.ps1`): 27 state courts x 1 random business day per month for
  12 months; sentences found by their wording ("9.099", "JULGO", "ACORDO"), not by a list of companies; Juizado sentences
  kept client-side; then the full history of 500 random winning cases from the oldest months to measure time to payment.
- 2026-12-02 — Larger sample before the first run: pages of 500 (the rate limit counts calls, not items), 2 random business
  days per month, adaptive pace (backs off on 429, speeds up after clean calls), 2000 timelines from the oldest 6 months.
  Raw publications name private individuals, so they stay out of the repository (`data/djen/` ignored); only aggregates
  are published.
- 2026-12-02 — Fundraising material: a stand-alone deck addressed to Norte, following Norte's own guides ("Perfect Pitch",
  "Roadshow"), with the data room inside it; set in 2035 like the site, using real data up to 2026 and projections for the
  rest (projections are the case's point: they state our beliefs). Skill search with vercel-labs `find-skills` (the CLI
  returned nothing because skills.sh was blocked; after allowing it, queried the registry API directly). Shortlist read
  before choosing: anthropics `pitch-deck` (fills investment-banking PPTX templates: wrong job), `baoyu-slide-deck` (slides
  as generated images: numbers drawn by an image model, and needs paid image generation), ui-ux-pro-max `slides` (thin),
  lenny `fundraising` (overlaps Norte's guides). Chosen: `frontend-slides` (HTML 16:9 deck, PDF export) with the existing
  `dataviz` and `no-ai-design-slop` skills for charts and review, and `startup-financial-modeling` as a checklist for the
  projections (adapted: PayLaw is a receivables business, not SaaS).
- 2026-12-02 — Deck outline v2 after the human's review: source labels moved off the slides into a data-room annex
  ("Fontes e premissas"); "why now" rewritten around his two arguments (analysis became nearly free, so small claims now
  pay for their own underwriting; AI along the path of judicial decisions makes outcomes and timing more deterministic),
  dropping "public data" as an edge since everyone has it; "why Norte" moved from the deck to the cover email; seed round;
  fictional team for now; real competitor names, checked before citing.
- 2026-12-02 — Correction: the "+52% since 2020" growth figure quoted earlier compares against the 2020 pandemic trough.
  2018-2025 is ~+13% (~2%/yr); the deck uses that pace. Style comparison: two inner slides (market; why now) rendered in
  five styles (site identity, Signal, Swiss Modern, Cobalt Grid, Cartesian) for the human to choose; charts in "why now"
  are illustrative shapes until the model and the Diário data are in.
- 2026-12-02 — Deck v1 (`paylaw/public/deck/`, served at /deck/): 19 slides in the site's identity (dark cover and
  dividers, white content), Norte's logo on the cover (recoloured for the dark background) and the PayLaw "P" on inner
  slides; sections in Perfect Pitch order, data room per Roadshow ch. 7. Every number is bound to `deck-data.js`, generated
  by `pitch/model.py` (basic viability model: unit economics of the site's example case, pilot, seed ask, 2035-2040
  projections). Values that depend on the Diário sample show a dash until `data/djen/measured.json` exists. Real
  competitors named from press coverage (PX Ativos Judiciais, Jive, Strategi); matrix positions are our estimate.
- 2026-12-02 — Review round on deck v1: deck translated to English; required return raised from 24% to 45% a year after a
  benchmark (judicial-credit and precatório funds target ~20-30%/yr; unsecured personal loans ~127%/yr, BCB Jun 2026) — the
  site's simulator uses the same rate now (example offer R$ 5,590 → R$ 4,720); the seed's largest slice is explained as the
  20% junior quota of a R$ 30M first FIDC and the plan was resized to fit it; "aspirin" line removed (let the reader see
  it); flywheel rewritten (better pricing → cheaper capital, not "we pay more"); competition matrix axis flipped (minutes
  at the origin); data-room divider re-laid on one grid; step 2 no longer claims the full case file is public (CNJ Res.
  121/2010: rulings, docket and parties are public; full file needs the party or a lawyer). Team: the author as CEO, with a
  fictional past at a Norte portfolio fintech (Ume); portraits to be generated in ChatGPT. Three cover options without the
  photograph. The Diário sample finished on the author's machine (folder `djen_enviar`); transfer pending.
- 2026-12-02 — Deck: cover redrawn around the brand mark, traced as SVG (no photograph, no small logo on top); problem
  slide rebuilt as one claimant's wait, month by month, with the cost of borrowing the same amount meanwhile at the BCB
  average personal-loan rate; team portraits (blue ink, generated by the author in ChatGPT); PayLaw logo in the
  competition matrix; junior quota described as invested capital. The Diário files are in the author's Google Drive; the
  Drive connector returns files inline as base64, which does not fit 5-8 MB zips, so another transfer route is needed.
- 2026-12-02 — Cover: kicker removed, PayLaw wordmark under the mark's bowl, Norte's arrow alone bottom-left, and motion
  on the mark (it lands on entry; thin streams keep flowing through the arrow-shaped counter; off under reduced motion).
  Problem slide's month boxes replaced by a Gantt-style wait (idea taken from the `timeline-creator` skill the human
  suggested; its HTML itself was generic, so only the pattern was used). Waterfall captions shortened; FIDC box removed
  from the round slide. Raw Diário files will be committed to this repo (the human's call: public court publications).
- 2026-12-02 — Diário data in (via the author's Google Drive after the GitHub web upload stalled): 240,552 publications,
  115,144 civil small-claims cases, 27 state courts, Dec 2025–Nov 2026, plus 2,000 won cases followed to payment.
  `scripts/djen_analyse.py` classifies each ruling from its operative text (win / partial / loss / settlement /
  dismissal / enforcement), matches defendants against ~60 large repeat companies, extracts the awarded amount and
  measures time to payment (Kaplan-Meier, censored at the end of the window). Results (`data/djen_aggregates/`, raw stays
  out of the repo): 57% of merit rulings against large companies favour the claimant (airlines 75%, banks 48%); median
  award R$ 4,314 (mean R$ 6,359); 37% of wins are against large defendants; win rate against banks varies by 31 p.p.
  between the 25th and 75th percentile court unit. Only 22% of won claims were paid within 12 months: the median is
  beyond the window, so it is an exponential fit (~26 months), an upper-side estimate because not every payment is
  published in the gazette. Deck updated: TAM R$ 10.5 bn / SAM R$ 3.9 bn from measured shares; problem slide uses the
  measured wait; dispersion chart drawn from the measured quantiles; new data-room slide "The data". Cover: option 4
  (lit mark on a horizon with a faint reflection). Open: the deck's worked example still assumes 13 months to payment.
- 2026-12-03 — Second Diário collection in (author's machine → Google Drive): 27,598 won rulings from Jan 2024–Jun 2025 and
  the full gazette history of 3,006 of them (167 per month), followed to Dec 2026, so every case has 17–35 months of
  follow-up. `scripts/djen_analyse_older.py` → `data/djen_aggregates/older.json`. Time to payment is now **measured**
  (Kaplan-Meier), not extrapolated: median 21.7 months against large defendants, 26.1 against banks, 4.6 against airlines;
  43% of claims against large defendants paid within 12 months (banks 37%, airlines 67%); 36% of won cases see an appeal.
  What the data also shows: the curve flattens near 50% after ~2 years, so about half the won cases never show a payment
  in the gazette (paid off the record, or not at all); the medians are upper-side estimates. Bug found and avoided: the
  first script's payment pattern also matched "inadimplentes" (credit-blacklist language common in these rulings).
  Availability probe: 2024 coverage in DJEN is uneven (TJSP and TJRJ near zero before 2025), so this sample leans to the
  courts that published early (CE, MT, PR, RO, MA). Deck: the problem slide's 26 months is now the measured bank median.
- 2026-12-03 — Real pricer (`paylaw/motor.html`, "O motor hoje"): type a process number and the page reads the case in the
  DJEN straight from the visitor's browser (the author checked from Brazil: the API sends `Access-Control-Allow-Origin: *`;
  it still answers Brazilian IPs only, 20 calls a minute). `src/pricer.js` ports the reading rules of `djen_analyse.py`
  (ruling outcome, defendant and sector, award, appeal, final judgment, payment signs, Juizado check, claimant is a
  company) and prices: award × chance of keeping the win × the sector's Kaplan-Meier payment curve conditional on the
  months already elapsed, each month discounted at 45%/yr. Stated, unmeasured premises: 1 in 4 appeals reverses or cuts
  the award; of the cases with no payment in the gazette after 36 months, half are treated as paid off the record.
  It declines cases outside the thesis with the reason (not a Juizado, loss, already paid, no large defendant). When the
  gazette cannot be reached it falls back to `public/motor/pricer-index.json` (5,639 won cases vs large defendants,
  keyed by a truncated SHA-256 of the number, no numbers or names). Tested offline on 400 sample cases (two weeks after
  the ruling the offer is ~60% of the award against airlines, ~41% against banks) and in Playwright with mocked responses.
  Data built by `scripts/pricer_data.py`. Kept apart from the 2035 fiction: the site's own simulator is untouched. (Superseded the same day, below.)
- 2026-12-03 — The author typed a real labour-court number (…5.02.0088) into the 2035 simulator on the home page and got a
  made-up R$ 5k offer: the fictional simulator priced any well-formed number. Fix: numbers filed up to 2026 now leave the
  2035 story and open the real pricer with the number filled in; the pricer names the branch of justice when the 14th
  digit is not 8 (state courts). Also new: the claimed value ("Valor da causa") is read from the publications and shown;
  before a ruling the pricer uses the sector's median award, never more than what was asked (claims in Juizado are
  usually inflated; the award is what gets paid).
- 2026-12-03 — The author did not like leaving the site for real cases. The real engine now runs inside the home page's
  "Simular" section: a typed number is read in the DJEN and priced there, with the same cards as the 2035 examples.
  The case list mixes three real won cases from the sample (airline, bank, utility; priced as of two weeks after the
  ruling, no numbers shown) with the three fictional 2035 examples; a small mono tag tells them apart ("dado real · 2026"
  with a blue dot, "simulação · 2035" in grey). The unmeasured premises and the "no payment recorded" share are no
  longer written on the page (premises stay in the deck's data room). `motor.html` stays as the method page, linked
  from the footer.
- 2026-12-03 — Thesis sharpened while writing the video script. The author objected to "analysis becomes almost free in
  2035": AI already reads a case file, records and precedent well in 2026. What keeps small claims unprofitable is the
  fixed cost around the reading, nearly the same for BRL 4,000 or BRL 1 million: case files spread over dozens of court
  systems (our own pricer can read only the national gazette), a lawyer reviewing before money moves, and following each
  claim until payment. The 2035 bet: integrated courts with accessible files, AI trusted to buy without human review,
  automated follow-up; more predictable courts second. Deck aligned: Why now ("The cost per claim collapsed"), Edge KPI
  and headline, memo, competition and data-room rows. Same premise values in `pitch/model.py`, now meaning the all-in
  cost per claim.
