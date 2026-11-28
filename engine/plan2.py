"""Round 2: generation by veins, each vein run by both a Claude worker and GPT (Codex). Writes runs/round2-jobs.jsonl."""
from engine.common import ROOT, read_jsonl, write_jsonl

AVOID = """- Obvious themes (every model proposes them): extreme heat/cooling; elder-care sensors and companions; deepfake detection or content provenance; skill credentials, CVs, reskilling; water leaks, aquifers, water rights; Amazon telehealth/drones/river logistics; rooftop solar + batteries + virtual power plants; carbon/supply-chain verification; AI tutors and language apps; parametric flood insurance; liability/insurance for AI agents; personal data licensing; digital estates of AI agents of the dead.
- Rejected after fact-check: betting flows polluting CadÚnico/Receita income checks; "uncapped consignado via Pix Automático"; factoring of a CBS credit stock; an orphan-inverter wave by 2035.
- Rejected by the human reviewer: legacy-crypto discovery for post-quantum migration; churches underwriting e-moto credit; catering portions after GLP-1; audit clawbacks of contracted daycare centres."""

VEINS = {
    "agents": ("The economy of AI agents in 2035 (agents that buy, sell, negotiate, schedule and operate on behalf of people and firms). "
               "Look for second-order problems away from the usual angles (liability, provenance, identity, data licensing, estates).",
               ["tecno-03", "tecno-04", "traba-02", "traba-03", "traba-13", "regul-10", "regul-09", "finan-05", "dilig-02"]),
    "credit": ("Household credit, payroll, income and payments in Brazil (payroll loans, Pix Automático, Open Finance, debt service, informal work).",
               ["dilig-00", "dilig-01", "dilig-02", "dilig-03", "dilig-04", "finan-05", "finan-06", "traba-04", "traba-13", "regul-07"]),
    "tax": ("The tax-reform transition 2027-2033 and the regime that exists after it (IBS/CBS, split payment, credit refunds, ICMS balances, Imposto Seletivo).",
            ["regul-00", "regul-01", "regul-02", "regul-03", "dilig-05", "dilig-06", "demog-09", "demog-10"]),
    "demography": ("Brazil's demographic turn: more 60+ than under-15 around 2029, working-age peak around 2033, smaller youth cohorts, more people living alone, more pets than children, pension rules at their final point.",
                   ["demog-00", "demog-01", "traba-01", "traba-05", "traba-06", "traba-12", "regul-07", "finan-07"]),
    "glp1": ("Mass, cheap GLP-1 use (generic semaglutide from 2026, tirzepatide patents later) and what breaks around it outside the clinic: insurance, food, fitness, retail, labour, finance.",
             ["demog-03", "demog-04", "demog-09", "demog-10", "traba-10"]),
    "hard": ("Heavy, physical or infrastructure businesses that 2035 makes necessary: energy and storage, industry, logistics, robotics, security of long-lived systems. Capital-intensive is fine.",
             ["finan-01", "finan-02", "finan-03", "finan-11", "tecno-00", "tecno-06", "tecno-08", "tecno-10", "tecno-12", "dilig-07"]),
}


def main():
    world = {w["id"]: w for w in read_jsonl("data/world/*.jsonl")}
    tmpl = (ROOT / "prompts/gen_vein.md").read_text(encoding="utf-8")
    jobs = []
    for vein, (desc, ids) in VEINS.items():
        facts = "\n".join(f"- [{world[i]['when']}] {world[i]['premise']} (source: {world[i]['source']})" for i in ids)
        prompt = tmpl.replace("{{VEIN}}", desc).replace("{{FACTS}}", facts).replace("{{AVOID}}", AVOID)
        for model in ("claude", "gpt"):
            jobs.append({"job_id": f"round2-{vein}-{model}", "vein": vein, "model": model, "prompt": prompt})
    write_jsonl("runs/round2-jobs.jsonl", jobs)
    print(f"{len(jobs)} jobs -> runs/round2-jobs.jsonl")


if __name__ == "__main__":
    main()
