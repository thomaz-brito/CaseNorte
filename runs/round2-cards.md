### id=r2-017
Problem (2035): In 2035 billers that moved from boleto and card to Pix Automatico (private schools, health plans, gyms, utilities, installment retailers) carry a new chargeback-like risk: payers can cancel mandates at will and claim refunds up to 80 days, and they have no card network to absorb it.
Who pays: Billers pay a percentage of guaranteed volume, because a guaranteed, predictable receivable is worth more to them (and to the funds that discount their receivables) than a cancellable one.
Solution: A balance-sheet guarantor that scores each mandate at creation (payer cash-flow via Open Finance consent, biller dispute history, service type), pays the biller on schedule regardless of cancellation or refund, and handles recovery and dispute evidence with the payer; also sells the guaranteed flows as a rated receivables pool.
Why only in 2035: Refund rights of up to 80 days and free cancellation are written into the Pix Automatico rules, and Pix stays above 55% of transactions through 2035 while eroding card and boleto share, so a large recurring-billing volume ends up without the risk transfer cards used to provide.

### id=r2-027
Problem (2035): In 2035, households can have dozens of recurring Pix mandates with different caps, renewal dates, and cancellation paths. People discover the cumulative burden only after balances run short.
Who pays: Banks and consumer finance providers pay to reduce complaints, overdrafts, and failed payments; consumers can buy a premium household service.
Solution: Create a consumer-controlled mandate inventory by collecting bank authorization records and notifications. Show upcoming debits and aggregate maximum exposure, flag duplicate or dormant mandates, and provide one-tap cancellation workflows through each bank’s authorized interface.
Why only in 2035: Pix Automático reaches salary accounts from July 2027, but mandates are optional and absent from Registrato/SCR; Pix’s large payment share makes mandate management consequential by 2035.

### id=r2-020
Problem (2035): In 2035 the salary lands once and a dozen Pix Automatico mandates hit the account the same days; when the balance is short, whichever debit runs first wins, so rent or electricity can bounce while a subscription or installment plan clears.
Who pays: Essential billers (utilities, landlords and rental administrators, schools) pay per collected payment for priority placement within the household's own rules, because their collection rate rises; banks white-label it as a salary-account feature.
Solution: A payday orchestrator the household sets once: ranks mandates by essential/discretionary, holds discretionary debits until essentials clear, and automatically requests deferral or partial payment from lower-priority billers via API before a debit fails, avoiding failed attempts, late fees and cancellations.
Why only in 2035: Pix Automatico in salary accounts only from 2027-07-01, with the payer controlling max value per mandate and cancellation; with debt service near 29% of income and 82% of families in debt, many households run near zero at payday, so sequencing of automated debits becomes a real problem only once mandates are widespread.

### id=r2-025
Problem (2035): By 2035, informal and platform workers often receive money in irregular bursts, while bills and debt payments assume predictable monthly income. A bad week can trigger cascading arrears even when annual earnings are adequate.
Who pays: Banks, utilities, and lenders pay for lower delinquency and more reliable collections from variable-income customers.
Solution: Build a consented cash-flow underwriting and payment service that estimates a worker’s safe weekly payment from deposits and declared obligations. Offer adjustable installments and automatically reschedule direct debits when income falls below a user-set threshold.
Why only in 2035: Platform work is projected to exceed 2.5 million people by 2035 and remain mostly informal, while Pix remains the dominant payment rail.

### id=r2-022
Problem (2035): In 2035 betting losses among salaried workers (25 M bettors, ~R$62.5 bn net loss in 2025) remain a driver of payroll-loan stacking and default, but lenders have no way to reward borrowers who credibly stop betting.
Who pays: Payroll-loan lenders fund a lower rate and pay a per-borrower fee, because borrowers under a verified betting block default less; borrowers pay indirectly through the price of credit they opt into.
Solution: An opt-in covenant: the borrower gets a lower rate in exchange for a bank-level block on payments to licensed betting operators across all their accounts, verified continuously through Open Finance; lifting the block is allowed but reprices the loan with a cooling-off period, and the service gives lenders only a compliant/non-compliant flag, not transaction detail.
Why only in 2035: Betting is a licensed sector with identifiable operators paid mainly via Pix; a block already exists for Bolsa Familia and BPC recipients since Oct 2025, proving the mechanism; payroll loans on eSocial with repeated borrowing give lenders a large, priceable base by 2035.

### id=r2-083
Problem (2035): Concessions, PPPs, long leases and supply contracts signed before 2027 run into the 2040s, and their tariffs and prices were built on PIS/Cofins, ICMS and ISS. In 2035, with the new regime fully in place, almost every such contract has a tax-driven imbalance, and hundreds of rebalancing disputes are stuck in regulators and arbitration.
Who pays: Concessionaires and their lenders, who need cash flows restored. Regulatory agencies and public grantors, who need defensible numbers. Arbitration funders, who price the claims.
Solution: A contract-economics firm. It runs a counterfactual tax engine that recomputes each contract's cash flow under the old taxes and under IBS/CBS/IS, year by year through the transition, including lost or gained credits. It produces a standardized rebalancing claim or defence, and offers a shared methodology that regulators can adopt to settle claims in bulk.
Why only in 2035: The CBS replaces PIS/Cofins in 2027, ICMS and ISS fall from 2029 and end in 2033, and the Imposto Seletivo starts in 2027. The full gap between the bid assumptions and reality only crystallizes after 2033.

### id=r2-086
Problem (2035): Car-rental companies, leasing banks and corporate fleets buy cars betting on resale value three years later. In 2035 the Imposto Seletivo on polluting vehicles makes the resale value of combustion cars hard to predict, and that uncertainty drives up the cost of fleet funding.
Who pays: Rental companies, auto banks and fleet managers pay a premium for a guaranteed resale value, which lowers their funding cost. Automakers pay to back their own models.
Solution: A residual-value underwriter. It models how Imposto Seletivo rates and their expected changes flow into new-car prices and, through them, used-car prices by engine and emissions class. It sells resale-value guarantees per contract and hedges by running its own remarketing channel to regions and buyers where the tax hits less.
Why only in 2035: The Imposto Seletivo on polluting vehicles starts in 2027 and phases in through 2033, with rates set by later law. By 2035 the full rate is in force and fleets bought during the transition are reaching resale.

### id=r2-091
Problem (2035): In 2035, beverage and consumer-goods companies cannot quickly predict how changes to Imposto Seletivo rates or product definitions will affect formulations, pack sizes and portfolio margins. A small recipe or classification change can alter tax exposure across thousands of SKUs.
Who pays: Food, beverage and consumer-goods manufacturers pay subscriptions and project fees because portfolio changes can protect margins and avoid costly relabeling or rework.
Solution: The company maintains a structured product model linking ingredients, formulation, packaging, classification and sales channels to current Selective Tax rules. It runs scenario comparisons and gives product teams compliant formulation and portfolio options for review by their tax and regulatory staff.
Why only in 2035: Imposto Seletivo begins in 2027 on categories including tobacco and certain beverages, while rates and detailed rules are set through later legislation and implementation.

### id=r2-069
Problem (2035): In 2035, quantum-vulnerable public-key crypto (RSA, ECDSA, ECDH) is disallowed in NIST standards, yet the grid's field devices (substation IEDs, smart meters, DER gateways, protection relays, hydro plant controllers) last 20 to 30 years and verify firmware and commands with keys burned into hardware. They cannot be patched; the hardware has to change or be wrapped.
Who pays: Transmission and distribution utilities, generators and ONS-connected plants, required by cybersecurity rules and by insurers and lenders to show quantum-safe command and firmware chains; paid per device or substation retrofitted, plus a key-management subscription.
Solution: A field-hardware company (not a scanning tool). It installs post-quantum bump-in-the-wire modules and hardware security modules at substations and meter concentrators. It produces a quantum-safe root-of-trust daughterboard for the most common IED and meter families, re-signs firmware through a PQC signing chain, and runs the crews that physically swap devices during scheduled outages.
Why only in 2035: NIST IR 8547 deprecates RSA/ECDSA/ECDH after 2030 and disallows them after 2035, and the PDE 2035 grid adds millions of inverter-connected and distributed devices that need authenticated control. Physical replacement takes years of outage windows, so the deadline becomes a capital programme around 2030-2035. (NIST 'final' wording confirmed only via secondary sources.)

### id=r2-030
Problem (2035): In 2035, borrowers with several payroll loans who lose a job may leave formal payroll collection and face a sudden repayment cliff. Lenders and workers have little time to negotiate before arrears accumulate.
Who pays: Lenders, employers, and worker benefit providers pay for lower losses and smoother job transitions.
Solution: When a verified employment termination occurs, present the borrower with a consolidated balance and repayment choices, then route a consented restructuring request to participating lenders. Support affordable account-based payments and track the agreed schedule after payroll deductions end.
Why only in 2035: Crédito do Trabalhador has expanded multi-contract borrowing, while high household debt service leaves limited capacity to absorb employment shocks.

### id=r2-016
Problem (2035): In 2035 a household's real committed outflow is split between loans (visible in SCR/Registrato) and dozens of Pix Automatico mandates on the salary account (school, health plan, installment plans, subscriptions) that no bureau sees, so lenders and the household itself underestimate debt service.
Who pays: Lenders and payroll-loan originators pay per query for a mandate-adjusted debt-service figure, because a central-bank debt-service-to-income cap (if adopted) or their own risk models need total committed outflow, not just loans; households use the consolidated view free.
Solution: With Open Finance consent, reads every active Pix Automatico mandate (biller, max value per mandate, frequency) across the borrower's accounts, adds SCR loans and eSocial payroll deductions, and returns a single committed-outflow-to-income ratio plus a projected payday balance; offers one-tap cancellation or cap reduction of mandates to free margin before a new loan.
Why only in 2035: Pix Automatico reaches salary accounts only from 2027-07-01 and takes years to spread; Registrato/SCR shows loans but not recurring mandates; debt service sits near record ~28.5-29% of income and a debt-service cap is under study, so by 2035 the invisible mandate layer is large and measuring it is a compliance need.

### id=r2-000
Problem (2035): In 2035 household agents open, renew and resize Pix Automático mandates on people's behalf (subscriptions, utilities, instalments, school fees). Each mandate has its own max value, but nobody sees the sum: the combined caps routinely exceed the salary landing in the account, and debits collide on payday.
Who pays: Banks that hold salary accounts pay per account, because mandate collisions drive overdraft use, failed debits, 80-day refund claims and churn; agent platforms pay to plug in so their mandates are not the ones that bounce.
Solution: A mandate ledger and budget layer at the salary-account bank: it reads every active mandate across institutions (via Open Finance consent), shows the sum of max values against expected income, and lets the person or their agent set an envelope (e.g. mandates may total at most X% of net pay). New mandates that break the envelope are queued for human approval; payday debits are sequenced by priority (rent before streaming) instead of arrival order.
Why only in 2035: Pix Automático in salary accounts exists only from 2027-07 and Pix stays above 55% of payments through 2035, so recurring mandates become the default bill rail; cheap inference lets agents create mandates at near-zero cost, multiplying their count; Registrato/SCR shows loans, not mandates, so no official view of the aggregate exists.

