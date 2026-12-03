"""Measure how long a won small-claims case takes to pay, from the second DJEN collection (older rulings).

Why a second collection: the first sample (rulings Dec 2025-Nov 2026) was too recent; only ~22% of won cases showed a
payment inside the window, so the median time to payment had to be extrapolated. Here the rulings are from Jan 2024 to
Jun 2025 and each case's full gazette history was pulled in Dec 2026, so most cases have 18-35 months of follow-up.

Input  (not committed: raw publications name private individuals): data/djen_old/
       won_rulings.jsonl   one line per won ruling found (date, court, unitId, process, parties, text)
       timelines_old.jsonl full history of a random sample of them (process, rulingDate, court, events[])
       availability.csv    probe: does the DJEN have data for a court on a given day?
Output (committed, aggregates only): data/djen_aggregates/older.json, and months_sentence_to_pay in measured.json.

Method:
- Payment = first publication after the ruling whose text shows money reaching the claimant or the court on the
  claimant's behalf: alvará / levantamento de valores / art. 924 / satisfação da obrigação / extinção pelo pagamento /
  comprovante de pagamento / depósito judicial. Two curves: "money released" (alvará, levantamento, art. 924,
  satisfação, extinção pelo pagamento) and "any payment signal" (adds deposit and proof of payment).
  Note: the first script's pattern also matched "INADIMPLENTES" (as in "cadastro de inadimplentes"), which made some
  payments look earlier than they were; here "adimplemento" only counts when it is not part of "inadimplemento".
- Kaplan-Meier, censored at the last day of the collection. The median is read off the curve when it crosses 50%.
- Appeals: a "recurso inominado" / "turma recursal" mention after the ruling. Final judgment: "trânsito em julgado".
- Sector: the defendant matched against the same list of large repeat companies used in djen_analyse.py.
Usage: python -I scripts/djen_analyse_older.py
"""
import collections, csv, datetime as dt, json, os, re, statistics, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'data', 'djen_old')
OUT_DIR = os.path.join(ROOT, 'data', 'djen_aggregates')
END = dt.date(2026, 12, 2)

# reuse the defendant matcher of the first analysis without running it (its top level reads the first sample)
_src = open(os.path.join(ROOT, 'scripts', 'djen_analyse.py'), encoding='utf-8').read()
_ns = {'__name__': 'djen_defs', '__file__': os.path.join(ROOT, 'scripts', 'djen_analyse.py')}
exec(_src[:_src.index('# ---------------- award')], _ns)
norm, defendant = _ns['norm'], _ns['defendant']

RELEASED = re.compile(r'ALVARA(?!DO)|LEVANTAMENTO D[AEO]S? (?:VALOR|QUANTIA|DEPOSITO|IMPORTANCIA)|LEVANTAMENTO DO VALOR|ART\.?\s*924|SATISFACAO DA OBRIGACAO'
                      r'|EXTIN\w+ .{0,80}PAGAMENTO|(?<!IN)ADIMPLEMENTO DA OBRIGACAO|TRANSFERENCIA DO VALOR|EXPEDICAO DE ALVARA')
ANY_PAY = re.compile(RELEASED.pattern + r'|DEPOSITO JUDICIAL|COMPROVANTE DE PAGAMENTO|GUIA DE DEPOSITO|CUMPRIMENTO VOLUNTARIO|(?<!IN)ADIMPLEMENTO')
APPEAL = re.compile(r'RECURSO INOMINADO|TURMA RECURSAL')
FINAL = re.compile(r'TRANSITO EM JULGADO|TRANSITOU EM JULGADO')
d = lambda s: dt.date.fromisoformat(s[:10])
M = 30.44


def km(data):
    data = sorted(data)
    n, S, curve, i = len(data), 1.0, [(0.0, 1.0)], 0
    while i < len(data):
        t = data[i][0]
        same = [x for x in data[i:] if x[0] == t]
        dd = sum(x[1] for x in same)
        if dd:
            S *= 1 - dd / n
            curve.append((t, S))
        n -= len(same)
        i += len(same)
    return curve


def summarise(durs):
    if len(durs) < 20:
        return None
    c = km(durs)
    med = next((t for t, s in c if s <= 0.5), None)
    q = lambda p: next((round(t, 1) for t, s in c if s <= 1 - p), None)
    paid_by = {m: round(1 - next((s for t, s in reversed(c) if t <= m), 1.0), 3) for m in (6, 12, 18, 24, 30)}
    return {'cases': len(durs), 'paid': sum(x[1] for x in durs), 'median_months': round(med, 1) if med else None,
            'p25_months': q(.25), 'p75_months': q(.75), 'paid_by_month': paid_by,
            'curve': [[round(t, 2), round(s, 4)] for t, s in c]}


