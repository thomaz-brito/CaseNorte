"""Turn the Diário de Justiça (DJEN) sample into the measured numbers behind the PayLaw deck.

Input  (not committed: raw court publications name private individuals): data/djen/extracted/
       sentences-YYYY-MM.jsonl (from scripts/djen_collect.ps1) and timelines.jsonl.
Output (committed, aggregates only): data/djen_aggregates/measured.json (read by pitch/model.py) and
       data/djen_aggregates/summary.json (tables for the data room and the process log).

Method, in short:
1. Keep civil small-claims procedures (class 436); drop the Fazenda Pública courts (government defendants).
2. Read the operative part of each ruling and classify it: win, partial win, loss, settlement, dismissal without merit,
   or enforcement-stage ruling. One outcome per case (merit outcomes take precedence over procedural ones).
3. Identify the defendant from the passive parties (or the header text) against a list of large repeat companies,
   grouped by brand and sector.
4. Award: sum of the R$ amounts the operative part orders the defendant to pay, ignoring daily fines, caps,
   court fees and the claim value; only rulings that state an amount.
5. Time to payment: for the sample of won cases followed up, the first event after the ruling that shows the money
   moving (release of funds, deposit, extinction by payment, art. 924). Kaplan-Meier median, censored at the end of
   the collection window, because many cases had not been paid yet when observed.
Usage: python scripts/djen_analyse.py
"""
import collections, datetime as dt, glob, json, math, os, re, statistics, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'data', 'djen', 'extracted')
OUT_MEASURED = os.path.join(ROOT, 'data', 'djen_aggregates', 'measured.json')
OUT_DIR = os.path.join(ROOT, 'data', 'djen_aggregates')
END_OF_WINDOW = dt.date(2026, 12, 1)


def norm(s):
    s = unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode()
    return re.sub(r'\s+', ' ', s.upper())


# ---------------- outcome ----------------
RX = [
    ('enforcement', re.compile(r'ART\.?\s*924|SATISFACAO DA OBRIGACAO|EXTIN\w+ .{0,60}PELO PAGAMENTO|CUMPRIMENTO DE SENTENCA')),
    ('settlement', re.compile(r'HOMOLOG\w*.{0,120}ACORDO|ACORDO.{0,80}HOMOLOG')),
    ('partial', re.compile(r'JULGO\s+(?:EM\s+PARTE\s+)?PARCIALMENTE\s+PROCEDENTE|JULGO\s+PROCEDENTES?\s+EM\s+PARTE|PARCIALMENTE\s+PROCEDENTES?\s+O')),
    ('loss', re.compile(r'JULGO\s+(?:TOTALMENTE\s+)?IMPROCEDENTE|IMPROCEDENTES?\s+OS\s+PEDIDOS|IMPROCEDENTE\s+O\s+PEDIDO')),
    ('win', re.compile(r'JULGO\s+(?:TOTALMENTE\s+)?PROCEDENTE|PROCEDENTES?\s+OS\s+PEDIDOS|PROCEDENTE\s+O\s+PEDIDO')),
    ('dismissed', re.compile(r'SEM\s+(?:RESOLUCAO|JULGAMENTO)\s+D[OE]\s+MERITO|JULGO\s+EXTINTO|EXTINGO\s+O\s+(?:FEITO|PROCESSO)')),
]
MERIT = {'win', 'partial', 'loss'}
RANK = {'win': 0, 'partial': 0, 'loss': 0, 'settlement': 1, 'dismissed': 2, 'enforcement': 3}


def outcome(t):
    for name, rx in RX:
        m = rx.search(t)
        if m:
            return name, m.start()
    return None, None


