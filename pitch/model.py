"""PayLaw basic viability model (deck data room). Writes paylaw/public/deck/deck-data.js for the deck.

Three kinds of inputs, kept apart so the data-room annex can say where every number comes from:
- MEASURED: public data up to 2026 (CNJ Justica em Numeros; Diario de Justica Eletronico Nacional sample).
  Values still None are filled by scripts/djen_analyse.py once the Diario sample is in; the deck shows a dash meanwhile.
- PROJECTED: measured values carried to 2035 with a stated premise.
- SCENARIO: PayLaw's own numbers in the 2035 story (pilot, plan), chosen to be consistent with the above.
Usage: python pitch/model.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEASURED_FILE = os.path.join(ROOT, 'data', 'djen', 'measured.json')   # written by the Diario analysis (aggregates only)

MEASURED = {
    'new_cases': {2018: 3.51, 2019: 3.81, 2020: 2.62, 2021: 2.79, 2022: 3.09, 2023: 3.52, 2024: 3.77, 2025: 3.98},  # millions
    'win_rate': None,            # share of Juizado sentences against large defendants that are (partly) upheld
    'avg_award': None,           # R$, average condemnation when the claim is upheld
    'big_defendant_share': None, # share of sentences whose defendant is a large repeat company
    'months_sentence_to_pay': None,  # median months from sentence to release of funds
    'months_filing_to_pay': None,    # median months from filing to release of funds
    'win_rate_spread_2025': None,    # interquartile range of win rate across court units, same defendant and claim type
}
if os.path.exists(MEASURED_FILE):
    MEASURED.update({k: v for k, v in json.load(open(MEASURED_FILE)).items() if v is not None})

PREMISES = {
    'growth': 0.02,          # new cases grow ~2%/yr, the 2018-2025 pace
    'spread_2035_ratio': 0.25,   # AI along the decision path cuts unit-to-unit dispersion to a quarter
    'analysis_cost': {2015: 1200, 2020: 900, 2025: 500, 2030: 40, 2035: 1.5},  # R$ to read, check and price one case
    'margin_5k_case': 300,   # R$ expected margin on a R$ 5k claim after funding cost (from the unit economics below)
}

# ---------------- unit economics of a typical case (the site's example) ----------------
CASE = {'award': 7900, 'p': 0.894, 'months': 13, 'hurdle': 0.24}   # the site's 'voo cancelado' example
CASE['ev'] = round(CASE['award'] * CASE['p'])
CASE['offer'] = round(CASE['ev'] / (1 + CASE['hurdle']) ** (CASE['months'] / 12), -1)
CASE['gain'] = CASE['ev'] - CASE['offer']

# ---------------- 2035 story: pilot and plan ----------------
PILOT = {'cases': 1240, 'paid_mi': 6.8, 'minutes_to_pix': 7, 'loss_predicted': 9.6, 'loss_realized': 8.9, 'nps': 81,
         'lawyers': 64, 'repeat_lawyers': 0.71}
CAL = [(0.55, 0.52), (0.65, 0.66), (0.75, 0.73), (0.85, 0.87), (0.95, 0.94)]  # predicted vs realized win rate, pilot buckets

ASK = {'mi': 15, 'use': [('Capital para as primeiras causas (primeira perda do FIDC)', 40), ('Tecnologia e dados', 30),
                         ('Originação com advogados', 18), ('Jurídico, regulatório e time', 12)],
       'milestone': '15 mil causas com perda real a ±1 p.p. da prevista, para abrir um FIDC de R$ 150 milhões'}

YEARS = list(range(2035, 2041))
CASES = [2.4, 15, 42, 85, 140, 210]   # thousands of cases bought per year (2035 = pilot annualised)
AVG_PRICE = 5.4                       # R$ thousand paid per case
SPREAD = 0.24                         # expected annual return on capital deployed, before funding
FUNDING = [0.0, 0.135, 0.13, 0.125, 0.12, 0.12]   # cost of capital on the book (equity in 2035, FIDC after)
MODEL_ERROR = 0.01                    # realized loss above predicted, share of deployed
OPEX = [9, 24, 38, 55, 72, 90]        # R$ million per year


def projections():
    rows = []
    for y, c, f, ox in zip(YEARS, CASES, FUNDING, OPEX):
        deployed = c * AVG_PRICE / 1000 * 1000          # R$ million
        book = deployed * CASE['months'] / 12
        gross = book * SPREAD
        net = gross - book * f - deployed * MODEL_ERROR
        rows.append({'year': y, 'cases_k': c, 'deployed_mi': round(deployed), 'revenue_mi': round(gross),
                     'net_interest_mi': round(net), 'opex_mi': ox, 'result_mi': round(net - ox)})
    return rows


def market():
    nc = MEASURED['new_cases']
    series = [(y, nc[y]) for y in sorted(nc)] + [(y, round(nc[2025] * (1 + PREMISES['growth']) ** (y - 2025), 2)) for y in range(2026, 2036)]
    out = {'series': series, 'tam_bi': None, 'sam_bi': None}
    if MEASURED['win_rate'] and MEASURED['avg_award'] and MEASURED['big_defendant_share']:
        won = series[-1][1] * 1e6 * MEASURED['win_rate']
        out['tam_bi'] = round(won * MEASURED['avg_award'] / 1e9, 1)
        out['sam_bi'] = round(out['tam_bi'] * MEASURED['big_defendant_share'], 1)
    out['som_mi'] = round(sum(r['deployed_mi'] for r in projections()[1:4]) / 3)   # avg yearly purchase, first 3 years after the round
    return out


def main():
    data = {'measured': MEASURED, 'premises': PREMISES, 'case': CASE, 'pilot': PILOT, 'calibration': CAL, 'ask': ASK,
            'projections': projections(), 'market': market()}
    path = os.path.join(ROOT, 'paylaw', 'public', 'deck', 'deck-data.js')
    with open(path, 'w') as f:
        f.write('// generated by pitch/model.py; do not edit by hand\nwindow.DECK = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
    print('wrote', path)
    for r in data['projections']:
        print(r)
    print(data['market']['tam_bi'], data['market']['sam_bi'], data['market']['som_mi'], CASE)


if __name__ == '__main__':
    main()