### id=r2-081
Problem (2035): After ISS ends, municipalities have no tax of their own on services. Their revenue depends on the IBS being attributed to the right place of consumption. A misreported delivery address, a remote service booked at headquarters or a platform's default address quietly sends a city's revenue elsewhere, and no one in city hall can see it.
Who pays: Municipalities and their associations, on a success fee over recovered IBS attribution. States pay for the same service on their share.
Solution: A destination-audit firm. It models expected consumption per municipality from independent signals (population, electricity, mobile and delivery data, registered businesses), compares that with the IBS each city is credited, finds the sectors and large taxpayers where attribution drifts, and files documented challenges with the central management body.
Why only in 2035: ISS and ICMS are extinguished in 2033 and IBS takes over fully. Before that, cities still collected ISS directly. By 2035, IBS attribution is their main service revenue, and its errors have had two years to accumulate.

### id=r2-001
Problem (2035): Consumer agents in 2035 file refund claims and disputes automatically, at scale and within seconds, using the 80-day Pix Automático refund window and every consumer-law lever. Small merchants receive thousands of machine-written claims a month and cannot answer them with humans.
Who pays: Mid-size and small merchants and the PSPs that serve them pay per resolved dispute or a share of recovered revenue, because unanswered claims are lost by default and dispute ratios raise their processing costs.
Solution: A merchant-side evidence agent wired into the merchant's order, delivery and messaging systems: for each incoming claim it assembles the delivery proof, the mandate terms the payer accepted, usage logs and prior communication, answers in the format the PSP requires, and settles low-value claims instantly where fighting costs more than refunding. It also scores which consumer agents file abusive patterns and shares that signal across merchants.
Why only in 2035: Agent-filed claims only become a flood when inference is cheap enough to dispute every small charge (prices down 100x-1000x by 2030 at fixed capability); the 80-day refund right on Pix Automático (2027) gives a uniform, high-volume channel; merchants had no reason to automate defence before the attack was automated.

### id=r2-052
Problem (2035): In 2035 apparel chains cannot forecast size curves: a large share of customers drop several sizes in a year, then some regain after stopping the drug, so stores pile up large sizes, run out of small ones, and customers delay buying clothes until their weight stabilises.
Who pays: Apparel retailers pay for forecasting and a buyback service that unlocks purchases; consumers pay a small subscription for size-change credit.
Solution: A size-curve forecasting engine fed by regional GLP-1 penetration estimates and retailer sales, plus a 'size-change guarantee': customers on a weight-loss journey buy now and trade garments back for a smaller size credit; returned items are graded, altered when possible or resold in outlet and resale channels, and the data refines the curve.
Why only in 2035: Fast, mass, repeated size changes in the paying population only happen once GLP-1 pens are cheap and competing generics are everywhere (2026-2035); tirzepatide still patented until 2036 keeps a mix of drugs, doses and stop-start behaviour, so size trajectories stay volatile through 2035.

### id=r2-024
Problem (2035): In 2035, workers with formal jobs can still lose financial room to maneuver when multiple payroll loans, recurring Pix mandates, and income volatility collide. No single ledger shows what remains safely spendable across those obligations.
Who pays: Banks, payroll lenders, and employers pay to reduce missed payments, refinancing churn, and employee financial distress.
Solution: With worker consent, reconcile payroll deductions, loan schedules, Pix mandates, and account cash flows into a live disposable-income forecast. Alert lenders and workers before overlapping obligations create a shortfall; offer a consent-based payment calendar and refinancing options within legal payroll limits.
Why only in 2035: By 2035, Crédito do Trabalhador has made multi-loan payroll borrowing commonplace, while Pix Automático has added cancellable recurring mandates that Registrato/SCR does not show.

### id=r2-028
Problem (2035): By 2035, workers whose income varies by season or platform demand must choose between rigid debt installments and expensive short-term borrowing. Lenders lack a dependable way to match repayment to actual earning cycles.
Who pays: Banks, payroll lenders, and platforms pay for better repayment performance and lower manual collections costs.
Solution: Use consented account inflows and platform payout histories to forecast an individual’s earning calendar. Structure installments with a small base payment and pre-agreed variable top-ups when income exceeds a threshold, with transparent caps and user control.
Why only in 2035: A large, mostly informal platform workforce persists into 2035, while Pix provides frequent payment data that can support cash-flow-based repayment design.

### id=r2-056
Problem (2035): Em 2035, empregadores com uniformes obrigatórios enfrentam trocas frequentes de tamanhos quando trabalhadores perdem peso durante o uso de GLP-1; peças que deixam de servir viram custo e risco de segurança.
Who pays: Empresas de logística, indústria, saúde e serviços que fornecem uniformes e precisam controlar custos e conformidade de vestimenta.
Solution: A empresa opera um serviço de ajuste e reuso de uniformes: mede peças e disponibilidade por local, adapta roupas em oficinas regionais e redistribui peças em bom estado conforme mudam os tamanhos dos trabalhadores.
Why only in 2035: Versões concorrentes de semaglutida e preços materialmente menores ampliam o uso até 2035, tornando a mudança de tamanho mais frequente em grandes equipes.

### id=r2-054
Problem (2035): In 2035 employers and health plans watch employees buy cheap generic semaglutide on their own while some want patented tirzepatide; plans pay for the downstream costs (or savings) without controlling adherence, muscle loss or the switch timing before tirzepatide goes generic in 2036.
Who pays: Self-insured employers and health-plan operators pay a per-member fee plus a share of measured savings in diabetes, orthopaedic and cardiovascular claims.
Solution: A GLP-1 benefit manager outside the clinic: subsidises generic semaglutide through pharmacy networks, conditions the subsidy on persistence and quarterly lean-mass checks, bundles strength-training access, and manages a timed migration plan for members who need tirzepatide, with contracts written to reprice automatically when tirzepatide loses patent protection (2036, or earlier on compulsory licence).
Why only in 2035: Only in 2035 do both conditions coexist: semaglutide is cheap and multi-sourced after 2026, so subsidy is affordable at scale, and tirzepatide's patent cliff sits right after the horizon, making the timing of switches a real cost decision; the medication tax cut further lowers the subsidy cost.

### id=r2-064
Problem (2035): In 2035 Brazilian primary aluminium runs on clean hydro power, but EU CBAM charges its direct emissions, and those come mostly from consumable carbon anodes and PFC anode effects, which clean electricity does not remove. Billet exporters already losing EU share (-44% in H1 2026) face the full CBAM bill once free EU allowances are gone.
Who pays: Brazilian smelters and billet exporters selling to the EU, who pay CBAM cost through lower prices or lost contracts; paid as a share of the CBAM cost avoided per tonne.
Solution: An engineering-and-finance company that retrofits existing potlines in stages: anode-effect suppression control, then inert or low-consumption anode cells where the technology is ready, financed off-balance-sheet and repaid from a contracted share of the avoided per-tonne CBAM cost. It also runs the per-shipment emissions data the EU importer needs to declare.
Why only in 2035: CBAM's definitive phase began in 2026, certificate sales open 2027-02-01, and the cost passed to producers grows as free EU allowances phase out through 2034, so in 2035 the full direct-emission charge lands for the first time. Smelters with clean power have nothing left to cut except the anode. (Assumption to verify: the CBAM scope for aluminium is direct emissions plus PFCs.)

### id=r2-080
Problem (2035): In 2035 legacy ICMS credit balances change hands between companies, but a buyer cannot tell whether a balance will survive a later state audit. A credit built on a revoked incentive or an unproven entry can be disallowed years after the sale, so the market trades at deep, blanket discounts.
Who pays: Buyers of legacy ICMS balances (large IBS payers using them to offset tax) pay a premium per real of credit. Sellers pay for a certified file because it raises their sale price.
Solution: A title-insurance company for tax credits. It rebuilds each balance from the original electronic invoices and ledgers, flags entries tied to incentives or suppliers with audit histories, issues a certificate per tranche and insures the buyer against state disallowance. It keeps a registry so the same balance cannot be sold twice.
Why only in 2035: ICMS is extinguished in 2033 and its balances become transferable to third parties under the transition rules. The stock is large (about R$59 bn, up 70% in 5 years), so a liquid secondary market first exists after 2033 and needs a trust layer.

### id=r2-087
Problem (2035): Hospitals sell bundled procedure packages to health plans that mix Anvisa-registered drugs (60% reduction or zero rate), devices and implants with other rates, and services at the full rate. In 2035, after the 2031 review changed the lists, many fixed-price packages carry the wrong tax mix: hospitals either overpay or are exposed to assessments, and health plans cannot tell whether a package price is fair.
Who pays: Hospital groups pay to stop leaking margin on mispriced packages. Health plans pay to audit and renegotiate package prices against their real tax content.
Solution: A package-tax engine for healthcare. It breaks each bundled procedure into its line items, maps every item to its Anvisa registration and current rate list, recomputes the tax and the credits per package, and generates repriced contracts and the fiscal documents that support them. Each list revision is pushed to every affected package automatically.
Why only in 2035: The 60% reduction and zero rates for Anvisa-registered medicines phase in through 2033, with a review in 2031 and lists set by secondary rules, so the rate mix inside a package keeps changing until the regime settles after 2033.

### id=r2-031
Problem (2035): In 2035, households under sustained debt pressure can have enough income over a month but too little cash on a particular day because loan deductions and recurring bills cluster together. They resort to costly credit to bridge timing gaps.
Who pays: Banks and employers pay for fewer overdrafts, emergency advances, and missed essential payments.
Solution: With consent, forecast payday, payroll deductions, Pix mandates, and essential bills across linked accounts. Let the household choose a minimum protected balance and request date changes or split payments from participating billers before a predicted shortfall.
Why only in 2035: Household debt service remains structurally high into the early 2030s, and Pix Automatico makes recurring debits more common while permitting cancellation and refund processes.

### id=r2-095
Problem (2035): In 2035, many companies still need to preserve and explain historical tax records created under PIS/Cofins, ICMS and ISS while operating under IBS/CBS. Audits, disputes and credit claims span both the retired and current regimes, but software migrations often lose the links between them.
Who pays: Large businesses, accounting firms and lenders pay for long-term record custody and retrieval because historical tax evidence supports audits, claims and financial diligence.
Solution: The company converts legacy tax records into a searchable, immutable case archive, preserving original documents and linking each entry to its successor-system treatment where applicable. It prepares evidence bundles for audit, dispute resolution, credit transfer or corporate diligence.
Why only in 2035: The reform retires PIS/Cofins and phases out ICMS/ISS through 2033 while legacy credit balances and historical obligations continue to require evidence afterward.