# ---------------- defendants ----------------
BRANDS = [  # (regex on normalised name, brand, sector)
    (r'BANCO DO BRASIL', 'Banco do Brasil', 'bank'), (r'\bITAU', 'Itaú', 'bank'), (r'BRADESC(?!O SAUDE)', 'Bradesco', 'bank'),
    (r'SANTANDER', 'Santander', 'bank'), (r'CAIXA ECONOMICA', 'Caixa', 'bank'), (r'NU PAGAMENTOS|NUBANK|\bNU FINANCEIRA', 'Nubank', 'bank'),
    (r'BANCO PAN\b|PAN S\.?A', 'Banco Pan', 'bank'), (r'BANCO INTER\b', 'Inter', 'bank'), (r'BANCO C6|C6 BANK', 'C6', 'bank'),
    (r'PICPAY', 'PicPay', 'bank'), (r'MERCADO PAGO|MERCADOPAGO', 'Mercado Pago', 'bank'), (r'BANCO BMG|\bBMG\b', 'BMG', 'bank'),
    (r'AGIBANK|AGIPLAN', 'Agibank', 'bank'), (r'CREFISA', 'Crefisa', 'bank'), (r'BANRISUL|BANCO DO ESTADO DO RIO GRANDE', 'Banrisul', 'bank'),
    (r'BANCO OLE|OLE CONSIGNADO', 'Olé', 'bank'), (r'BANCO SAFRA', 'Safra', 'bank'), (r'BANCO DO NORDESTE', 'BNB', 'bank'),
    (r'AZUL LINHAS|AZUL S\.?A', 'Azul', 'airline'), (r'GOL LINHAS', 'Gol', 'airline'), (r'TAM LINHAS|LATAM', 'Latam', 'airline'),
    (r'123 VIAGENS|123 MILHAS|ART VIAGENS', '123milhas', 'travel'), (r'MAXMILHAS|MM TURISMO', 'MaxMilhas', 'travel'), (r'DECOLAR', 'Decolar', 'travel'),
    (r'CLARO S', 'Claro', 'telecom'), (r'TELEFONICA|VIVO S', 'Vivo', 'telecom'), (r'\bTIM S', 'TIM', 'telecom'), (r'\bOI S\.?A|OI MOVEL', 'Oi', 'telecom'),
    (r'\bSKY\b', 'Sky', 'telecom'),
    (r'\bENEL\b|ELETROPAULO|AMPLA', 'Enel', 'utility'), (r'LIGHT SERVICOS', 'Light', 'utility'), (r'\bCEMIG', 'Cemig', 'utility'),
    (r'COELBA|NEOENERGIA|CELPE|COSERN|ELEKTRO', 'Neoenergia', 'utility'), (r'EQUATORIAL|CEMAR|CELPA', 'Equatorial', 'utility'),
    (r'ENERGISA', 'Energisa', 'utility'), (r'\bCPFL', 'CPFL', 'utility'), (r'\bCOPEL', 'Copel', 'utility'), (r'AMAZONAS ENERGIA', 'Amazonas Energia', 'utility'),
    (r'\bEDP\b', 'EDP', 'utility'), (r'SABESP', 'Sabesp', 'utility'), (r'\bCEDAE|AGUAS DO RIO', 'Águas do Rio', 'utility'),
    (r'MERCADO LIVRE|EBAZAR', 'Mercado Livre', 'retail'), (r'AMAZON SERVICOS|AMAZON\.COM|AMAZON BRASIL', 'Amazon', 'retail'), (r'MAGAZINE LUIZA|MAGALU', 'Magalu', 'retail'),
    (r'CASAS BAHIA|VIA VAREJO|\bVIA S\.?A|GRUPO CASAS BAHIA', 'Casas Bahia', 'retail'), (r'AMERICANAS', 'Americanas', 'retail'),
    (r'SHOPEE', 'Shopee', 'retail'), (r'SAMSUNG', 'Samsung', 'retail'), (r'APPLE COMPUTER|APPLE BRASIL', 'Apple', 'retail'),
    (r'CARREFOUR', 'Carrefour', 'retail'), (r'IFOOD', 'iFood', 'retail'), (r'\bUBER\b', 'Uber', 'retail'),
    (r'UNIMED', 'Unimed', 'health'), (r'HAPVIDA|NOTREDAME', 'Hapvida', 'health'), (r'\bAMIL\b', 'Amil', 'health'), (r'BRADESCO SAUDE', 'Bradesco Saúde', 'health'),
]
BRANDS = [(re.compile(r), b, s) for r, b, s in BRANDS]
HEAD_PASSIVE = re.compile(r'(?:REU|RE|REQUERID[OA]|RECLAMAD[OA]|POLO PASSIVO|EXECUTAD[OA])\s*:?\s*(.{0,160})')


def defendant(r, head):
    names = []
    ps = r.get('parties') or []
    ps = [ps] if isinstance(ps, dict) else ps
    for p in ps:
        if not isinstance(p, dict):
            continue
        if p.get('side') == 'P':
            names.append(norm(p.get('name')))
    if not names:
        names = [m.group(1) for m in HEAD_PASSIVE.finditer(head)]
    for n in names:
        for rx, brand, sector in BRANDS:
            if rx.search(n):
                return brand, sector
    return None, None


