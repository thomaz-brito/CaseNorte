# Landscape: "termo" (clearing house for AI-inference forwards by capability tier)

Researched 2026-11-28. Much was read from search snippets, not primary pages; "unverified" marks that.

## 1. Who already does it or something close
- **CME + Silicon Data**: cash-settled futures on H100/B200 rental indices (730 GPU-hours/contract), planned for 5 Oct 2026, subject to regulatory review; I could not confirm launch. https://www.cmegroup.com/media-room/press-releases/2026/8/11/cme_group_and_silicondatatolaunchcomputefuturesonoctober5tounloc.html and https://www.fia.org/marketvoice/articles/explainer-what-are-compute-futures-and-how-do-they-work
- **ICE + Ornn** (OCPI index of traded GPU prices; Asian settlement) and ICE + NATIVX (COIL index); **Nodal Exchange + Compute Desk**; Architect's exchange. https://finance.yahoo.com/markets/options/articles/ice-ornn-launch-gpu-compute-142609556.html (launch status unverified)
- **Silicon Data** also publishes SDLLMTK, a daily LLM token expenditure index (frontier vs open-weight), Bloomberg-listed GPU indices. https://www.silicondata.com/products/llm-token-index
- **Ornn** also runs a spot/reserved GPU marketplace; **SF Compute** is a GPU-hour marketplace (does not own GPUs; ~10% fee, unverified). https://sfcompute.com/docs
- **Compute Exchange**: bid-based token forwards, buyers vs inference providers, up to 6 months; no clearing, credit or volume details published. https://cryptobriefing.com/compute-exchange-ai-token-forward-contracts/ (single secondary source)
- **Kalshi**: GPU compute markets (Mar 2026), a market-implied GPU forward curve (Jul 2026), and binary event contracts on model token prices (e.g. GPT 5.5 input price). Not an index or forward. https://news.kalshi.com/p/gpu-compute-forward-curve
- **Proposal-stage**: Standard Inference Token futures paper (arXiv, single author, not a product). https://arxiv.org/html/2603.21690
- **Brazil**: found nothing on compute or inference derivatives (unverified; not searched in Portuguese beyond energy).

## 2. Who is planning for it
CFTC issued a request for comment in Aug 2026, "a first step" toward rules (FIA link above). Exchanges are the planners; no public-body timeline found. Epoch's price-decline data (the idea's curve input): ~75x/yr for newly debuted SOTA performance, ~4.7x/yr two years later (search snippet of Epoch Sept 2026 report; verify at https://epoch.ai/data-insights/ai-inference-price-trends).

## 3. Reviewer's question
**Why not bilateral?** Providers and big buyers already do: committed-spend deals. Azure OpenAI PTUs need a monthly commitment (https://learn.microsoft.com/en-ca/azure/ai-services/openai/concepts/provisioned-migration); Bedrock Provisioned Throughput is 1- or 6-month commitments, "15-40% below on-demand" (consultancy claim, unverified); Anthropic Priority Tier is negotiated against committed spend; no primary Anthropic/OpenAI pricing terms found (https://www.finout.io/blog/cloud-vendors-finally-agreed-on-commitments.-ai-vendors-didnt). But these are capacity/volume discounts at a vendor-set price, not a hedge against price moves, and are model-specific.

**Jet fuel**: airlines hedge mostly with OTC swaps/options from banks and cross-hedge on exchange-listed proxies; heating oil is the best-performing proxy and Brent is more liquid but with larger basis (https://ageconsearch.umn.edu/record/262651/files/2016v55n1_03_AirlineFuelHedging.pdf; Darden case on Brent/WTI basis). Intermediaries exist: banks (dealers), and exchanges for the proxy. Note the pattern: nobody lists physical jet fuel; the liquid proxy plus bank OTC carries it.

**Electricity**: bilateral PPAs/contracts dominate; exchanges and brokers handle standardised shapes. Brazil: free-market contracts are bilateral, registered at CCEE; BBCE is a trading platform/balcão; credit risk stays with the parties as there is no central counterparty on the OTC leg (B3 note: https://www.b3.com.br/pt_br/produtos-e-servicos/registro/derivativos-de-balcao/derivativos-de-energia-eletrica.htm; BBCE glossary https://www.bbce.com.br/wp-content/uploads/2024/07/Glossario-BBCE-1.02.pdf). Details of BBCE collateral unverified.

**Do the reasons apply to inference?** 
- Counterparty risk: yes in principle, but buyers/sellers are a few well-capitalised firms; weaker than for many small energy traders.
- Standardisation: the weak point. Capability tiers drift as models improve (FIA flags benchmark obsolescence, representativeness and liquidity-splitting). "Delivery" of a tier is not defined; model quality, latency, and rate limits differ.
- Liquidity/price discovery: nascent; the indices (Silicon Data, Ornn) lack data on the big private contracts (https://www.semafor.com/article/05/26/2026/the-future-of-ai-is-an-ai-futures-market).
- Basis risk: GPU-hour futures hedge the input, yet token prices can collapse while compute prices don't, so they are a poor hedge for token buyers; this is the gap token indices target.

## 4. Gap
Exchanges cover GPU-hours; Silicon Data covers a token index; Compute Exchange does token forwards. What nobody has: a capability-tier definition plus a decay-aware curve, cleared. That is mostly a **benchmark/index + methodology** product, and CME/ICE/Silicon Data can add it as a product line. A clearing house itself needs a regulator licence (CFTC-style) and capital; a startup would more likely be an index/curve provider or sit on someone else's clearing.

## 5. Verdict
**Reshape.** As a clearing house it is crowded (exchanges are already racing) and demand is unproven; the defensible piece is the tier-defined, decay-aware reference curve (an index/benchmark company, ideally Brazil-licensed IOSCO-style), licensed to exchanges and OTC dealers.
