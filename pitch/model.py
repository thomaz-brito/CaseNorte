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
MEASURED_FILE = os.path.join(ROOT, 'data', 'djen_aggregates', 'measured.json')   # written by the Diario analysis (aggregates only)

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
    'analysis_cost': {2015: 1200, 2020: 900, 2025: 500, 2030: 40, 2035: 1.5},  # R$ all-in per case: access the file, price it, buy it, follow it to payment
    'margin_5k_case': 300,
    'personal_loan_rate': 1.27,   # unsecured personal loan, fraction per year (BCB, Jun 2026)
    'story_months': 14,           # months from ruling to cash in the slide-2 story (replaced by the measured median)   # R$ expected margin on a R$ 5k claim after funding cost (from the unit economics below)
}

# ---------------- unit economics of a typical case (the site's example) ----------------
# Hurdle rate 45%/yr, benchmarked (2026-12-02): judicial-credit and precatorio funds target ~20-30%/yr (Suno, Hurst);
# unsecured personal loans to individuals cost ~127%/yr (BCB, Jun 2026). PayLaw sits between: binary case risk is priced
# in p, but small tickets, B2C operations, timing uncertainty and model risk justify well above a judicial-credit fund.
CASE = {'award': 7900, 'p': 0.894, 'months': 13, 'hurdle': 0.45}   # the site's 'voo cancelado' example
CASE['ev'] = round(CASE['award'] * CASE['p'])
CASE['offer'] = round(CASE['ev'] / (1 + CASE['hurdle']) ** (CASE['months'] / 12), -1)
CASE['gain'] = CASE['ev'] - CASE['offer']

# ---------------- 2035 story: pilot and plan ----------------
PILOT = {'cases': 1240, 'paid_mi': 6.8, 'minutes_to_pix': 7, 'loss_predicted': 9.6, 'loss_realized': 8.9, 'nps': 81,
         'lawyers': 64, 'repeat_lawyers': 0.71}
CAL = [(0.55, 0.52), (0.65, 0.66), (0.75, 0.73), (0.85, 0.87), (0.95, 0.94)]  # predicted vs realized win rate, pilot buckets

ASK = {'mi': 15, 'use': [('Subordinated quota of the first FIDC', 40), ('Technology and data', 30),
                         ('Origination with lawyers', 18), ('Legal, regulatory and team', 12)],
       'fidc_mi': 30, 'subordination': 0.20,
       'milestone': '6,000 cases in the first FIDC with realised loss within 1 p.p. of forecast: the case for a Series A and a BRL 120M FIDC'}

YEARS = list(range(2035, 2041))
CASES = [2.4, 6, 20, 45, 80, 130]     # thousands of cases bought per year (2035 = pilot annualised); 2036 fits the first FIDC
AVG_PRICE = 4.7                       # R$ thousand paid per case (offer at the 45% hurdle)
SPREAD = CASE['hurdle']               # expected annual return on capital deployed, before funding
FUNDING = [0.0, 0.16, 0.15, 0.14, 0.135, 0.13]   # cost of capital on the book (equity in 2035, FIDC after)
MODEL_ERROR = 0.02                    # realized loss above predicted, share of deployed
OPEX = [9, 16, 30, 48, 66, 85]        # R$ million per year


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
        won = series[-1][1] * 1e6 * MEASURED.get('win_share_of_rulings', MEASURED['win_rate'])   # cases that end in a win
        out['tam_bi'] = round(won * MEASURED['avg_award'] / 1e9, 1)
        out['sam_bi'] = round(out['tam_bi'] * MEASURED['big_defendant_share'], 1)
    out['som_mi'] = round(sum(r['deployed_mi'] for r in projections()[1:4]) / 3)   # avg yearly purchase, first 3 years after the round
    return out


def _older():
    """Second Diário collection (rulings Jan 2024-Jun 2025 followed to Dec 2026): Kaplan-Meier time to payment."""
    path = os.path.join(ROOT, 'data', 'djen_aggregates', 'older.json')
    if not os.path.exists(path):
        return None
    o = json.load(open(path))
    pick = lambda x: {k: x[k] for k in ('cases', 'paid', 'median_months', 'p25_months', 'paid_by_month')} if x else None
    return {'followed': o['followed_cases'], 'appeal_share': o['appeal_share'], 'large': pick(o['large_defendants']),
            'bank': pick(o['by_sector'].get('bank')), 'airline': pick(o['by_sector'].get('airline'))}


def sample():
    """Compact tables from the Diário sample for the data-room slide (aggregates only)."""
    path = os.path.join(ROOT, 'data', 'djen_aggregates', 'summary.json')
    if not os.path.exists(path):
        return None
    s = json.load(open(path))
    return {'cases': s['cases'], 'rows': s['collected_rows'], 'merit_large': s['merit_rulings_vs_large_defendants'],
            'sectors': [{k: x[k] for k in ('sector', 'cases', 'win_rate', 'median_award')} for x in s['by_sector']],
            'brands': [{k: x[k] for k in ('brand', 'sector', 'cases', 'win_rate', 'median_award')} for x in s['by_brand'][:10]],
            'dispersion': s['unit_dispersion'], 'paid_by_month': s['time']['paid_by_month'], 'followed': s['time']['followed_cases'],
            'older': _older()}


def main():
    data = {'measured': MEASURED, 'premises': PREMISES, 'case': CASE, 'pilot': PILOT, 'calibration': CAL, 'ask': ASK,
            'projections': projections(), 'market': market(), 'sample': sample()}
    path = os.path.join(ROOT, 'paylaw', 'public', 'deck', 'deck-data.js')
    with open(path, 'w') as f:
        f.write('// generated by pitch/model.py; do not edit by hand\nwindow.DECK = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
    print('wrote', path)
    for r in data['projections']:
        print(r)
    print(data['market']['tam_bi'], data['market']['sam_bi'], data['market']['som_mi'], CASE)


if __name__ == '__main__':
    main()