### id=r2-019
Problem (2035): By 2035 private payroll-loan portfolios are among the largest household credit pools, and their main risk is correlated job loss in specific sectors and occupations hit by AI, which lenders and receivables-fund investors cannot price or hedge.
Who pays: Lenders, receivables funds (FIDCs) and reinsurers pay for layoff-risk indices, portfolio stress tests and index-linked hedges, because concentrated job-loss risk is what drives capital requirements and fund ratings.
Solution: Builds employer- and occupation-level layoff and wage-cut indices from aggregated, anonymised hiring/termination flows and AI-exposure data; prices individual payroll loans by employer stability; structures and sells job-loss-index swaps and credit-insurance layers so originators can offload sector concentrations.
Why only in 2035: R$117 bn originated in the first year of Credito do Trabalhador and repeated multi-loan borrowing make the asset class large by the 2030s; the IMF result that AI-exposed office work faces wage pressure makes job-loss risk correlated rather than idiosyncratic; household leverage stays at 45-50% of income, so defaults hit hard.

### id=r2-071
Problem (2035): In 2035 humanoid robots ship at millions of units a year worldwide (Goldman: about 6.5 million per year, very uncertain), and those working in Brazilian warehouses and factories wear out actuators, harmonic gearboxes, joints and battery packs within a few years. Sending them back to Asian OEMs means months of downtime and import costs, so fleets stop.
Who pays: Factories, logistics operators and robot leasing companies in Brazil and Latin America, paying per refurbished actuator or a per-robot uptime contract; OEMs without local presence pay to certify the shop as authorised service.
Solution: A regional remanufacturing plant for robot actuators: teardown lines, precision regrinding of gears and bearings, motor rewinding, encoder recalibration and end-of-line test benches, plus a stock of refurbished joints shipped for swap within 48 hours. Fleets swap modules on site and send worn ones back to the plant. Battery modules go to second-life or recycling.
Why only in 2035: Only when humanoid volumes reach millions per year (2035 forecasts) does the installed base in a market like Brazil become big enough to support an industrial reman plant. Before that, repair stays with the OEM. The same logic follows scaled autonomous fleets (Waymo above 5 million rides/week by 2030) whose hardware wears out on a schedule.

### id=r2-059
Problem (2035): Em 2035, fabricantes e redes varejistas precisam decidir quais produtos reformular ou retirar quando o uso de GLP-1 e a tributação de bebidas açucaradas mudam a demanda por categorias, mas os dados de venda não explicam bem a causa da mudança.
Who pays: Fabricantes de alimentos e bebidas e redes de supermercados, que pagam por decisões melhores de portfólio, estoque e investimento em reformulação.
Solution: A empresa integra dados de sell-through, promoções, preços e mudanças tributárias para estimar a migração entre categorias e testar em lojas pilotos novos produtos e posicionamentos antes de escalar produção.
Why only in 2035: Até 2035, GLP-1 mais barato altera padrões de consumo e o Imposto Seletivo sobre bebidas açucaradas atravessa uma transição iniciada em 2027.

### id=r2-049
Problem (2035): In 2035 workers in heavy manual jobs (construction, logistics, agribusiness, meatpacking) lose weight on cheap GLP-1 without strength training, losing lean mass too; grip and lifting capacity fall and musculoskeletal injuries and sick leave rise in exactly the jobs that need muscle.
Who pays: Employers with heavy-labour workforces pay per worker, because accident and sick-leave rates drive their occupational accident contribution and productivity; workers' accident insurers co-fund it.
Solution: On-site lean-mass and strength screening (bioimpedance, grip dynamometry) every quarter at the workplace, flagging GLP-1 users with fast lean-mass loss; a supervised 20-minute resistance and protein protocol in shifts, job-rotation recommendations during rapid loss phases, and an injury-risk dashboard tied to the employer's accident records.
Why only in 2035: Mass self-paid GLP-1 use only arrives with generic semaglutide (2026-2035), and it lands on a population whose physical inactivity keeps rising toward ~35%, so weight loss happens without the exercise that preserves muscle; a measurable occupational injury signal appears only once millions of manual workers are on the drug.

### id=r2-089
Problem (2035): In 2035, exporters and investment-heavy firms face costly uncertainty when IBS/CBS refunds take longer than statutory timelines or arrive with disputed calculations. The tax receivable exists, but its status and delay costs are hard to establish across agencies and systems.
Who pays: Exporters, manufacturers and lenders pay for case management and evidence because faster, better-supported refunds reduce financing costs and disputes.
Solution: The company ingests invoices, tax returns and refund notices, reconciles claimed credits to source transactions, files structured refund requests and maintains an auditable timeline. When deadlines lapse, it prepares the documented claim for Selic adjustment and escalation.
Why only in 2035: The post-transition IBS/CBS system creates credit refunds with 30/60/180-day statutory windows and Selic for late payment; mature refund volumes make systematic monitoring commercially useful.

### id=r2-004
Problem (2035): Firms running thousands of agents in 2035 sign multi-year inference contracts, but the price of a given capability level falls fast when new and slowly after two years. Buyers lock in prices that look cheap and become expensive; providers misprice capacity. Nobody has a reliable curve to price the forward.
Who pays: CFOs of companies with large agent fleets (banks, retailers, BPOs) pay to hedge or re-strike contracts, and inference providers and data-centre operators pay to sell capacity forward at a credible price.
Solution: A pricing and clearing house for inference forwards: it defines standard contracts by capability tier (indexed to a basket of benchmarks, not to a model name), publishes a forward curve that models the decaying rate of price decline by model age, and clears forwards and swaps between buyers and providers with margin. Firms can also switch fixed workflows to older, cheaper tiers when the curve says the price gap justifies it.
Why only in 2035: The non-obvious fact: prices for new state-of-the-art capability fall ~75x a year but only ~4.7x a year two years after debut, so naive constant-decline extrapolation is wrong and the error is large; agent workloads by 2035 are large and steady enough to need hedging, as energy consumption does.

### id=r2-090
Problem (2035): In 2035, manufacturers struggle to choose where to place production and distribution when the old ICMS/ISS regime has ended and IBS/CBS applies across the country. Site choices made on outdated state-tax advantages can leave expensive plants and logistics networks in the wrong places.
Who pays: Manufacturers, distributors and industrial developers pay for location and network redesign because tax treatment affects long-lived capital decisions.
Solution: The company models candidate sites, supplier networks and customer destinations under the current IBS/CBS rules, then recommends facility locations and flows alongside freight, labor and energy constraints. It monitors rule changes and updates investment cases before commitments.
Why only in 2035: ICMS and ISS phase down from 2029 and end in 2033 as IBS reaches the new-system regime, removing the old state-tax basis for location planning.

### id=r2-023
Problem (2035): In 2035 over 2.5 M platform workers, mostly informal and outside eSocial, earn across several apps but cannot pledge that income, so they pay unsecured rates while payroll workers borrow cheaply against salary.
Who pays: Lenders pay a registration fee per lien and platforms pay a small fee to offer the benefit, because a pledged, multi-platform earnings stream lets lenders price near payroll-loan levels and reduces driver/courier churn for platforms.
Solution: A registry and settlement agent for platform earnings, modeled on card-receivables registries: the worker assigns future payouts from every participating platform to one registered account; lenders take a registered lien with a cap of a share of observed average earnings; platforms pay out through the registry, which deducts instalments first and passes the rest instantly via Pix.
Why only in 2035: Platform work grows from 1.7 M (2024) to over 2.5 M by 2035, still mostly informal, so it stays outside eSocial-based payroll lending; Pix Automatico is optional and freely cancellable, so it cannot serve as collateral, which leaves assignment of receivables at the payout source as the only reliable route.

### id=r2-063
Problem (2035): Em 2035, o grande volume de canetas e embalagens de GLP-1 cria um fluxo crescente de resíduos farmacêuticos domésticos, enquanto municípios e redes de farmácia têm dificuldade para separar componentes e documentar seu destino.
Who pays: Fabricantes, distribuidores e redes de farmácia que precisam financiar coleta e destinação rastreável de resíduos de seus produtos.
Solution: A empresa instala pontos de retorno em farmácias e locais de trabalho, consolida os recipientes em rotas licenciadas e separa materiais e resíduos farmacêuticos para tratamento apropriado, fornecendo relatórios de volume e destinação aos financiadores.
Why only in 2035: A queda gradual do preço da semaglutida e a presença de diversas versões concorrentes até 2035 ampliam o número de canetas em circulação e, por consequência, o fluxo de descarte.

### id=r2-061
Problem (2035): Em 2035, academias, clínicas de reabilitação e empregadores acumulam equipamentos e acessórios dimensionados para uma faixa estreita de corpos, enquanto mudanças de tamanho dos usuários deixam parte do estoque sem uso.
Who pays: Academias, redes de saúde, centros de reabilitação e empresas com espaços de atividade física, que querem reduzir compras e manter equipamentos utilizáveis por mais pessoas.
Solution: A empresa redesenha, aluga e mantém equipamentos modulares com faixas amplas de ajuste, além de operar um mercado de revenda e redistribuição de peças compatíveis entre unidades.
Why only in 2035: O uso mais amplo de GLP-1 até 2035 aumenta a variação de medidas corporais entre usuários ao longo do tempo; a inatividade permanece um problema estrutural, não resolvido pela moda fitness.

### id=r2-078
Problem (2035): Factories, mines and ports that adopt humanoid and mobile robots face unpredictable downtime, scarce replacement parts and few technicians able to service mixed fleets in remote locations.
Who pays: Manufacturers, mining companies, ports and robot fleet operators pay for uptime guarantees and predictable maintenance costs.
Solution: Build regional robotics service depots with certified technicians, diagnostic rigs and exchange pools for actuators, hands, batteries and perception modules; dispatch field teams under uptime contracts.
Why only in 2035: Goldman Sachs’ 2035 forecast cited in the brief projects about 6.5 million humanoid units annually, though the forecast is uncertain. If deployments reach even a fraction of that scale, service infrastructure becomes a necessary layer.

