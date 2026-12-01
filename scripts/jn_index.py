"""PayLaw time index from CNJ Justiça em Números open data (state courts, Juizados Especiais, civil).

Source: https://www.cnj.jus.br/wp-content/uploads/2026/09/17-set-2026.zip (file JN_23-Jun-2026.csv, base of 23 Jun 2026).
Implied time = pending stock / cases closed per year (Little's law), in months, for two phases:
  knowledge (cpcncrimje / tbaixcncrimje) and enforcement (cpexje / tbaixexje).
It is a stock-flow estimate, not a median of individual cases.
Usage: python scripts/jn_index.py /path/to/JN_23-Jun-2026.csv > data/jn/index.json
"""
import csv, json, sys

FIELDS = {"new": "cncncrimje", "pend_k": "cpcncrimje", "closed_k": "tbaixcncrimje",
          "pend_e": "cpexje", "closed_e": "tbaixexje", "sentences": "sentcncrimje"}


def num(x, k):
    try:
        return float(x[k])
    except (KeyError, ValueError, TypeError):
        return None


def main(path):
    out = {}
    for x in csv.DictReader(open(path, encoding="latin-1"), delimiter=";"):
        if x["justica"] != "Estadual" or x["sigla"] == "TJ":
            continue
        v = {k: num(x, f) for k, f in FIELDS.items()}
        if not (v["pend_k"] and v["closed_k"]):
            continue
        row = {"year": int(x["ano"]), "new": v["new"],
               "months_knowledge": round(v["pend_k"] / v["closed_k"] * 12, 1),
               "months_enforcement": round(v["pend_e"] / v["closed_e"] * 12, 1) if v["pend_e"] and v["closed_e"] else None}
        out.setdefault(x["sigla"], []).append(row)
    for k in out:
        out[k].sort(key=lambda r: r["year"])
    json.dump({"source": "CNJ Justiça em Números, base 23-Jun-2026", "method": __doc__.strip().splitlines()[3],
               "courts": out}, sys.stdout, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1])
