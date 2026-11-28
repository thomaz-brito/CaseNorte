### id=r2-016 — Mandato Ledger
Problem (2035): In 2035 a household's real committed outflow is split between loans (visible in SCR/Registrato) and dozens of Pix Automatico mandates on the salary account (school, health plan, installment plans, subscriptions) that no bureau sees, so lenders and the household itself underestimate debt service.
Who pays: Lenders and payroll-loan originators pay per query for a mandate-adjusted debt-service figure, because a central-bank debt-service-to-income cap (if adopted) or their own risk models need total committed outflow, not just loans; households use the consolidated view free.
Solution: With Open Finance consent, reads every active Pix Automatico mandate (biller, max value per mandate, frequency) across the borrower's accounts, adds SCR loans and eSocial payroll deductions, and returns a single committed-outflow-to-income ratio plus a projected payday balance; offers one-tap cancellation or cap reduction of mandates to free margin before a new loan.
Why only in 2035: Pix Automatico reaches salary accounts only from 2027-07-01 and takes years to spread; Registrato/SCR shows loans but not recurring mandates; debt service sits near record ~28.5-29% of income and a debt-service cap is under study, so by 2035 the invisible mandate layer is large and measuring it is a compliance need.
Chain: Mandates in salary accounts (2027+) not shown in SCR + debt service ~29% of income -> loans approved on a partial picture of commitments -> 2035 households over-committed and lenders mispricing risk / unable to prove a debt-service cap.
Critic objection A: (none)
Critic objection B: (none)

### id=r2-054 — Ponte 2036
Problem (2035): In 2035 employers and health plans watch employees buy cheap generic semaglutide on their own while some want patented tirzepatide; plans pay for the downstream costs (or savings) without controlling adherence, muscle loss or the switch timing before tirzepatide goes generic in 2036.
Who pays: Self-insured employers and health-plan operators pay a per-member fee plus a share of measured savings in diabetes, orthopaedic and cardiovascular claims.
Solution: A GLP-1 benefit manager outside the clinic: subsidises generic semaglutide through pharmacy networks, conditions the subsidy on persistence and quarterly lean-mass checks, bundles strength-training access, and manages a timed migration plan for members who need tirzepatide, with contracts written to reprice automatically when tirzepatide loses patent protection (2036, or earlier on compulsory licence).
Why only in 2035: Only in 2035 do both conditions coexist: semaglutide is cheap and multi-sourced after 2026, so subsidy is affordable at scale, and tirzepatide's patent cliff sits right after the horizon, making the timing of switches a real cost decision; the medication tax cut further lowers the subsidy cost.
Chain: cheap semaglutide + tirzepatide patent until 2036 + lower medicine taxes -> mass self-paid use with poor adherence and an imminent price cliff -> payers need someone to manage subsidy, adherence and switch timing
Critic objection A: Employer control of medication adherence and lean-mass checks is intrusive and hard to enforce
Critic objection B: (none)

### id=r2-087 — Pacote
Problem (2035): Hospitals sell bundled procedure packages to health plans that mix Anvisa-registered drugs (60% reduction or zero rate), devices and implants with other rates, and services at the full rate. In 2035, after the 2031 review changed the lists, many fixed-price packages carry the wrong tax mix: hospitals either overpay or are exposed to assessments, and health plans cannot tell whether a package price is fair.
Who pays: Hospital groups pay to stop leaking margin on mispriced packages. Health plans pay to audit and renegotiate package prices against their real tax content.
Solution: A package-tax engine for healthcare. It breaks each bundled procedure into its line items, maps every item to its Anvisa registration and current rate list, recomputes the tax and the credits per package, and generates repriced contracts and the fiscal documents that support them. Each list revision is pushed to every affected package automatically.
Why only in 2035: The 60% reduction and zero rates for Anvisa-registered medicines phase in through 2033, with a review in 2031 and lists set by secondary rules, so the rate mix inside a package keeps changing until the regime settles after 2033.
Chain: Medicines get reduced and zero rates by list, reviewed in 2031 -> bundled packages mix items under different rates -> fixed package prices embed the wrong tax -> hospitals and health plans need item-level repricing
Critic objection A: Tax and hospital billing software incumbents can extend into package repricing
Critic objection B: (none)

### id=r2-021 — Ponte INSS
Problem (2035): In 2035 office workers in their late 50s displaced by AI cannot retire: the transition rules ended in 2033 and the minimum age is a fixed 62 (women) / 65 (men), so they face years without salary, often still carrying payroll loans, and risk losing contribution time.
Who pays: Employers running restructurings pay for a bridge package instead of plain severance, because it is cheaper per exit, easier to negotiate with unions and lower in litigation and reputational risk.
Solution: For each exiting worker, computes the exact contribution path to the earliest retirement, pays the required INSS contributions and a declining monthly bridge income until the minimum age from a pooled fund financed by the employer at exit, and restructures existing payroll loans into the bridge so they do not default when the salary stops.
Why only in 2035: The points rule hits its cap in 2033 and minimum ages become permanent, so from then on there is no shortcut to early retirement; the IMF finding on wage pressure for AI-exposed occupations makes late-career displacement common by 2035; payroll loans tied to eSocial disappear with the job.
Chain: Transition rules end 2033 with fixed minimum ages + AI displacement of late-career office workers -> multi-year gap between job loss and retirement -> 2035 workers losing income, contribution time and payroll-loan coverage at once.
Critic objection A: Employer-funded bridge income is costly and pension rules may not permit this structure
Critic objection B: (none)