### id=r2-084
Problem (2035): In 2035, IBS/CBS is withheld at settlement on every card and Pix sale. When a sale is returned, cancelled, partly refunded or charged back weeks later, the tax already split off has to be recovered through a separate process. Fashion and electronics e-commerce, where returns run high, carries a growing stock of tax paid on sales that never happened.
Who pays: High-return retailers and marketplaces pay per recovered real. Acquirers and payment institutions pay to offer reversal handling as a feature.
Solution: A reversals clearinghouse between merchants, acquirers and the tax authority. It matches each refund or chargeback to the original split transaction and generates the correcting fiscal documents automatically. It nets reversals against new sales on the same day, so the merchant never waits for a refund on tax from a sale that never closed.
Why only in 2035: Split payment runs broadly in retail and B2B through 2033. Because it segregates tax at the moment of financial settlement, a reversal becomes a tax problem that did not exist when tax was paid monthly on net sales.

### id=r2-088
Problem (2035): In 2035, companies with multi-state operations still cannot reliably reconcile legacy ICMS credit balances against the tax positions of potential buyers. State records, court orders and corporate ledgers disagree, delaying transfers and leaving valid balances stranded.
Who pays: Large companies holding legacy credits and buyers seeking verified balances pay transaction and servicing fees because a completed transfer releases working capital or reduces tax cost.
Solution: The company builds a state-by-state evidence ledger linking each credit to invoices, filings, audits, disputes and permitted transfer routes. It verifies balances, matches eligible buyers, assembles transfer packages and tracks approval through settlement.
Why only in 2035: From 2033, ICMS balances become transferable to third parties under transition rules, creating a market that needs specialized verification and transaction infrastructure.

### id=r2-039
Problem (2035): In 2035 employers cannot find enough young workers, while millions of people aged 62-72 (who retired under the final 2033 rules) want part-time work to supplement their pension; combining a pension with a job means labour, tax and contribution rules that small firms do not know how to handle, so the match does not happen.
Who pays: Employers (retail, logistics, healthcare admin, back offices) pay a markup on hours worked, because filling shifts is cheaper than raising wages or leaving them empty; retirees pay nothing.
Solution: An employer-of-record built for workers already receiving a pension: it hires the retiree, designs shifts suited to their health (short blocks, no night work), handles payroll, contributions and the pension rules, and lends the workers to client firms, which can also share workers among themselves; it adds occupational health checks and adapted workstations.
Why only in 2035: The working-age population peaks around 2033 and then falls, the cohort entering the labour market in 2035 is smaller, and the transition rules end at 100/105 points in 2033 with minimum ages of 62/65; from then on there is a large, predictable pool of recent retirees exactly when firms compete hardest for young workers.

### id=r2-026
Problem (2035): Workers changing occupations in 2035 can face a sudden pay cut while payroll-linked debt remains sized for their previous salary. Existing refinancing often arrives only after missed payments.
Who pays: Payroll lenders and employers pay to retain performing loans and reduce defaults during job transitions.
Solution: With worker authorization, detect an employer or payroll change and recalculate repayment affordability from the new verified wage. Coordinate a temporary lower installment or term extension across participating lenders before the first shortfall.
Why only in 2035: A studied reduction in hourly wages for some workers moving from highly AI-exposed to less-exposed occupations may increase pay volatility and inequality through 2035.

### id=r2-065
Problem (2035): In 2035 Brazilian steel slabs sold to EU rerollers (exports rose from about 0.27 Mt to 1.02 Mt in H1 2026) carry a growing CBAM charge because blast furnaces run on fossil coke; there is no large-scale, consistent bio-reductant that integrated mills can swap in.
Who pays: Integrated mills and slab exporters, who pay per tonne of bio-reductant because each tonne of coke replaced lowers the embedded emissions declared under CBAM; EU rerollers co-sign offtake to keep their imported slab cheap.
Solution: Industrial continuous-carbonisation plants next to planted eucalyptus, producing high-strength, low-fines metallurgical charcoal and briquetted bio-coke at the spec blast furnaces need for partial coke and PCI substitution, delivered under long-term offtake to slab-exporting mills. It builds on Brazil's existing charcoal pig-iron know-how, scaled from artisanal kilns to plants with consistent quality.
Why only in 2035: The CBAM cost passed to Brazilian producers grows each year until free allowances end in 2034, and slab exports to the EU are rising, so by 2035 the value per tonne of coke displaced is big enough to fund capital-heavy carbonisation plants. (Assumption to verify: sustainably sourced biomass counts at zero emission factor in CBAM embedded emissions.)

### id=r2-074
Problem (2035): By 2035, overloaded and aging transformers become a bottleneck: a failed unit can strand generation or interrupt entire industrial corridors while replacement lead times remain long.
Who pays: Utilities, transmission concessionaires, mines and industrial parks pay to avoid outages, replacement capex and lost throughput.
Solution: Build a specialized field-service and refurbishment company that diagnoses large transformers, replaces insulation and bushings, installs continuous condition monitoring, and maintains a reserve fleet of compatible units for rapid swaps.
Why only in 2035: PDE 2035 projects capacity rising from about 255 GW to 367 GW, increasing the load and connection demands on long-lived grid equipment. More variable generation and storage add switching and operational complexity.

### id=r2-057
Problem (2035): Em 2035, trabalhadores em funções fisicamente exigentes podem perder força e capacidade de esforço durante mudanças rápidas de peso, elevando faltas, acidentes e afastamentos, enquanto a inatividade continua alta.
Who pays: Empregadores e seguradoras de acidentes de trabalho, que pagam por afastamentos, substituições e lesões evitáveis.
Solution: A empresa combina avaliações funcionais periódicas com programas presenciais de força e retorno gradual às tarefas, ajustando escalas e exigências do posto a medidas de capacidade observadas, sem usar o peso como substituto da aptidão.
Why only in 2035: A queda gradual do preço da semaglutida amplia seu uso até 2035, enquanto a tendência de inatividade física mantém baixa a capacidade de esforço de parte da população.

### id=r2-077
Problem (2035): Brazilian iron ore and steel producers risk losing margin in export markets if they ship carbon-intensive intermediate products without a cost-competitive lower-emissions route.
Who pays: Mining and steel companies pay for a saleable low-carbon iron product and reduced exposure to EU carbon costs; foreign steelmakers pay for qualifying feedstock.
Solution: Develop shared industrial plants near ore and renewable power that use electric processing and, where supply and economics permit, hydrogen-based direct reduction to produce low-carbon hot briquetted iron for export.
Why only in 2035: EU CBAM entered its definitive phase in 2026, with certificate sales from 2027 and free allowances phasing out through 2034. Brazil has abundant renewable resources and iron ore, creating a potential cost advantage for low-carbon iron.

### id=r2-051
Problem (2035): In 2035 millions of GLP-1 users eat small meals and need dense protein to keep muscle; Brazil's food industry depends on imported whey protein isolate while domestic dairy co-ops still discard or underuse liquid whey from cheese making.
Who pays: Food and supplement brands pay for domestic, stable-price protein ingredients; dairy co-ops get paid for a by-product that is now a cost or effluent problem.
Solution: Builds regional whey-fractionation plants next to cheese clusters (Minas Gerais, Parana, Rio Grande do Sul) that collect liquid whey from small and mid co-ops, run ultrafiltration and drying to concentrate and isolate, and sell to brands under long-term contracts indexed to milk prices instead of the dollar.
Why only in 2035: Protein demand per eating occasion only becomes a mass-market constraint once GLP-1 use is cheap and widespread (generic semaglutide 2026-2035), and the inactivity trend means diet, not exercise, has to carry muscle preservation; the medication tax cut lowers drug cost further and extends the user base.

### id=r2-093
Problem (2035): In 2035, retailers and B2B platforms cannot reconcile every sale's invoice, IBS/CBS liability, payment settlement and refund or adjustment across multiple payment methods. Small per-transaction mismatches accumulate into material close delays and customer disputes.
Who pays: Large retailers, marketplaces, payment processors and enterprise software providers pay per transaction or through annual contracts to reduce reconciliation labor and tax exposure.
Solution: The company connects fiscal documents, payment events and tax calculations, matches them at transaction level, and routes discrepancies to the right finance or tax queue. It produces a traceable close file and supports corrections through existing systems.
Why only in 2035: Broad split payment is expected to operate by 2033, with tax segregated at financial settlement; the resulting link between payment and tax events creates a reconciliation workload.

### id=r2-029
Problem (2035): Families in 2035 often share rent, utilities, and household debt payments across several accounts, but each bank sees only its own customer’s slice. A household can be solvent in aggregate and still miss a bill because cash is poorly coordinated.
Who pays: Banks, credit unions, and utility providers pay for lower household delinquency and better retention.
Solution: Offer an opt-in household cash-flow workspace that links members’ accounts, maps shared bills and loan obligations, and proposes who pays what and when. Initiate approved Pix transfers or reminders without pooling funds or making credit decisions on behalf of members.
Why only in 2035: Persistent household debt service near a quarter or more of income makes coordination valuable, and Open Finance plus Pix can connect and move funds across institutions.

### id=r2-055
Problem (2035): In 2035 a large middle-class cohort has lost a lot of weight on cheap GLP-1 and lives with excess skin; demand for body-contouring surgery outstrips surgeon capacity and patients finance it with expensive consumer credit and choose surgeons with no outcome data.
Who pays: Patients pay through instalment financing; plastic-surgery clinics pay a referral and scheduling fee for pre-qualified, weight-stable patients.
Solution: A financing and matching platform outside the operating room: underwrites loans only after verified weight stability (months of stable weigh-ins at partner pharmacies) to cut complication and revision risk, matches patients to accredited surgeons with published outcome data, and sells pooled loan portfolios to credit funds.
Why only in 2035: Mass weight loss in the paying middle class only appears with generic semaglutide and falling pen prices between 2026 and 2035; by 2035 enough people have reached a stable post-loss weight to create sustained demand, and the dispensing and weigh-in history needed to underwrite safely exists.

### id=r2-062
Problem (2035): Em 2035, consumidores de baixa renda podem interromper tratamentos de GLP-1 quando o custo mensal compete com despesas essenciais ou quando há mudança de preço e disponibilidade entre marcas, mesmo com a queda geral dos preços.
Who pays: Empregadores, cooperativas de crédito e programas de benefícios que pagam por uma ferramenta para reduzir interrupções e despesas imprevisíveis dos participantes.
Solution: A empresa oferece uma conta de benefício com contribuição mensal flexível, comparação de preços em farmácias e alertas de saldo; o participante decide como usar o recurso e pode direcioná-lo a despesas de saúde elegíveis definidas pelo patrocinador.
Why only in 2035: A entrada gradual de concorrentes após a queda da patente da semaglutida reduz preços até 2035, mas a transição é desigual e a segunda queda relevante, da tirzepatida, fica após o horizonte.

