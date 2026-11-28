# Landscape: destino (IBS destination-audit for municipalities)

## 1. Who does it or something close
- **No one found doing IBS attribution audit.** Searches for firms auditing IBS distribution returned nothing (unverified absence).
- **Closest analogue, ICMS/VAF:** states run the VAF/IPM process and municipalities may contest within a window (Tocantins: 30 days, with documents proving divergence: https://www.legisweb.com.br/noticia/?id=31322). MG's SEI explicitly lets a hired consultancy or law firm represent the city (https://www.fazenda.mg.gov.br/governo/assuntos_municipais/vaf/). A consultancy deck claims >10x ROI on VAF recovery programs (unverified marketing: https://www.tcepi.tc.br/wp-content/uploads/2026/06/BRUNO-Gestao-Tributaria-Tecnologia.pdf; PDF unreadable to me, claim came via search snippet). I found no named success-fee VAF firm or documented case.
- **Success fees are legally fragile:** TCE-MT accepts êxito contracts only in specific cases (recovery of credit), under legality/economicity, paid after money enters (https://www.tce.mt.gov.br/index.php/conteudo/download/resolucao-de-consulta-no-92025-pp-processo-no-196623-52025/143080).
- **Public bodies doing modeling:** Porto Alegre's Receita Municipal published a 944-page study of participation coefficients using Siconfi data (2026-10-31), offered to TCE-RS for reuse (https://www.prefeitura.poa.br/smf/noticias/receita-municipal-entrega-ao-tce-estudo-tecnico-sobre-coeficientes-de-participacao-no). CNM technical notes advise cities on preparing (https://www.contabeis.com.br/artigos/70634/...).

## 2. Who is planning
- CGIBS must publish every entity's coefficient, values and sources by 2027-08-31 (LC 227/2026 art. 116 §1), and monthly reports of IBS collected/retained/transferred per entity (art. 43): https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-normaatualizada-pl.html
- NFS-e nacional is governed by CGNFS-e: 5 RFB, 5 CNM, 5 FNP/Abrasf; municipal issuers must feed the national data environment (https://www.gov.br/receitafederal/pt-br/.../nfs-e_live_rj_es.pdf). Mandatory for capitals 2026-01-01, others 2027-01-01 (state guide, secondary: https://sesat1.sefaz.pb.gov.br/fpat/arquivos/Orientações sobre a Reforma Tributária.pdf).
- CGIBS public messaging stresses municipalities' own 2019-2026 data (https://www.cgibs.gov.br/desafios-e-estrategias-da-reforma-tributaria-sao-tema-de-debate-em-sao-paulo). No municipal monitoring tool found.

## 3. Reviewer's question: is it already mapped?
**Partly, but only the legacy half.**
- Rules (EC 132 ADCT art. 131, https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm): the retained share is 80% in 2029-32, 90% in 2033, then falls by 1/45 per year to 2077. The retained part is split by each entity's average reference revenue (ISS + ICMS cota-parte, 2019-2026 per LC 227 art. 115). Only the remainder follows destination (art. 106: place of operation, LC 214 art. 11). Full destination from 2078.
- My arithmetic (reading "1/45" as 2pp/year; ambiguous): destination-driven share is ~10% in 2033, ~24% in 2040, ~44% in 2050. In 2029-32 it is 20% of a tiny IBS base. So errors in destination attribution move little money before ~2040; the 2019-2026 base coefficient dominates.
- That coefficient is a one-shot event: 30-day contestation after 2027-08-31, CGIBS answers within 90 days, "não cabendo nova contestação ou recurso administrativo" (art. 116 §§7-8). This fits a consultancy but ends before 2028, and it audits ISS/ICMS history, not "destination".
- Art. 132 (5% pool for low revenue/reference-rate ratio) adds a second lever, also formula-driven.
- Government is thinking about it: coefficient publication, Siconfi-based method, CNM guidance, Porto Alegre study. Not solved: no one offers independent expected-IBS modeling or continuous attribution monitoring (unverified absence).

## 4. Gap
A destination-drift audit has a thin market until ~2038-40 and relies on a CGIBS data feed (monthly per-entity reports, art. 43) that may not expose sector or taxpayer detail (unverified). A real, near-term, narrower gap: 2027 coefficient reconstruction and challenge for the ~5,500 municipalities, mostly small and without tax staff. It is a service with a deadline, probably also a feature CNM/FNP or Porto Alegre-style open tools could commoditise (Porto Alegre is publishing its method).

## 5. Verdict
**Reshape.** As framed (destination drift, success fee), it is weak: the rule keeps most money tied to 2019-2026 revenue until the 2040s, and a single no-appeal contestation window sits in 2027. Reshape toward a 2027 coefficient-audit (reconstruct ISS/ICMS reference revenue, file the one challenge, perhaps flat fee because TCEs restrict success fees), then expand into destination monitoring as the share grows.
