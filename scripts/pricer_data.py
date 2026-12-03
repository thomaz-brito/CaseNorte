"""Build the data the live pricer (paylaw/motor.html) runs on. Aggregates only, plus a hashed fallback index.

Writes paylaw/public/motor/pricer-data.json:
  - win rate and award quantiles by sector, win rate by state court (first DJEN sample, summary.json)
  - monthly Kaplan-Meier "not yet paid" curves by sector, months 0-36 after the ruling (second sample, older.json)
  - appeal share, months from first notice to ruling, the premises the pricer states on screen
and paylaw/public/motor/pricer-index.json: features of the won cases against large defendants in the second sample,
keyed by the first 16 hex chars of SHA-256 of the 20-digit process number (no numbers or names in the file). The page
uses it only when the live gazette query fails (the DJEN API answers Brazilian IPs only).
Usage: python -I scripts/pricer_data.py
"""
import datetime as dt, hashlib, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AGG = os.path.join(ROOT, 'data', 'djen_aggregates')
OLD = os.path.join(ROOT, 'data', 'djen_old')
OUT = os.path.join(ROOT, 'paylaw', 'public', 'motor')
H = 36

src = open(os.path.join(ROOT, 'scripts', 'djen_analyse.py'), encoding='utf-8').read()
ns = {'__name__': 'defs', '__file__': os.path.join(ROOT, 'scripts', 'djen_analyse.py')}
exec(src[:src.index('# ---------------- pass 1')], ns)  # definitions only: norm, outcome, defendant, award, BRANDS
norm, outcome, defendant, award = ns['norm'], ns['outcome'], ns['defendant'], ns['award']

summ = json.load(open(os.path.join(AGG, 'summary.json')))
older = json.load(open(os.path.join(AGG, 'older.json')))
meas = json.load(open(os.path.join(AGG, 'measured.json')))


def monthly(curve):
    """Step curve [[t, S], ...] -> S at whole months 0..H."""
    out, j = [], 0
    for m in range(H + 1):
        while j + 1 < len(curve) and curve[j + 1][0] <= m:
            j += 1
        out.append(round(curve[j][1], 4))
    return out


curves = {'large': monthly(older['large_defendants']['curve'])}
for sec, v in older['by_sector'].items():
    if v and v['cases'] >= 50 and sec != 'other':
        curves[sec] = monthly(v['curve'])
curve_n = {'large': older['large_defendants']['cases'], **{s: older['by_sector'][s]['cases'] for s in curves if s != 'large'}}

data = {
    'built': dt.date.today().isoformat(),
    'win_rate_large': meas['win_rate'],
    'sectors': {x['sector']: {'win_rate': x['win_rate'], 'median_award': x['median_award'], 'merit_rulings': x['merit_rulings']} for x in summ['by_sector']},
    'courts': {x['court']: {'win_rate': x['win_rate'], 'merit_rulings': x['merit_rulings']} for x in summ['by_court_large_defendants']},
    'curves': curves, 'curve_cases': curve_n,
    'appeal_share': older['appeal_share'],
    'months_notice_to_ruling': summ['time']['median_months_first_notice_to_ruling'],
    'premises': {
        'hurdle': 0.45,              # required return a year (pitch/model.py)
        'reversal_if_appealed': 0.25,  # share of appealed wins reversed or cut: NOT measured, stated on screen
        'unregistered_paid': 0.5,    # share of claims with no payment in the gazette after 36 months assumed paid off the record
        'unregistered_lag': 6,       # months after the horizon when that off-record payment is assumed to land
    },
    'sources': {
        'rates': 'amostra do DJEN de dez/2025 a nov/2026, %s processos cíveis de Juizado em 27 tribunais estaduais' % f"{summ['cases']:,}".replace(',', '.'),
        'curves': '%s sentenças ganhas de jan/2024 a jun/2025, acompanhadas no DJEN até dez/2026 (Kaplan-Meier)' % f"{older['followed_cases']:,}".replace(',', '.'),
    },
}
os.makedirs(OUT, exist_ok=True)
json.dump(data, open(os.path.join(OUT, 'pricer-data.json'), 'w'), separators=(',', ':'))

# ---------- fallback index: won cases vs large defendants, second sample ----------
RELEASED = re.compile(r'ALVARA(?!DO)|LEVANTAMENTO D[AEO]S? (?:VALOR|QUANTIA|DEPOSITO|IMPORTANCIA)|LEVANTAMENTO DO VALOR|ART\.?\s*924|SATISFACAO DA OBRIGACAO'
                      r'|EXTIN\w+ .{0,80}PAGAMENTO|(?<!IN)ADIMPLEMENTO DA OBRIGACAO|TRANSFERENCIA DO VALOR|EXPEDICAO DE ALVARA')
APPEAL = re.compile(r'RECURSO INOMINADO|TURMA RECURSAL')
FINAL = re.compile(r'TRANSITO EM JULGADO|TRANSITOU EM JULGADO')
tl = {}
for line in open(os.path.join(OLD, 'timelines_old.jsonl'), encoding='utf-8'):
    t = json.loads(line)
    s0 = t['rulingDate']
    ev = sorted((e['date'][:10], norm(' '.join([e.get('doc') or '', ' '.join(e.get('hits') or []), e.get('text') or '']))) for e in t['events'] if e.get('date'))
    after = [(a, x) for a, x in ev if a > s0]
    tl[t['process']] = {'paid': next((a for a, x in after if RELEASED.search(x)), None),
                        'appeal': any(APPEAL.search(x) for _, x in after), 'final': next((a for a, x in after if FINAL.search(x)), None)}
idx = {}
for line in open(os.path.join(OLD, 'won_rulings.jsonl'), encoding='utf-8'):
    r = json.loads(line)
    t = norm(r.get('text', ''))
    brand, sector = defendant(r, t[:1500])
    if not brand:
        continue
    o, pos = outcome(t)
    if o not in ('win', 'partial'):
        continue
    a = award(t, pos)
    key = hashlib.sha256(r['process'].encode()).hexdigest()[:16]
    f = {'c': r['court'], 'd': r['date'], 'b': brand, 's': sector, 'o': o, 'a': a}
    if r['process'] in tl:
        x = tl[r['process']]
        f.update({'p': x['paid'], 'ap': x['appeal'], 'f': x['final'], 'tl': 1})
    idx[key] = f
json.dump(idx, open(os.path.join(OUT, 'pricer-index.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('curves:', {k: (curve_n[k], v[12], v[24], v[36]) for k, v in curves.items()})
print('index entries:', len(idx), 'with timeline:', sum(1 for v in idx.values() if v.get('tl')), 'size KB:', os.path.getsize(os.path.join(OUT, 'pricer-index.json')) // 1024)