### id=r2-094
Problem (2035): In 2035, procurement teams struggle to know whether a supplier's IBS/CBS credit treatment matches the goods or services actually received, especially across long supplier chains and corrected invoices. Errors can surface downstream after the buyer has closed its books.
Who pays: Large buyers and supply-chain finance providers pay for ongoing supplier-chain reconciliation because credit mismatches create tax, audit and payment uncertainty.
Solution: The company links purchase orders, invoices, delivery confirmations and tax records across buyer and supplier systems. It flags missing or inconsistent evidence before close and gives both parties a shared correction workflow with a durable audit trail.
Why only in 2035: The new IBS/CBS system makes credits and refunds central to business tax administration; split payment's gradual expansion through 2033 increases the need to reconcile tax collection with transaction evidence.

### id=r2-053
Problem (2035): In 2035 food retailers, restaurant chains and shopping-centre landlords see food sales fall unevenly by neighbourhood, depending on how many locals are on GLP-1; leases, store formats and food-court valuations are set on assumptions that no longer hold, and nobody has a local measure.
Who pays: Supermarket chains, food-service groups, CPG brands and real-estate funds that own shopping centres pay for a neighbourhood-level demand signal used in assortment, site selection, lease pricing and asset valuation.
Solution: Aggregates anonymised, k-anonymised GLP-1 dispensing volumes from pharmacy chains into a monthly penetration and persistence index per postal area, models its effect on category spend (snacks, sweets, alcohol, protein, portions) from retailer panels, and sells it as a data feed and as an adjustment factor in appraisals of food-anchored real estate.
Why only in 2035: Penetration becomes large and uneven only after generic semaglutide (2026) and gradual price falls through 2030-2035, which spread use by income and region at different speeds; the Selective Tax phasing in to 2033 adds a second, measurable shock to the same categories.

### id=r2-050
Problem (2035): In 2035 Brazilian soft-drink and beer bottling plants run far below capacity: the Selective Tax on sugary drinks and alcohol plus mass GLP-1 use (which also reduces cravings for sweets and alcohol) cut volumes, leaving expensive filling lines and regional plants stranded.
Who pays: Bottlers and their owners pay to monetise or exit stranded assets; consumer and medical-nutrition brands pay contract-manufacturing fees for capacity they cannot build fast.
Solution: Acquires or leases idle bottling lines and retrofits them (aseptic filling, UHT, protein-tolerant heat treatment) to co-pack high-protein drinks, oral nutrition supplements, electrolyte and fibre drinks for GLP-1 users; sells capacity by the hour to brands and runs the regulatory and quality layer, financed as an asset-repurposing fund.
Why only in 2035: The Selective Tax starts in 2027 with transition to 2033, so by 2035 it is fully phased in at the same time as a decade of cheap generic semaglutide; both hit the same product lines, and demand moves toward small, protein-dense liquid nutrition that needs exactly the filling capacity being freed.

### id=r2-037
Problem (2035): In 2035 thousands of 1970s-90s condominium buildings are owned mostly by people over 70 living alone; no one wants to be the volunteer síndico, assemblies cannot reach quorum, and urgent retrofits (elevator, fire safety, plumbing) are postponed because owners on fixed pensions refuse special charges.
Who pays: The condominiums, through a management fee; the retrofit is financed by a lender repaid through a long-term addition to the condo fee, plus a lien that is settled when units are sold or inherited.
Solution: A professional condominium management and retrofit company that takes over as síndico, handles digital assemblies with proxy voting for frail owners, plans the needed works (accessibility, elevators, safety), and arranges 15-20 year financing paid through condo fees, with each unit's share settled when the unit changes hands, so cash-poor elderly owners pay nothing upfront.
Why only in 2035: More solo households and fast growth of 60+ residents mean that by 2035 many older buildings have mostly elderly owners; pension pressure (INSS deficit rising to 3.05% of GDP, final transition rules from 2033) keeps their incomes tight, so financing tied to the property rather than to the owner becomes the only way to get the works done.

### id=r2-060
Problem (2035): Em 2035, pessoas que usam GLP-1 e famílias com orçamento apertado podem ter dificuldade para encontrar opções acessíveis de alimentos nutritivos em porções domésticas adequadas, sobretudo fora de áreas de alta renda.
Who pays: Redes de varejo, marcas de alimentos e governos locais que financiam acesso alimentar e querem reduzir desperdício e lacunas de oferta.
Solution: A empresa mapeia lacunas de preço e disponibilidade por bairro e organiza compras coletivas e contratos de fornecimento de itens nutritivos de preparo simples, com preços e composição transparentes para o varejista e o consumidor.
Why only in 2035: A queda gradual do preço das canetas amplia o uso de GLP-1, enquanto a tributação de bebidas açucaradas muda preços relativos e incentivos no varejo.

### id=r2-007
Problem (2035): When millions of consumer agents look for the best deal with similar models, they converge on the same product and seller at the same moment. In 2035 suppliers see demand whiplash: sudden spikes, stockouts and price swings that no historical forecast explains, followed by abrupt drops.
Who pays: Retailers, distributors and manufacturers of fast-moving goods pay a subscription, because herding demand destroys their forecast accuracy, inventory and margins; agent platforms pay or are paid to route intent, because their users get fewer stockouts.
Solution: An intent exchange: consumer agents post anonymised, non-binding purchase intents (item, window, price ceiling) in return for priority and better prices; suppliers see an aggregated forward queue of agent demand and can allocate stock, set prices and stagger delivery windows. Herding is dampened by spreading agents across equivalent offers before they all hit the same one.
Why only in 2035: Herding needs a critical mass of agents buying on behalf of people with similar decision logic, which becomes plausible once inference is 100x-1000x cheaper and AI is integrated into everyday tasks; Pix's dominance makes conditional, instant settlement of the eventual purchase easy.

### id=r2-003
Problem (2035): Agents can hold appointments for free, so in 2035 they book many clinic slots, restaurant tables, repair visits and public-service appointments speculatively and cancel at the last minute. Providers face phantom demand: calendars look full and chairs sit empty.
Who pays: Clinics, labs, salons, restaurants, technical-service firms and municipalities pay a per-booking fee, because no-shows and late cancellations eat directly into utilisation of expensive staff and equipment.
Solution: A booking-commitment protocol that providers expose to agents: every hold carries a small refundable deposit by Pix that decays as the slot approaches, priced by the provider's no-show data; agents that keep their bookings build a reliability score that lowers their deposits. Released slots are re-offered instantly to waiting agents in a queue, so the provider sells the same hour twice instead of losing it.
Why only in 2035: Speculative booking only becomes a mass problem when querying and holding dozens of options per person costs nothing, which the inference price collapse delivers by 2030; Pix's dominance (above 55% of payments) makes instant micro-deposits and refunds a cheap default.

### id=r2-021
Problem (2035): In 2035 office workers in their late 50s displaced by AI cannot retire: the transition rules ended in 2033 and the minimum age is a fixed 62 (women) / 65 (men), so they face years without salary, often still carrying payroll loans, and risk losing contribution time.
Who pays: Employers running restructurings pay for a bridge package instead of plain severance, because it is cheaper per exit, easier to negotiate with unions and lower in litigation and reputational risk.
Solution: For each exiting worker, computes the exact contribution path to the earliest retirement, pays the required INSS contributions and a declining monthly bridge income until the minimum age from a pooled fund financed by the employer at exit, and restructures existing payroll loans into the bridge so they do not default when the salary stops.
Why only in 2035: The points rule hits its cap in 2033 and minimum ages become permanent, so from then on there is no shortcut to early retirement; the IMF finding on wage pressure for AI-exposed occupations makes late-career displacement common by 2035; payroll loans tied to eSocial disappear with the job.

### id=r2-092
Problem (2035): In 2035, generic and specialty drug makers have difficulty deciding which registered medicines to supply in each channel when reduced IBS/CBS rates, zero-rated lists and reimbursement prices interact. Uncertain net proceeds can make low-margin medicines unreliable to produce.
Who pays: Pharmaceutical manufacturers and wholesalers pay for forecasts and portfolio planning because production and distribution commitments depend on net realized revenue.
Solution: The company combines medicine registration and list status with tax treatment, channel prices, rebates and demand data to forecast net proceeds by SKU and region. It identifies supply gaps and lets buyers and producers contract volume against transparent tax assumptions.
Why only in 2035: The reform gives registered Anvisa medicines a 60% IBS/CBS reduction and some products zero rating, while lists and detailed implementation are being specified across the transition.

### id=r2-075
Problem (2035): As Brazil’s large installed solar base ages, owners face costly failures and downtime from inverter components that are difficult to source or repair, even when the panels remain productive.
Who pays: Solar asset owners, commercial rooftop operators and insurers pay for faster restoration and lower lifecycle cost.
Solution: Operate regional inverter repair and remanufacturing depots with tested power modules, control boards and firmware; offer guaranteed turnaround and pooled spare inventory across brands.
Why only in 2035: Brazil has about 77 GW of solar, adding 10–11 GW annually, and the 2024–27 cohort reaches typical 10–15 year inverter replacement age in 2034–39. The need is fleet maintenance at scale, not an orphan-vendor event.

### id=r2-008
Problem (2035): Em 2035, agentes fecham milhares de compras e contratos rotineiros por dia, mas uma pequena parcela exige contexto humano: cláusulas conflitantes, entregas parciais, substituições ou cobranças contestadas. Cada empresa mantém equipes caras para resolver casos parecidos em sistemas incompatíveis.
Who pays: Marketplaces, bancos e grandes compradores pagam por caso resolvido e por redução de chamados e estornos.
Solution: Uma central independente recebe casos encaminhados pelos agentes, reúne documentos e eventos da transação, negocia dentro de limites definidos e devolve uma decisão estruturada ou pede intervenção humana. Publica conectores para os principais sistemas e cobra por resolução.
Why only in 2035: A queda do custo de inferência torna viável analisar o contexto de cada exceção; agentes amplamente integrados ao trabalho de escritório criam volume suficiente para uma central especializada.

### id=r2-034
Problem (2035): In 2035 more Brazilians die with no spouse, children or will, so 'herancas jacentes' (estates with no known heir) pile up in courts: apartments sit empty and decay for years, condo fees and IPTU go unpaid, and the property finally passes to the municipality as a run-down asset.
Who pays: Municipalities and the Federal District (who end up receiving vacant estates) pay a success fee on the value they recover; condominiums and utility companies pay to get their unpaid debts settled faster.
Solution: A court-appointed professional estate administrator (curador de heranca jacente) working at scale: it searches for heirs using civil, notary and genealogy records, takes care of the property right away (insurance, upkeep, renting it out), pays the estate's debts, and either hands the estate to the heirs it finds or prepares it for clean transfer to the municipality, which can then sell it or turn it into social housing.
Why only in 2035: Fertility below replacement since ~2005, more solo households and over a million new 60+ people a year mean that by the 2030s deaths of people with no direct heirs grow from an edge case into a recurring flow of urban properties, large enough to need industrial-scale handling.