# ---------------- award ----------------
MONEY = re.compile(r'R\$\s*([\d\.]{1,9},\d{2})')
NOT_AWARD = re.compile(r'MULTA|LIMIT|ASTREINT|POR DIA|DIARIA|PREPARO|VALOR DA CAUSA|ALCADA|TETO|CUSTAS|HONORARIO|SALARIO')


def award(t, start):
    seg = t[start:start + 1600]
    vals = []
    for m in MONEY.finditer(seg):
        ctx = seg[max(0, m.start() - 70):m.start()]
        if NOT_AWARD.search(ctx):
            continue
        v = float(m.group(1).replace('.', '').replace(',', '.'))
        if 50 <= v <= 70000 and v not in vals:
            vals.append(v)
    s = sum(vals)
    return s if 50 <= s <= 70000 else None


# ---------------- pass 1: rulings ----------------
cases = {}
seen_rows = 0
for f in sorted(glob.glob(os.path.join(SRC, 'sentences-*.jsonl'))):
    for line in open(f, encoding='utf-8'):
        seen_rows += 1
        r = json.loads(line)
        if str(r.get('classCode')) != '436':
            continue
        t = norm(r.get('text'))
        o, pos = outcome(t)
        if not o:
            continue
        proc = re.sub(r'\D', '', r.get('process') or '')
        if not proc:
            continue
        prev = cases.get(proc)
        if prev and RANK[prev['o']] <= RANK[o]:
            continue
        head = t[:600]
        brand, sector = defendant(r, head)
        cases[proc] = {'o': o, 'court': r.get('court'), 'unit': r.get('unitId'), 'date': r.get('date'), 'brand': brand, 'sector': sector,
                       'award': award(t, pos) if o in ('win', 'partial') else None}

C = list(cases.values())
cnt = collections.Counter(c['o'] for c in C)
won = [c for c in C if c['o'] in ('win', 'partial')]
merit = [c for c in C if c['o'] in MERIT]
big_merit = [c for c in merit if c['brand']]
big_won = [c for c in big_merit if c['o'] != 'loss']
win_rate_big = len(big_won) / len(big_merit)
awards_big = [c['award'] for c in big_won if c['award']]
awards_all = [c['award'] for c in won if c['award']]
terminal = [c for c in C if c['o'] != 'enforcement']


def rate(rows):
    m = [c for c in rows if c['o'] in MERIT]
    return (sum(1 for c in m if c['o'] != 'loss') / len(m)) if m else None


def table(key, rows, min_n):
    g = collections.defaultdict(list)
    for c in rows:
        if c[key]:
            g[c[key]].append(c)
    out = []
    for k, v in g.items():
        m = [c for c in v if c['o'] in MERIT]
        if len(m) < min_n:
            continue
        aw = [c['award'] for c in v if c['award']]
        row = {key: k}
        if key == 'brand':
            row['sector'] = v[0]['sector']
        out.append({**row, 'cases': len(v), 'merit_rulings': len(m),
                    'win_rate': round(rate(v), 3), 'median_award': round(statistics.median(aw)) if aw else None, 'awards_seen': len(aw)})

    return sorted(out, key=lambda x: -x['cases'])


by_brand = table('brand', C, 30)
by_sector = table('sector', C, 30)
by_court = table('court', [c for c in C if c['brand']], 30)

# dispersion across court units: same sector, units with enough merit rulings
spreads = {}
for sec in ('bank', 'airline', 'telecom', 'retail', 'utility'):
    g = collections.defaultdict(list)
    for c in big_merit:
        if c['sector'] == sec and c['unit']:
            g[c['unit']].append(c['o'] != 'loss')
    rates = sorted(sum(v) / len(v) for v in g.values() if len(v) >= 15)
    if len(rates) >= 10:
        q = statistics.quantiles(rates, n=4)
        spreads[sec] = {'units': len(rates), 'p25': round(q[0], 3), 'median': round(q[1], 3), 'p75': round(q[2], 3), 'iqr': round(q[2] - q[0], 3),
                        'p10': round(statistics.quantiles(rates, n=10)[0], 3), 'p90': round(statistics.quantiles(rates, n=10)[-1], 3)}
iqrs = [v['iqr'] for v in spreads.values()]