# defendant per process, from the won rulings file
who = {}
won_by_month = collections.Counter()
for line in open(os.path.join(SRC, 'won_rulings.jsonl'), encoding='utf-8'):
    r = json.loads(line)
    won_by_month[r['date'][:7]] += 1
    head = norm(r.get('text', '')[:1500])
    who[r['process']] = defendant(r, head)

rows = []
for line in open(os.path.join(SRC, 'timelines_old.jsonl'), encoding='utf-8'):
    tl = json.loads(line)
    s0 = d(tl['rulingDate'])
    ev = sorted((d(e['date']), norm(' '.join([e.get('doc') or '', e.get('cls') or '', ' '.join(e.get('hits') or []), e.get('text') or '']))) for e in tl['events'] if e.get('date'))
    after = [(a, t) for a, t in ev if a > s0]
    rel = next((a for a, t in after if RELEASED.search(t)), None)
    anyp = next((a for a, t in after if ANY_PAY.search(t)), None)
    app = next((a for a, t in after if APPEAL.search(t)), None)
    fin = next((a for a, t in after if FINAL.search(t)), None)
    brand, sector = who.get(tl['process'], (None, None))
    rows.append({'court': tl['court'], 's0': s0, 'rel': rel, 'any': anyp, 'appeal': app is not None, 'fin': fin,
                 'sector': sector or 'other', 'big': brand is not None, 'n_events': len(ev)})

dur = lambda r, k: (((r[k] - r['s0']).days / M, 1) if r[k] else ((END - r['s0']).days / M, 0))
out = {
    'followed_cases': len(rows),
    'rulings_window': [min(r['s0'] for r in rows).isoformat(), max(r['s0'] for r in rows).isoformat()],
    'min_follow_months': round(min((END - r['s0']).days for r in rows) / M, 1),
    'cases_without_any_later_event': sum(1 for r in rows if r['n_events'] == 0),
    'courts': collections.Counter(r['court'] for r in rows).most_common(),
    'released': summarise([dur(r, 'rel') for r in rows]),
    'any_payment': summarise([dur(r, 'any') for r in rows]),
    'appeal_share': round(sum(r['appeal'] for r in rows) / len(rows), 3),
    'by_appeal': {k: summarise([dur(r, 'rel') for r in rows if r['appeal'] == v]) for k, v in (('appealed', True), ('not_appealed', False))},
    'months_ruling_to_final_judgment': summarise([dur(r, 'fin') for r in rows]),
    'large_defendant_share': round(sum(r['big'] for r in rows) / len(rows), 3),
    'by_sector': {s: summarise([dur(r, 'rel') for r in rows if r['sector'] == s]) for s in sorted({r['sector'] for r in rows})},
    'large_defendants': summarise([dur(r, 'rel') for r in rows if r['big']]),
    'won_rulings_found_by_month': dict(sorted(won_by_month.items())),
}
with open(os.path.join(SRC, 'availability.csv'), encoding='utf-8') as f:
    out['availability_probe'] = list(csv.DictReader(f))

os.makedirs(OUT_DIR, exist_ok=True)
json.dump(out, open(os.path.join(OUT_DIR, 'older.json'), 'w'), ensure_ascii=False, indent=1)
slim = lambda s: {k: v for k, v in s.items() if k != 'curve'} if isinstance(s, dict) and 'curve' in s else s
print(json.dumps({k: ({kk: slim(vv) for kk, vv in v.items()} if k in ('by_sector', 'by_appeal') else slim(v))
                  for k, v in out.items() if k not in ('availability_probe', 'won_rulings_found_by_month', 'courts')}, ensure_ascii=False, indent=1))

# feed the measured medians to the viability model and the deck (measured.json is read by pitch/model.py)
mfile = os.path.join(OUT_DIR, 'measured.json')
summ = json.load(open(os.path.join(OUT_DIR, 'summary.json')))
f2s = summ['time'].get('median_months_first_notice_to_ruling')
meas = json.load(open(mfile))
big, bank, air = out['large_defendants'], out['by_sector']['bank'], out['by_sector']['airline']
meas.update({
    'months_sentence_to_pay': big['median_months'],
    'months_sentence_to_pay_method': 'Kaplan-Meier median, won cases vs large defendants, rulings Jan 2024-Jun 2025 followed to Dec 2026',
    'months_sentence_to_pay_bank': bank['median_months'],
    'months_sentence_to_pay_airline': air['median_months'],
    'paid_12m_large': big['paid_by_month'][12], 'paid_12m_bank': bank['paid_by_month'][12], 'paid_12m_airline': air['paid_by_month'][12],
    'months_filing_to_pay': round(f2s + big['median_months'], 1) if f2s and big['median_months'] else meas.get('months_filing_to_pay'),
})
json.dump(meas, open(mfile, 'w'), indent=1)
print('measured.json updated:', {k: meas[k] for k in meas if 'months' in k or 'paid_12m' in k})