### id=r2-073
Problem (2035): As inverter-based generation dominates, a local grid disturbance can destabilize voltage and frequency before conventional generators can respond, threatening industrial loads and regional supply.
Who pays: Transmission and distribution utilities, renewable project owners and large industrial customers pay for stability services and avoided outages.
Solution: Develop, own and operate grid-forming inverter installations at weak substations and renewable hubs, contracted to provide voltage support, black start and fast frequency response.
Why only in 2035: PDE 2035 projects a large increase in wind and solar capacity, while the plan also anticipates more than 6 GW of grid batteries. The resulting inverter-heavy system creates a market for controls and assets that actively stabilize the grid.

### id=r2-009
Problem (2035): Agentes de empresas e consumidores fazem pedidos, reservas e pagamentos em sistemas diferentes. Em 2035, a mesma intenção pode gerar duplicidade, incompatibilidade de horários ou compromissos que se anulam, embora cada agente tenha seguido corretamente sua instrução local.
Who pays: Redes de varejo, serviços, plataformas de reservas e bancos pagam taxas por reconciliação e redução de cancelamentos e disputas.
Solution: A empresa mantém um livro de compromissos entre organizações: recebe eventos de intenção e confirmação, detecta conflitos antes da liquidação, consulta os agentes envolvidos e propõe uma troca ou cancelamento conforme regras previamente aceitas.
Why only in 2035: Agentes passam a operar compras, agendamentos e pagamentos em escala, enquanto Pix segue dominante e amplia a automação de pagamentos recorrentes; coordenar compromissos entre sistemas vira uma função distinta de processar dinheiro.

### id=r2-043
Problem (2035): Em 2035, muitos negócios locais rentáveis ficam sem comprador quando seus donos se aposentam, especialmente em cidades onde há menos jovens para assumir operações.
Who pays: Compradores, cooperativas de crédito e redes regionais pagam por negócios avaliados, preparados e transferidos com menor risco.
Solution: A empresa padroniza dados operacionais, identifica funcionários ou empreendedores locais aptos a comprar, estrutura financiamento e acompanha a transição por etapas.
Why only in 2035: Coortes menores entram no mercado de trabalho enquanto mais proprietários chegam à aposentadoria; dados de pagamentos e operação permitem avaliar empresas pequenas com mais precisão.

### id=r2-010
Problem (2035): Em 2035, fábricas, clínicas, oficinas e centros de distribuição têm janelas curtas de capacidade sobrando, enquanto agentes de compra precisam encontrar disponibilidade compatível com prazo, localização e especificação. Catálogos estáticos não mostram o que pode ser produzido ou atendido agora.
Who pays: Operadores de capacidade pagam comissão sobre horas ou lotes vendidos; compradores pagam por acesso a disponibilidade verificável.
Solution: Uma bolsa conecta agentes compradores a capacidade ociosa em tempo real. Converte calendários, máquinas e restrições de operação em ofertas comparáveis, permite negociação automatizada e confirma o lote com sinal via Pix.
Why only in 2035: Agentes de compra e negociação tornam economicamente viável cotar continuamente milhares de combinações pequenas; a integração da IA às tarefas de escritório amplia o número de empresas capazes de publicar disponibilidade estruturada.

### id=r2-082
Problem (2035): Much of Brazil's warehouse, port-import and assembly capacity was sited to capture state ICMS incentives, not for logistics. In 2035, with ICMS gone, those sites are in the wrong place: tenants leave at lease end, and the owners and towns are left with stranded assets.
Who pays: Real-estate funds and owners of incentive-driven logistics parks, industrial tenants exiting leases early, and state development agencies that want to keep the jobs.
Solution: A special-situations operator. It maps every asset whose location rationale was fiscal, buys or takes stranded sites at a discount, and either re-tenants them for real logistics demand (consumer proximity, rail, ports) or converts them to data centres, cold chain or light industry. Before 2033 it advises tenants on exit timing and relocation.
Why only in 2035: ICMS is reduced from 2029 and extinguished in 2033, which ends the state tax incentives that decided where these sites were built. By 2035 the leases signed under the old logic are expiring.

### id=r2-044
Problem (2035): Em 2035, redes públicas e privadas mantêm prédios escolares subutilizados em bairros com menos crianças, enquanto falta espaço comunitário acessível para atividades, serviços e convivência de adultos mais velhos.
Who pays: Municípios, operadores de saúde e fundos imobiliários pagam por uso continuado do imóvel e serviços locais contratados.
Solution: A empresa converte alas ociosas de escolas em centros de serviços diurnos, oficinas, refeitórios e espaços de atendimento, com contratos de ocupação e operação compartilhada.
Why only in 2035: A população 60+ supera a de menores de 15 anos por volta de 2029, e coortes infantis menores reduzem a demanda por salas em parte da rede.

### id=r2-002
Problem (2035): By 2035 most B2B pricing, bidding and procurement in Brazil is done by agents negotiating with other agents. Agents trained on similar data and objectives drift into tacit price coordination without any human agreeing to it, and firms cannot show CADE that their agent did not collude.
Who pays: Large sellers, distributors and procurement departments pay an annual audit and monitoring fee, because a cartel finding means fines on revenue and reputational damage; their boards and auditors require evidence of competitive behaviour.
Solution: A competition-compliance lab for pricing agents: it runs the client's agent in simulated markets against copies of typical competitor agents, measures whether prices converge above competitive levels, flags strategies that punish undercutting or signal, and keeps a tamper-evident log of the agent's live decisions with the reasons it gave. It issues a periodic attestation that compliance and legal teams can show to CADE.
Why only in 2035: Only when negotiation is mostly agent-to-agent, which needs inference cheap enough to put an agent on every quote and bid, does tacit algorithmic collusion become systemic; the AI legal framework (PL 2338/2023, law by 2030) gives regulators a hook to demand documentation of how automated systems decide.

### id=r2-041
Problem (2035): Em 2035, hospitais e municípios enfrentam falta e alto custo de cadeiras de rodas, camas articuladas e outros equipamentos de mobilidade, enquanto unidades usadas ficam paradas ou são descartadas.
Who pays: Hospitais, operadoras de saúde e governos locais pagam por disponibilidade rápida e menor custo de aquisição.
Solution: A empresa recolhe equipamentos, certifica segurança e procedência, repara peças e opera um sistema de aluguel e redistribuição entre instituições conforme a demanda.
Why only in 2035: O crescimento anual do grupo 60+ amplia a procura por equipamentos; a escala torna viável uma rede nacional de recondicionamento e estoque compartilhado.

### id=r2-014
Problem (2035): Em 2035, agentes corporativos compram de milhares de fornecedores e geram obrigações cruzadas entre empresas. Mesmo quando duas partes devem valores uma à outra, os pagamentos ocorrem separadamente, consumindo liquidez e criando trabalho de conciliação.
Who pays: Plataformas B2B, grandes compradores e fornecedores pagam tarifa sobre obrigações compensadas e redução de custo financeiro operacional.
Solution: A câmara conecta faturas e confirmações de entrega, calcula posições líquidas entre participantes e envia instruções de liquidação pelos meios aceitos, incluindo Pix. Disputas ficam isoladas por item, sem bloquear o saldo incontroverso.
Why only in 2035: Agentes automatizam compras, recebimentos e processamento de faturas em escala; Pix permanece central nos pagamentos brasileiros, oferecendo uma infraestrutura local para liquidar posições líquidas com rapidez.

### id=r2-047
Problem (2035): Em 2035, lojas e serviços locais fecham sem reposição em bairros com menos trabalhadores jovens, deixando moradores mais velhos com menos acesso a compras e serviços cotidianos a pé.
Who pays: Varejistas, farmácias, operadores de serviços e proprietários pagam por pontos locais operáveis e demanda agregada.
Solution: A empresa transforma imóveis comerciais vagos em microcentros compartilhados, combina balcões de diferentes serviços e consolida compras, entregas e atendimento em um único operador local.
Why only in 2035: A população em idade ativa começa a cair após o pico esperado por volta de 2033, enquanto cresce a parcela de moradores idosos e sozinhos, aumentando o valor de serviços próximos.

### id=r2-085
Problem (2035): Small-business credit in Brazil is largely backed by card and Pix receivables registered for FIDCs and banks. In 2035 the receivable that actually reaches the merchant is net of tax split off at settlement, so collateral models calibrated on gross pre-reform flows overstate coverage, and merchants lose the tax float that used to fund their working capital.
Who pays: FIDCs, banks and fintech lenders that lend against receivables pay for corrected collateral values and loss models. Receivable registries license the data layer.
Solution: An analytics and rating company for post-split receivables. It estimates, per merchant and per transaction mix, the net-of-tax cash that will actually settle, including reduced-rate and zero-rate items and reversal patterns. It re-rates collateral pools and gives lenders covenants and pricing on the net figure.
Why only in 2035: By 2033 split payment segregates the net tax at settlement across retail and B2B, a change in what a receivable is worth that only becomes systemic once implementation is broad.

### id=r2-046
Problem (2035): Em 2035, pessoas que vivem sozinhas podem adiar viagens, internações ou mudanças porque não têm uma pessoa de confiança para assumir temporariamente seus animais de estimação.
Who pays: Donos pagam mensalidade; clínicas veterinárias e empresas de assistência incluem o serviço para reduzir abandono e interrupções de cuidado.
Solution: A empresa mantém uma rede verificada de cuidadores de contingência, guarda instruções veterinárias e alimentares autorizadas pelo tutor e coordena acolhimento temporário em eventos previstos ou emergenciais.
Why only in 2035: O crescimento dos domicílios unipessoais e a população de cães e gatos superior à de crianças ampliam o número de tutores sem apoio doméstico imediato.

### id=r2-013
Problem (2035): Em 2035, agentes escolhem entregas por preço e conveniência, mas milhares de destinatários e estabelecimentos alteram disponibilidade ao longo do dia. Rotas já montadas perdem eficiência com mudanças pequenas, e transportadoras não conseguem negociar cada ajuste individualmente.
Who pays: Transportadoras, varejistas e operadores de entrega pagam por janela preenchida e quilômetro evitado.
Solution: A empresa agrega pedidos e restrições de horário em uma bolsa local. Os agentes podem trocar janelas ou pontos de recebimento dentro de preferências autorizadas; o sistema recalcula a rota e liquida compensações entre participantes.
Why only in 2035: Agentes conseguem negociar e reagendar continuamente, e a queda do custo de inferência permite recalcular combinações locais com frequência; o volume de tarefas automatizadas de escritório torna viável integrar preferências de múltiplos vendedores.

