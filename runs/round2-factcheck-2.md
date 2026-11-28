### id=r2-069 — Raiz Pos-Quantica
Problem (2035): In 2035, quantum-vulnerable public-key crypto (RSA, ECDSA, ECDH) is disallowed in NIST standards, yet the grid's field devices (substation IEDs, smart meters, DER gateways, protection relays, hydro plant controllers) last 20 to 30 years and verify firmware and commands with keys burned into hardware. They cannot be patched; the hardware has to change or be wrapped.
Who pays: Transmission and distribution utilities, generators and ONS-connected plants, required by cybersecurity rules and by insurers and lenders to show quantum-safe command and firmware chains; paid per device or substation retrofitted, plus a key-management subscription.
Solution: A field-hardware company (not a scanning tool). It installs post-quantum bump-in-the-wire modules and hardware security modules at substations and meter concentrators. It produces a quantum-safe root-of-trust daughterboard for the most common IED and meter families, re-signs firmware through a PQC signing chain, and runs the crews that physically swap devices during scheduled outages.
Why only in 2035: NIST IR 8547 deprecates RSA/ECDSA/ECDH after 2030 and disallows them after 2035, and the PDE 2035 grid adds millions of inverter-connected and distributed devices that need authenticated control. Physical replacement takes years of outage windows, so the deadline becomes a capital programme around 2030-2035. (NIST 'final' wording confirmed only via secondary sources.)
Chain: NIST disallows classic public-key crypto after 2035 -> long-lived grid devices have unpatchable keys in hardware -> utilities need physical retrofit and replacement at substation scale, not software.
Critic objection A: NIST 2035 disallowance premise is unverified and incompatible legacy devices may not be wrappable
Critic objection B: (none)

### id=r2-000 — Mandato
Problem (2035): In 2035 household agents open, renew and resize Pix Automático mandates on people's behalf (subscriptions, utilities, instalments, school fees). Each mandate has its own max value, but nobody sees the sum: the combined caps routinely exceed the salary landing in the account, and debits collide on payday.
Who pays: Banks that hold salary accounts pay per account, because mandate collisions drive overdraft use, failed debits, 80-day refund claims and churn; agent platforms pay to plug in so their mandates are not the ones that bounce.
Solution: A mandate ledger and budget layer at the salary-account bank: it reads every active mandate across institutions (via Open Finance consent), shows the sum of max values against expected income, and lets the person or their agent set an envelope (e.g. mandates may total at most X% of net pay). New mandates that break the envelope are queued for human approval; payday debits are sequenced by priority (rent before streaming) instead of arrival order.
Why only in 2035: Pix Automático in salary accounts exists only from 2027-07 and Pix stays above 55% of payments through 2035, so recurring mandates become the default bill rail; cheap inference lets agents create mandates at near-zero cost, multiplying their count; Registrato/SCR shows loans, not mandates, so no official view of the aggregate exists.
Chain: Pix Automático in salary accounts (2027) + agents that set up payments for free -> dozens of mandates per person, each individually capped but invisible in aggregate -> payday collisions, refunds and overdraft that no existing registry reveals
Critic objection A: Open Finance mandate visibility and cross-bank debit sequencing are not assured
Critic objection B: (none)

### id=r2-004 — Termo
Problem (2035): Firms running thousands of agents in 2035 sign multi-year inference contracts, but the price of a given capability level falls fast when new and slowly after two years. Buyers lock in prices that look cheap and become expensive; providers misprice capacity. Nobody has a reliable curve to price the forward.
Who pays: CFOs of companies with large agent fleets (banks, retailers, BPOs) pay to hedge or re-strike contracts, and inference providers and data-centre operators pay to sell capacity forward at a credible price.
Solution: A pricing and clearing house for inference forwards: it defines standard contracts by capability tier (indexed to a basket of benchmarks, not to a model name), publishes a forward curve that models the decaying rate of price decline by model age, and clears forwards and swaps between buyers and providers with margin. Firms can also switch fixed workflows to older, cheaper tiers when the curve says the price gap justifies it.
Why only in 2035: The non-obvious fact: prices for new state-of-the-art capability fall ~75x a year but only ~4.7x a year two years after debut, so naive constant-decline extrapolation is wrong and the error is large; agent workloads by 2035 are large and steady enough to need hedging, as energy consumption does.
Chain: Price decline slows with model age -> long contracts priced on constant decline are mispriced -> firms with agent fleets face large unhedged cost errors -> demand for a forward curve and a clearing venue
Critic objection A: Inference is not a fungible commodity with standardized forward contracts
Critic objection B: (none)

### id=r2-085 — Liquido
Problem (2035): Small-business credit in Brazil is largely backed by card and Pix receivables registered for FIDCs and banks. In 2035 the receivable that actually reaches the merchant is net of tax split off at settlement, so collateral models calibrated on gross pre-reform flows overstate coverage, and merchants lose the tax float that used to fund their working capital.
Who pays: FIDCs, banks and fintech lenders that lend against receivables pay for corrected collateral values and loss models. Receivable registries license the data layer.
Solution: An analytics and rating company for post-split receivables. It estimates, per merchant and per transaction mix, the net-of-tax cash that will actually settle, including reduced-rate and zero-rate items and reversal patterns. It re-rates collateral pools and gives lenders covenants and pricing on the net figure.
Why only in 2035: By 2033 split payment segregates the net tax at settlement across retail and B2B, a change in what a receivable is worth that only becomes systemic once implementation is broad.
Chain: Split payment broad by 2033 -> settled receivables are net of tax and merchants lose the tax float -> credit backed by receivables is mispriced -> lenders need net-of-split collateral models
Critic objection A: (none)
Critic objection B: (none)