# ---------------- pass 2: time to payment ----------------
PAID = re.compile(r'ALVARA|LEVANTAMENTO|DEPOSITO JUDICIAL|SATISFACAO DA OBRIGACAO|ART\.?\s*924|EXTIN\w+ .{0,60}PAGAMENTO|ADIMPL|COMPROVANTE DE PAGAMENTO|CUMPRIMENTO VOLUNTARIO|GUIA DE DEPOSITO|TRANSFERENCIA DO VALOR')
FINAL = re.compile(r'TRANSITO EM JULGADO|TRANSITOU EM JULGADO')
d = lambda s: dt.date.fromisoformat(s[:10])
durations, events_ = [], 0
first_to_sentence, sentence_to_final = [], []
for line in open(os.path.join(SRC, 'timelines.jsonl'), encoding='utf-8'):
    tl = json.loads(line)
    s0 = d(tl['sentenceDate'])
    ev = sorted({(e['date'][:10], norm(e.get('text'))) for e in tl['events'] if e.get('date')})
    if ev:
        first = d(ev[0][0])
        if first < s0:
            first_to_sentence.append((s0 - first).days / 30.44)
    paid = next((d(a) for a, t in ev if d(a) > s0 and PAID.search(t)), None)
    fin = next((d(a) for a, t in ev if d(a) >= s0 and FINAL.search(t)), None)
    if fin:
        sentence_to_final.append((fin - s0).days / 30.44)
    if paid:
        durations.append(((paid - s0).days / 30.44, 1)); events_ += 1
    else:
        durations.append(((END_OF_WINDOW - s0).days / 30.44, 0))


def km(data):
    """Kaplan-Meier survival curve: list of (t, S(t)) at each event time."""
    data = sorted(data)
    n, S, curve = len(data), 1.0, [(0.0, 1.0)]
    i = 0
    while i < len(data):
        t = data[i][0]
        d_ = sum(1 for x in data[i:] if x[0] == t and x[1] == 1)
        c_ = sum(1 for x in data[i:] if x[0] == t)
        if d_:
            S *= 1 - d_ / n
            curve.append((t, S))
        n -= c_
        i += c_
    return curve


curve = km(durations)
median_s2p = next((t for t, s in curve if s <= 0.5), None)
paid_by = {m: round(1 - next((s for t, s in reversed(curve) if t <= m), 1.0), 3) for m in (1, 3, 6, 9, 12)}
max_follow = max(t for t, _ in durations)
# If the median is beyond the observed window, extrapolate with an exponential fit to the observed hazard.
hazard = events_ / sum(t for t, _ in durations)
median_exp = math.log(2) / hazard
s2p = median_s2p if median_s2p is not None else median_exp
f2s = statistics.median(first_to_sentence) if first_to_sentence else None

measured = {
    'win_rate': round(win_rate_big, 3),
    'avg_award': round(statistics.mean(awards_big)),
    'median_award': round(statistics.median(awards_big)),
    'big_defendant_share': round(sum(1 for c in won if c['brand']) / len(won), 3),
    'win_share_of_rulings': round(len(won) / len(terminal), 3),
    'months_sentence_to_pay': round(s2p, 1),
    'months_sentence_to_pay_method': 'Kaplan-Meier median' if median_s2p is not None else 'exponential fit (median beyond the observed window)',
    'months_filing_to_pay': round(f2s + s2p, 1) if f2s else None,
    'win_rate_spread_2025': round(statistics.median(iqrs), 3) if iqrs else None,
}
summary = {
    'collected_rows': seen_rows, 'cases': len(C), 'outcomes': dict(cnt), 'merit_rulings_vs_large_defendants': len(big_merit),
    'awards_with_amount': {'large_defendants': len(awards_big), 'all': len(awards_all)},
    'award_quantiles_large': [round(x) for x in statistics.quantiles(awards_big, n=10)],
    'by_brand': by_brand, 'by_sector': by_sector, 'by_court_large_defendants': by_court, 'unit_dispersion': spreads,
    'time': {'followed_cases': len(durations), 'paid_events': events_, 'max_follow_months': round(max_follow, 1),
             'paid_by_month': paid_by, 'km_median': median_s2p, 'exp_median': round(median_exp, 1),
             'median_months_first_notice_to_ruling': round(f2s, 1) if f2s else None,
             'median_months_ruling_to_final_judgment': round(statistics.median(sentence_to_final), 1) if sentence_to_final else None},
    'measured': measured,
}
os.makedirs(OUT_DIR, exist_ok=True)
json.dump(measured, open(OUT_MEASURED, 'w'), indent=1)
json.dump(summary, open(os.path.join(OUT_DIR, 'summary.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in summary.items() if k not in ('by_brand', 'by_court_large_defendants')}, ensure_ascii=False, indent=1))
print('top brands:', [(b['brand'], b['cases'], b['win_rate'], b['median_award']) for b in by_brand[:15]])