### id=r2-038
Problem (2035): In 2035 Brazil's blood supply is squeezed from both sides: donors are mostly working-age adults, whose numbers peak around 2033 and then fall, while an older population uses far more transfusions (surgery, cancer, anaemia); public blood centres face more frequent shortages of key blood types.
Who pays: Private hospital networks and health plans, under supply contracts that guarantee volumes; state blood centres also pay for the extra collection capacity they add.
Solution: A blood and platelet collection operator that runs mobile and workplace collection units, keeps a loyal base of repeat donors through scheduling, health check-ups and paid time-off agreements with employers, and uses hospital surgery schedules to forecast demand by blood type and plan collection weeks ahead, working under Anvisa rules as a partner to the public system.
Why only in 2035: The working-age population (15-64) peaks around 2033 and shrinks after it, younger cohorts entering adulthood are smaller, and 60+ grows by over a million a year; around 2035 the ratio of eligible donors to transfusion users falls below what voluntary campaigns alone can cover.

### id=r2-036
Problem (2035): In 2035 Brazilian municipalities have public school buildings half-empty because there are fewer children, but legal rules on education spending and political resistance stop them from closing or reusing them; money goes to maintaining empty classrooms while the number of 60+ needing day centres and clinics grows.
Who pays: Municipal governments, which pay from savings on maintenance and from the rent they earn on space they no longer need; health and social-assistance departments pay rent for the space they occupy.
Solution: A company that models each city's school network (projected enrolments by neighbourhood, bus routes, building condition), designs the consolidation into fewer, better schools, and takes freed buildings under long-term concessions to retrofit them into mixed-use hubs: elderly day centres, primary-care units, community rooms, keeping one wing for the school where needed.
Why only in 2035: Under-15 numbers fall below 60+ around 2029 and the cohort entering school keeps shrinking; by 2035 school under-occupancy is structural in most cities, not a temporary dip, while demand for elderly services grows by over a million people a year.

### id=r2-018
Problem (2035): In 2035 workers who move from AI-exposed office jobs to lower-paid occupations carry several payroll loans sized on the old salary; at the new employer, 35% of a smaller wage cannot service them, so the loans fall out of payroll deduction and default.
Who pays: Payroll-loan lenders pay a fee per restructured contract, because recovering a loan that stays in payroll deduction at the new employer is far cheaper than collecting an orphaned unsecured debt.
Solution: Listens (with worker consent) to eSocial termination and new-hire events, computes the new 35% margin, and runs an instant auction in which current and new lenders bid to consolidate the worker's up-to-nine contracts into one or two loans that fit the new margin, with longer tenor and the haircut shared across creditors by preset rules.
Why only in 2035: Credito do Trabalhador is huge (R$117 bn in year one, 74% of borrowers with 2+ loans) and enforced via eSocial/Dataprev with a 35% cap and nine-contract limit; IMF microdata point to wage cuts when workers leave AI-exposed occupations through 2035, so job transitions with a falling salary become a mass, recurring credit event.

### id=r2-042
Problem (2035): Em 2035, profissionais experientes que desejam reduzir o ritmo de trabalho têm poucas formas de vender conhecimento prático sem assumir jornadas integrais ou depender de aposentadoria suficiente.
Who pays: Indústrias, redes de manutenção e seguradoras pagam por redução de falhas e acesso a experiência técnica sob demanda.
Solution: A empresa contrata especialistas em meio período e organiza equipes que fazem diagnóstico, revisão de processos e mentoria no local, com responsabilidade técnica e pagamento por serviço concluído.
Why only in 2035: A população em idade ativa atinge o pico por volta de 2033 e depois cai, enquanto as regras de transição previdenciária chegam aos patamares finais previstos.

### id=r2-045
Problem (2035): Em 2035, aposentados com patrimônio concentrado na casa própria podem ter renda mensal insuficiente para despesas correntes, mas receiam vender ou perder o imóvel.
Who pays: Bancos, fundos de crédito e investidores imobiliários pagam por originação e gestão de contratos de longo prazo com garantias imobiliárias.
Solution: A empresa oferece contratos transparentes que adiantam parcelas da renda do imóvel, registram a obrigação, mantêm o morador na casa e liquidam o saldo na venda ou sucessão do bem.
Why only in 2035: O crescimento do grupo 60+ e a pressão projetada sobre a Previdência ampliam a necessidade de complementar renda; dados imobiliários e registros digitais reduzem custos de avaliação e formalização.

### id=r2-012
Problem (2035): Em 2035, agentes de compra devolvem produtos em escala, mas embalagens, peças e itens recondicionáveis acabam em fluxos errados porque cada vendedor define regras e destinos próprios. O custo de decidir o destino de cada devolução supera o valor recuperável.
Who pays: Varejistas, fabricantes e operadores logísticos pagam por item recuperado e por menor custo de descarte e logística reversa.
Solution: Uma rede recebe dados da devolução, estima estado e valor residual, escolhe entre revenda, reparo, desmontagem ou reciclagem e encaminha o item ao operador mais próximo. Agentes de devolução recebem uma opção de retorno compatível antes de concluir a solicitação.
Why only in 2035: Agentes automatizam compras e devoluções, elevando o volume de decisões repetitivas; modelos baratos tornam viável classificar casos com dados de pedido e inspeção, conectando-os a uma rede de recuperação já operacional.

### id=r2-066
Problem (2035): In 2035, with about 367 GW installed, most growth from wind and solar and about 78 GW of solar behind the meter, Brazil's grid has much less spinning mass on sunny afternoons. Frequency and short-circuit strength in the Northeast and at load centres become a binding limit, and ONS has to curtail renewables or dispatch thermal plants just to keep the grid stable.
Who pays: ONS/ANEEL through ancillary-service contracts or auctions for inertia and short-circuit power, and transmission owners who need system strength near converter stations; paid as availability fees.
Solution: It buys retiring or idle thermal plants (and old hydro units) and converts their generators into synchronous condensers with clutches and flywheels. Where no machine exists, it adds grid-forming battery blocks. It sells inertia, short-circuit power and voltage support from sites that are already grid-connected, without burning fuel.
Why only in 2035: The PDE 2035 expansion is led by wind, solar and distributed generation, and most solar sits behind the meter where ONS neither sees nor controls it. The gap in system strength only becomes structural near 2035, as inverter-based capacity keeps growing while thermal plants come off line.

### id=r2-006
Problem (2035): A household agent in 2035 takes orders from everyone at home, including children. Retailers, apps and game platforms receive purchases and data requests that a minor actually triggered through a parent's agent, and are liable under the ECA Digital without being able to tell.
Who pays: Retailers, marketplaces, games and streaming platforms pay per verified transaction, because ANPD enforces the ECA Digital and fines fall on the seller; agent platforms pay to ship a compliant family mode.
Solution: A guardianship layer between household agents and sellers: the family agent tags each action with who in the household originated it (without disclosing identity), applies the guardian's rules (spending caps, blocked categories, data sharing off for minors) and sends sellers a signed signal of the originator's age band and the guardian's consent. Sellers get a simple yes/no with an audit trail for ANPD.
Why only in 2035: The ECA Digital (in force since 2026-03) and an ANPD acting as a regulatory agency create the duty; it becomes a real problem only once shared household agents that act on spoken requests are common, which needs cheap inference; the AI legal framework adds documentation duties on automated systems.

### id=r2-048
Problem (2035): In 2035 Brazilian private pension providers (PGBL/VGBL annuities) and closed pension funds price annuities on mortality tables built before mass GLP-1 use; a large obese middle-class cohort living longer than priced is an unhedged longevity loss nobody measures.
Who pays: Pension funds, insurers selling annuities and reinsurers pay for the index and for longevity swaps settled on it, because regulators and actuaries need a defensible mortality-improvement assumption and a way to transfer the risk.
Solution: Builds a cohort-level mortality-improvement index from anonymised pharmacy dispensing of GLP-1 pens (persistence, not just starts), public mortality data and plan claims, by age, sex, region and income; licenses it as an actuarial table supplement and structures index-linked longevity swaps between annuity writers (who lose when people live longer) and life insurers (who gain).
Why only in 2035: Generic semaglutide from 2026 and falling pen prices through 2030-2035 create, for the first time, mass, cheap, sustained use in the paying middle class; a decade of dispensing data exists by 2035 to measure the effect, while the tirzepatide wave after 2036 makes the trend steeper and hedging urgent.

### id=r2-011
Problem (2035): Em 2035, um agente de compras pode contratar frete, energia computacional, embalagem e atendimento em nome de várias unidades de negócio. As faturas chegam agregadas, e cada área contesta sua parcela; a contabilidade não consegue reconstruir qual decisão consumiu cada recurso.
Who pays: Grupos empresariais e provedores de serviços gerenciados pagam por volume de transações e fechamento contábil automatizado.
Solution: Software de rateio recebe ordens, eventos de execução e faturas, reconstrói o consumo por unidade, compara com políticas internas e gera lançamentos prontos para aprovação. Divergências vão ao agente responsável com evidências específicas.
Why only in 2035: Agentes passam a operar processos de ponta a ponta e a comprar recursos continuamente; inferência barata permite atribuir e reconciliar eventos granulares sem auditoria manual em cada item.

### id=r2-033
Problem (2035): In 2035 Brazil has far more dogs and cats than children, and many belong to people living alone; when the owner dies or enters long-term care, the animal has no legal heir, so it ends up abandoned, in overcrowded municipal shelters, or caught in inventory disputes.
Who pays: Pet owners, through a small premium added to a life, funeral or pet health plan (sold by insurers and funeral-plan operators who want a product that keeps clients loyal); municipalities pay per animal taken out of public shelters.
Solution: A 'pet succession' contract: the owner names the animal in a notarised clause, money for its care is set aside through a life-insurance rider, and the company guarantees that within 48 hours of a death or hospital admission it takes the animal into a vetted foster network, covers its vet care, and then finds it a permanent home under a funded lifetime-care agreement monitored by the company.
Why only in 2035: Pets (~90-100 million) already outnumber children up to 14 (~40 million), the gap widens as births fall, and more elderly people live alone; by 2035 owner deaths with no human heir in the home become a steady, predictable flow that can be priced actuarially, not just a rare charity case.

### id=r2-067
Problem (2035): In 2035, roughly 78 GW of rooftop/distributed solar (about double today) pushes power backwards through LV/MV distribution transformers and feeders built for one-way flow. That causes overvoltage, transformer overheating at midday, tripped inverters and refused new connections, and distributors carry the cost in the regulated asset base.
Who pays: Distribution utilities, who must connect MMGD, are penalised for voltage-quality violations, and earn a regulated return on grid assets; paid via lease or asset sale with a performance guarantee.
Solution: A hardware and field-services company that retrofits the worst feeders with on-load tap-changing distribution transformers, LV voltage regulators and, where needed, solid-state transformers. It picks which transformers to swap first from smart-meter voltage data and runs a refurbishment line for the removed units. It is sold as 'hosting capacity as a service' (kW of extra MMGD per feeder).
Why only in 2035: PDE 2035 puts about 78 GW of solar behind the meter versus about 29 GW utility-scale, so the main grid problem moves into distribution (curtailment, cross-subsidies, local congestion). At about 40 GW the feeders could cope; at double that, saturation becomes widespread.

### id=r2-015
Problem (2035): Em 2035, cada pessoa pode delegar tarefas a vários agentes, mas recebe um fluxo de propostas, autorizações e exceções maior do que consegue revisar. O gargalo deixa de ser executar tarefas e passa a ser escolher quais decisões merecem atenção humana.
Who pays: Empregadores, bancos e plataformas pagam por licenças para reduzir interrupções, abandono de tarefas e aprovações atrasadas.
Solution: Um serviço classifica decisões dos agentes pelo impacto, reversibilidade e prazo, agrupa escolhas semelhantes e solicita aprovação em lotes. Aprende preferências a partir de respostas e encaminha casos fora dos limites definidos para a pessoa responsável.
Why only in 2035: A integração de IA ao trabalho cognitivo e a queda do custo de inferência multiplicam agentes e decisões delegadas; a exposição elevada do emprego brasileiro a IA torna a atenção humana um recurso escasso dentro de fluxos automatizados.

### id=r2-070
Problem (2035): From 2031-08-18 EU batteries must contain minimum recycled cobalt, lithium and nickel, and from 2027 each industrial or EV battery above 2 kWh needs a digital passport. In 2035 cell and pack makers face a shortage of certified recycled battery-grade salts outside China, while Brazil's growing fleet of EV and grid batteries has no domestic refinery to turn black mass into new material.
Who pays: Cell and pack makers selling into the EU and Brazilian battery integrators, who pay a premium per tonne of passport-ready recycled lithium, nickel and cobalt salts to meet recycled-content minimums; storage owners pay a gate fee or receive a rebate for retired modules.
Solution: A hydrometallurgical refinery in Brazil (near Minas Gerais lithium and existing nickel operations) that collects retired EV packs, storage modules and production scrap, shreds them to black mass and refines battery-grade lithium carbonate/hydroxide, nickel and cobalt sulphate. Each lot is tied to the battery passport data, so buyers can count it towards EU recycled-content targets.
Why only in 2035: The EU passport (2027) and recycled-content minimums (2031) create a paid demand for traceable recycled metal. Grid storage scaling to GW level in Brazil this decade, plus cheap stationary packs, creates the feedstock of retired and scrap modules by the early-to-mid 2030s. (The exact percentages of 16% Co / 6% Li / 6% Ni are unverified.)

### id=r2-072
Problem (2035): In 2035, renewable power is regularly stranded at hours when the grid cannot use it, while industrial heat users still rely on fuel and face pressure to decarbonize.
Who pays: Steel, cement, mining and chemical plants pay for lower-cost process heat and more reliable delivery; generators pay for a use for otherwise curtailed power.
Solution: Build modular electric boilers, thermal stores and short industrial heat networks near constrained generation zones. Buy power when it is abundant, store heat, and supply factories against firm heat contracts.
Why only in 2035: PDE 2035 projects 367 GW of capacity, with solar reaching 107 GW and most of it distributed. ONS already sees daytime surplus and curtailment pressures; at that scale, converting power into stored heat can use energy that wires and batteries cannot absorb economically.

### id=r2-079
Problem (2035): In 2035, industrial sites and distributed generators experience costly trips and equipment stress from voltage swings and harmonics as more power electronics connect behind the meter and across local feeders.
Who pays: Factories, data centers, distribution utilities and solar fleet operators pay to reduce equipment damage, nuisance trips and lost production.
Solution: Install and maintain power-quality skids combining dynamic reactive compensation, harmonic filters and feeder-level measurement, with contracts priced against verified reductions in disturbances.
Why only in 2035: PDE 2035 projects roughly 78 GW of distributed solar, about double today’s level. The concentration of generation behind the meter increases the importance of local feeder conditions and power-quality management.

### id=r2-040
Problem (2035): Em 2035, muitos idosos vivem em casas grandes ou prédios sem elevador, enquanto unidades menores e acessíveis são escassas e familiares moram longe.
Who pays: Fundos imobiliários, incorporadoras e proprietários pagam por conversões que valorizam imóveis e liberam unidades para aluguel ou venda.
Solution: A empresa agrega prédios e casas subutilizados, financia conversões para moradias acessíveis e compactas e organiza a mudança dos moradores em troca de unidades menores ou renda vitalícia contratada.
Why only in 2035: O envelhecimento e o aumento de domicílios unipessoais tornam mais comum a incompatibilidade entre o tamanho da moradia e quem vive nela.

### id=r2-005
Problem (2035): In 2035 firms negotiate pay, rates and terms through strong, well-tuned agents, while the office workers pushed into lower-paid, lower-exposure jobs negotiate alone, or through cheap consumer agents with no market data. The asymmetry quietly lowers what they accept.
Who pays: Unions, professional associations and freelancer cooperatives pay a licence per member, because a shared negotiating agent is a concrete benefit that recruits and keeps members; some employers pay too, to cut churn from badly negotiated offers.
Solution: A collective negotiating agent operated on behalf of an association: it pools members' anonymised offers, rates and outcomes into a private market benchmark, negotiates individual offers and freelance contracts with the counterparty's agent using that benchmark, and flags clauses below the group's floor. Members keep the final yes or no.
Why only in 2035: By 2035 most exposed occupations have AI integrated into tasks and employers negotiate through agents; IMF microdata point to lower hourly wages for those migrating out of exposed occupations and rising inequality within office work; mass job churn (~22% of jobs) means millions renegotiate at once.

### id=r2-058
Problem (2035): Em 2035, seguradoras de vida e incapacidade têm dificuldade para precificar carteiras com uso disseminado de GLP-1: tabelas baseadas apenas em peso ficam defasadas, mas dados clínicos fragmentados dificultam estimar risco e desenhar coberturas.
Who pays: Seguradoras e resseguradoras que precisam precificar produtos e provisionar sinistros com menos erro.
Solution: A empresa fornece modelos atuariais e contratos de acompanhamento voluntário que usam dados agregados de sinistros, adesão e resultados funcionais autorizados pelo segurado para recalibrar preços e reservas, sem decisões automáticas individuais de cobertura.
Why only in 2035: A semaglutida perde exclusividade no Brasil em 2026 e ganha concorrentes até 2035, levando o uso para além dos grupos atendidos por programas premium e ampliando a experiência de sinistros disponível.

### id=r2-035
Problem (2035): In 2035 many three-bedroom family homes near schools and transit are occupied by a single 70+ widow or widower who cannot afford upkeep or adapt the home, while the smaller young families still forming cannot find family-sized housing in good locations; Brazil has almost no market for converting home equity in old age.
Who pays: Real estate funds (FIIs) and pension funds, which earn a rent-plus-appreciation return on the family homes; elderly owners pay nothing upfront and receive cash plus lifetime housing.
Solution: The company buys the elder's large home at a discount, but pays in a mix of cash and a contractual lifetime usufruct (right of use) of an accessible, maintained small unit in a purpose-built building in the same neighbourhood; it then renovates the family home and rents it long-term to young families, with the fund holding both assets.
Why only in 2035: Elderly people living alone are the fastest-growing household type and 60+ outnumber under-15 from about 2029, so by 2035 the mismatch between who owns large homes and who needs them peaks; the shrinking pension income relative to costs (rising INSS deficit, final transition rules from 2033) pushes owners to unlock equity.

### id=r2-068
Problem (2035): In 2035 Brazil has several GW of auctioned grid batteries (PDE 2035: more than 6 GW, from near zero) under long contracts that promise fixed MW/MWh availability for years, while LFP cells lose capacity every year. Owners who did not plan cell additions face availability penalties, and lenders cannot price degradation risk.
Who pays: Storage auction winners and their lenders (BNDES, banks, infrastructure funds), who pay a fixed annual fee to transfer the obligation of contracted capacity; the regulator benefits indirectly from fewer plant defaults.
Solution: An 'augmentation contractor' that takes on, by contract, the delivered-capacity obligation of storage plants. It tests cells in the field and models degradation, adds new racks in planned tranches bought when prices are lowest, rebalances strings, and sends retired modules to second-life or recycling. Its fleet-wide purchasing and data make degradation an insurable, bankable risk.
Why only in 2035: Storage becomes a new auctioned asset class this decade (PDE 2035), and stationary packs became the cheapest battery segment in 2025 ($70/kWh, below EV packs). Topping up capacity with new packs is cheaper than paying penalties, but only once a fleet of contracted plants exists and is ageing, which is around 2035.

### id=r2-032
Problem (2035): In 2035 a growing number of Brazilians aged 70+ live alone with no children nearby, and when they lose capacity (a stroke, early dementia) nobody is legally able to sign hospital consent, move their money or sell their home; families and hospitals fall back on slow court curatela, which can leave people stuck for months.
Who pays: The person, while still lucid, through a monthly retainer or a single prepaid fee taken from savings or a pension-linked plan; hospitals and banks also pay per case to resolve patients and clients who are stuck in a legal limbo.
Solution: A licensed professional fiduciary that signs advance directives, 'tomada de decisao apoiada' agreements and durable powers of attorney with clients while they are healthy, keeps a verified registry that hospitals and banks can query, and supplies a vetted, audited agent who takes legal and financial decisions on the client's behalf when a capacity trigger fires, with dual-signature controls and yearly reports to a court or notary to prevent abuse.
Why only in 2035: Solo households rose from 12.2% (2010) to 18.9% (2022) and keep climbing toward 2035, with elderly people living alone as the fastest-growing group, while 60+ outnumber under-15 from about 2029; the pool of 'default' family decision-makers shrinks just as the number of people who need one grows by more than a million a year.

### id=r2-076
Problem (2035): By 2035, growing fleets of electric vehicles and industrial batteries create a costly sorting problem: cells removed from first use vary widely in remaining capacity and safety, and recycling destroys value that could serve stationary applications.
Who pays: Fleet operators pay to dispose of or recover value from packs; storage developers pay for validated lower-cost modules; recyclers pay for accurate feedstock grading.
Solution: Build automated pack disassembly, cell testing and module rebuilding plants that assign each component to second-life storage, materials recovery or safe disposal, with performance warranties tied to measured degradation.
Why only in 2035: Battery prices fell sharply by 2025, while Brazil’s grid-battery buildout is expected to exceed 6 GW by 2035. The resulting storage demand and accumulated battery volumes make industrial-scale grading and reuse commercially viable.
