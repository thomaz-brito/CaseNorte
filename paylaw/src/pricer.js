// The real pricer: reads a small-claims case from the national judicial gazette (DJEN) and prices it.
// Pure functions (no DOM) so the same code runs in the page and in scripts/pricer_test.mjs.
// Rules ported from scripts/djen_analyse.py so the page reads a case the way the measured sample was read.

export const DJEN = 'https://comunicaapi.pje.jus.br/api/v1/comunicacao';

export const norm = (s) => (s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/\s+/g, ' ');
export const digits = (v) => (v || '').replace(/\D/g, '');

const COURTS = { '01': 'TJAC', '02': 'TJAL', '03': 'TJAP', '04': 'TJAM', '05': 'TJBA', '06': 'TJCE', '07': 'TJDFT', '08': 'TJES', '09': 'TJGO', '10': 'TJMA', '11': 'TJMT', '12': 'TJMS', '13': 'TJMG', '14': 'TJPA', '15': 'TJPB', '16': 'TJPR', '17': 'TJPE', '18': 'TJPI', '19': 'TJRJ', '20': 'TJRN', '21': 'TJRS', '22': 'TJRO', '23': 'TJRR', '24': 'TJSC', '25': 'TJSE', '26': 'TJSP', '27': 'TJTO' };

// CNJ number NNNNNNN-DD.AAAA.J.TR.OOOO, check digits mod 97 (Res. CNJ 65/2008)
export function parseCNJ(v) {
  const d = digits(v);
  if (d.length !== 20) return { ok: false, why: 'O número do processo tem 20 dígitos.' };
  const n = d.slice(0, 7), dv = d.slice(7, 9), year = d.slice(9, 13), j = d.slice(13, 14), tr = d.slice(14, 16), origin = d.slice(16, 20);
  const check = 98 - Number(BigInt(n + year + j + tr + origin + '00') % 97n);
  if (check !== Number(dv)) return { ok: false, why: 'Os dígitos verificadores não conferem. Confira o número.' };
  const BRANCH = { '1': 'do STF', '2': 'do CNJ', '3': 'do STJ', '4': 'da Justiça Federal', '5': 'da Justiça do Trabalho', '6': 'da Justiça Eleitoral', '7': 'da Justiça Militar da União', '9': 'da Justiça Militar estadual' };
  if (j !== '8') return { ok: false, why: `Este número é ${BRANCH[j] || 'de outro ramo'} (o 14º dígito é ${j}). A PayLaw compra causas de Juizado Especial Cível, que ficam na Justiça Estadual (dígito 8).` };
  return { ok: true, digits: d, year: Number(year), court: COURTS[tr] || 'TJ' + tr, origin };
}

// ---------- reading the case ----------
const MERIT = [
  ['partial', /JULGO\s+(?:EM\s+PARTE\s+)?PARCIALMENTE\s+PROCEDENTE|JULGO\s+PROCEDENTES?\s+EM\s+PARTE|PARCIALMENTE\s+PROCEDENTES?\s+O/],
  ['loss', /JULGO\s+(?:TOTALMENTE\s+)?IMPROCEDENTE|IMPROCEDENTES?\s+OS\s+PEDIDOS|IMPROCEDENTE\s+O\s+PEDIDO/],
  ['win', /JULGO\s+(?:TOTALMENTE\s+)?PROCEDENTE|PROCEDENTES?\s+OS\s+PEDIDOS|PROCEDENTE\s+O\s+PEDIDO/],
];
const SETTLED = /HOMOLOG\w*.{0,120}ACORDO|ACORDO.{0,80}HOMOLOG/;
const RELEASED = /ALVARA(?!DO)|LEVANTAMENTO D[AEO]S? (?:VALOR|QUANTIA|DEPOSITO|IMPORTANCIA)|LEVANTAMENTO DO VALOR|ART\.?\s*924|SATISFACAO DA OBRIGACAO|EXTIN\w+ .{0,80}PAGAMENTO|(?<!IN)ADIMPLEMENTO DA OBRIGACAO|TRANSFERENCIA DO VALOR|EXPEDICAO DE ALVARA/;
const APPEAL = /RECURSO INOMINADO|TURMA RECURSAL/;
const FINAL = /TRANSITO EM JULGADO|TRANSITOU EM JULGADO/;
const NO_ASSETS = /ART\.?\s*53,?\s*§?\s*4|AUSENCIA DE BENS|BENS PASSIVEIS DE PENHORA|BENS PENHORAVEIS/;
const MONEY = /R\$\s*([\d.]{1,9},\d{2})/g;
const CLAIM = /VALOR DA CAUSA\s*:?\s*R\$\s*([\d.]{1,12},\d{2})/;
const NOT_AWARD = /MULTA|LIMIT|ASTREINT|POR DIA|DIARIA|PREPARO|VALOR DA CAUSA|ALCADA|TETO|CUSTAS|HONORARIO|SALARIO/;
const COMPANY = /\bLTDA\b|\bS\.?\s?A\.?$|\bS\/A\b|\bS\.A\.|\bEIRELI\b|\bME\b|\bEPP\b|\bCOMERCIO\b|\bSERVICOS\b/;

const BRANDS = [
  [/BANCO DO BRASIL/, 'Banco do Brasil', 'bank'], [/\bITAU/, 'Itaú', 'bank'], [/BRADESC(?!O SAUDE)/, 'Bradesco', 'bank'],
  [/SANTANDER/, 'Santander', 'bank'], [/CAIXA ECONOMICA/, 'Caixa', 'bank'], [/NU PAGAMENTOS|NUBANK|\bNU FINANCEIRA/, 'Nubank', 'bank'],
  [/BANCO PAN\b|PAN S\.?A/, 'Banco Pan', 'bank'], [/BANCO INTER\b/, 'Inter', 'bank'], [/BANCO C6|C6 BANK/, 'C6', 'bank'],
  [/PICPAY/, 'PicPay', 'bank'], [/MERCADO PAGO|MERCADOPAGO/, 'Mercado Pago', 'bank'], [/BANCO BMG|\bBMG\b/, 'BMG', 'bank'],
  [/AGIBANK|AGIPLAN/, 'Agibank', 'bank'], [/CREFISA/, 'Crefisa', 'bank'], [/BANRISUL|BANCO DO ESTADO DO RIO GRANDE/, 'Banrisul', 'bank'],
  [/BANCO OLE|OLE CONSIGNADO/, 'Olé', 'bank'], [/BANCO SAFRA/, 'Safra', 'bank'], [/BANCO DO NORDESTE/, 'BNB', 'bank'],
  [/AZUL LINHAS|AZUL S\.?A/, 'Azul', 'airline'], [/GOL LINHAS/, 'Gol', 'airline'], [/TAM LINHAS|LATAM/, 'Latam', 'airline'],
  [/123 VIAGENS|123 MILHAS|ART VIAGENS/, '123milhas', 'travel'], [/MAXMILHAS|MM TURISMO/, 'MaxMilhas', 'travel'], [/DECOLAR/, 'Decolar', 'travel'],
  [/CLARO S/, 'Claro', 'telecom'], [/TELEFONICA|VIVO S/, 'Vivo', 'telecom'], [/\bTIM S/, 'TIM', 'telecom'], [/\bOI S\.?A|OI MOVEL/, 'Oi', 'telecom'],
  [/\bSKY\b/, 'Sky', 'telecom'],
  [/\bENEL\b|ELETROPAULO|AMPLA/, 'Enel', 'utility'], [/LIGHT SERVICOS/, 'Light', 'utility'], [/\bCEMIG/, 'Cemig', 'utility'],
  [/COELBA|NEOENERGIA|CELPE|COSERN|ELEKTRO/, 'Neoenergia', 'utility'], [/EQUATORIAL|CEMAR|CELPA/, 'Equatorial', 'utility'],
  [/ENERGISA/, 'Energisa', 'utility'], [/\bCPFL/, 'CPFL', 'utility'], [/\bCOPEL/, 'Copel', 'utility'], [/AMAZONAS ENERGIA/, 'Amazonas Energia', 'utility'],
  [/\bEDP\b/, 'EDP', 'utility'], [/SABESP/, 'Sabesp', 'utility'], [/\bCEDAE|AGUAS DO RIO/, 'Águas do Rio', 'utility'],
  [/MERCADO LIVRE|EBAZAR/, 'Mercado Livre', 'retail'], [/AMAZON SERVICOS|AMAZON\.COM|AMAZON BRASIL/, 'Amazon', 'retail'], [/MAGAZINE LUIZA|MAGALU/, 'Magalu', 'retail'],
  [/CASAS BAHIA|VIA VAREJO|\bVIA S\.?A|GRUPO CASAS BAHIA/, 'Casas Bahia', 'retail'], [/AMERICANAS/, 'Americanas', 'retail'],
  [/SHOPEE/, 'Shopee', 'retail'], [/SAMSUNG/, 'Samsung', 'retail'], [/APPLE COMPUTER|APPLE BRASIL/, 'Apple', 'retail'],
  [/CARREFOUR/, 'Carrefour', 'retail'], [/IFOOD/, 'iFood', 'retail'], [/\bUBER\b/, 'Uber', 'retail'],
  [/UNIMED/, 'Unimed', 'health'], [/HAPVIDA|NOTREDAME/, 'Hapvida', 'health'], [/\bAMIL\b/, 'Amil', 'health'], [/BRADESCO SAUDE/, 'Bradesco Saúde', 'health'],
];
const HEAD_PASSIVE = /(?:REU|RE|REQUERID[OA]\(?S?\)?|RECLAMAD[OA]\(?S?\)?|POLO PASSIVO|EXECUTAD[OA]\(?S?\)?)\s*:?\s*(.{0,160})/g;
const HEAD_ACTIVE = /(?:AUTOR\(?A?\)?|REQUERENTE\(?S?\)?|RECLAMANTE\(?S?\)?|EXEQUENTE\(?S?\)?)\s*:?\s*(.{0,120})/;

export const SECTOR_PT = { bank: 'banco', airline: 'companhia aérea', telecom: 'operadora', utility: 'concessionária', retail: 'varejo', health: 'plano de saúde', travel: 'agência de viagem' };

function brandOf(names) {
  for (const n of names) for (const [rx, brand, sector] of BRANDS) if (rx.test(n)) return { brand, sector };
  return null;
}

function awardOf(t, start) {
  const seg = t.slice(start, start + 1600);
  const vals = [];
  for (const m of seg.matchAll(MONEY)) {
    if (NOT_AWARD.test(seg.slice(Math.max(0, m.index - 70), m.index))) continue;
    const v = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
    if (v >= 50 && v <= 70000 && !vals.includes(v)) vals.push(v);
  }
  const s = vals.reduce((a, b) => a + b, 0);
  return s >= 50 && s <= 70000 ? s : null;
}

// items: the DJEN API's `items` for one process
export function readCase(items) {
  const ev = items.map((it) => ({
    date: it.data_disponibilizacao, unit: it.nomeOrgao || '', cls: it.nomeClasse || '', doc: it.tipoDocumento || it.tipoComunicacao || '',
    raw: it.texto || '', t: norm(it.texto), parties: (it.destinatarios || []).map((p) => ({ name: norm(p.nome), side: p.polo })),
    court: it.siglaTribunal,
  })).sort((a, b) => a.date.localeCompare(b.date));
  const r = { events: ev.length, first: ev[0]?.date, last: ev.at(-1)?.date, court: ev.find((e) => e.court)?.court };
  const units = ev.map((e) => norm(e.unit));
  r.unit = ev.find((e) => /JUIZADO/.test(norm(e.unit)))?.unit || ev[0]?.unit;
  const classes = ev.map((e) => norm(e.cls));
  const fazenda = units.concat(classes).some((u) => /FAZENDA PUBLICA/.test(u));
  r.juizado = !fazenda && (units.some((u) => /JUIZADO/.test(u)) || classes.some((c) => /JUIZADO ESPECIAL/.test(c)) || ev.some((e) => /9\.099/.test(e.t)));
  // parties: the passive side names, else the header of any text
  const passive = ev.flatMap((e) => e.parties.filter((p) => p.side === 'P').map((p) => p.name));
  const heads = ev.flatMap((e) => [...e.t.slice(0, 1500).matchAll(HEAD_PASSIVE)].map((m) => m[1]));
  const def = brandOf(passive) || brandOf(heads);
  r.brand = def?.brand || null; r.sector = def?.sector || null;
  const active = ev.flatMap((e) => e.parties.filter((p) => p.side === 'A').map((p) => p.name));
  const headA = ev.map((e) => (e.t.match(HEAD_ACTIVE) || [])[1]).filter(Boolean);
  const claimant = active[0] || headA[0] || '';
  r.claimantCompany = COMPANY.test(claimant.split(' REPRESENTAD')[0]);
  // the ruling: earliest publication with a merit outcome
  for (const e of ev) {
    for (const [o, rx] of MERIT) {
      const m = e.t.match(rx);
      if (m) { r.ruling = { date: e.date, outcome: o, award: o === 'loss' ? null : awardOf(e.t, m.index), excerpt: e.raw.slice(Math.max(0, m.index - 40), m.index + 260) }; break; }
    }
    if (r.ruling) break;
  }
  const after = r.ruling ? ev.filter((e) => e.date > r.ruling.date) : ev;
  r.settled = ev.some((e) => SETTLED.test(e.t));
  r.appeal = after.find((e) => APPEAL.test(e.t))?.date || null;
  r.final = after.find((e) => FINAL.test(e.t))?.date || null;
  r.paid = r.ruling ? after.find((e) => RELEASED.test(e.t))?.date || null : null;
  r.noAssets = ev.some((e) => NO_ASSETS.test(e.t));
  const cm = ev.map((e) => e.t.match(CLAIM)).find(Boolean);
  r.claim = cm ? parseFloat(cm[1].replace(/\./g, '').replace(',', '.')) : null;
  r.list = ev.map((e) => ({ date: e.date, doc: e.doc, cls: e.cls, unit: e.unit }));
  return r;
}

// fallback index entry -> the same shape readCase returns
export function fromIndex(f) {
  return { events: null, court: f.c, juizado: true, brand: f.b, sector: f.s, claimantCompany: false, settled: false, noAssets: false,
    ruling: { date: f.d, outcome: f.o, award: f.a, excerpt: null }, appeal: f.ap ? 'sim' : null, final: f.f || null, paid: f.p || null, list: [], fromIndex: true, followed: !!f.tl };
}

// ---------- pricing ----------
const monthsBetween = (a, b) => (new Date(b) - new Date(a)) / (30.44 * 864e5);

export function price(c, D, today = new Date().toISOString().slice(0, 10)) {
  const out = { factors: [], stop: null };
  if (!c.juizado) out.stop = 'Este processo não está num Juizado Especial Cível estadual. A PayLaw compra só causas de Juizado.';
  else if (c.settled && !c.ruling) out.stop = 'Houve acordo homologado. Não há sentença para antecipar.';
  else if (c.ruling?.outcome === 'loss') out.stop = 'A sentença foi de improcedência: não há crédito a receber.';
  else if (c.paid) out.stop = `O Diário já registra pagamento ou alvará em ${fmtDate(c.paid)}. Não há o que antecipar.`;
  else if (!c.brand) out.stop = c.claimantCompany
    ? 'Aqui quem cobra é uma empresa e o réu não é uma grande empresa da nossa lista. A PayLaw compra créditos de pessoas contra grandes empresas solventes.'
    : 'Não encontramos uma grande empresa no polo passivo. A PayLaw só compra causas contra réus grandes e solventes, que pagam.';
  if (out.stop) return out;

  const P = D.premises, sec = D.sectors[c.sector] || {}, courtRate = D.courts[c.court];
  const curveKey = D.curves[c.sector] ? c.sector : 'large';
  const S = D.curves[curveKey];
  const won = !!c.ruling;
  // 1. chance of being paid at all on the merits
  let p;
  if (won) {
    p = c.final ? 1 : 1 - (c.appeal ? 1 : D.appeal_share) * P.reversal_if_appealed;
    out.factors.push(['Sentença', `${c.ruling.outcome === 'partial' ? 'procedente em parte' : 'procedente'}, ${fmtDate(c.ruling.date)}`]);
    out.factors.push(['Chance de manter', `${pct(p)} · ${c.final ? 'transitou em julgado' : c.appeal ? 'há recurso pendente' : `${pct(D.appeal_share)} das sentenças têm recurso`}`]);
  } else {
    const adj = courtRate && courtRate.merit_rulings >= 200 ? Math.min(1.15, Math.max(0.85, courtRate.win_rate / D.win_rate_large)) : 1;
    p = Math.min(0.95, (sec.win_rate || D.win_rate_large) * adj);
    out.factors.push(['Chance de ganhar', `${pct(p)} · ${SECTOR_PT[c.sector]} ganha ${pct(sec.win_rate || D.win_rate_large)} das vezes no Juizado${adj !== 1 ? `; ${c.court} ajusta para ${pct(p)}` : ''}`]);
  }
  // 2. how much
  // the award in the ruling; without one, the sector's median award, never more than what was asked
  const median = sec.median_award || 4314;
  const A = (won && c.ruling.award) || (c.claim ? Math.min(c.claim, median) : median);
  const asked = c.claim ? `pedido de ${brl(c.claim)}; ` : '';
  out.factors.push(['Valor', won && c.ruling.award ? `${asked}${brl(A)} de condenação na sentença`
    : c.claim && c.claim < median ? `${asked}vale o pedido, abaixo da mediana do setor`
    : `${asked}${brl(A)}, a mediana das condenações contra ${SECTOR_PT[c.sector]}${c.claim ? ' (no Juizado o valor concedido costuma ficar bem abaixo do pedido)' : ''}`]);
  // 3. when: Kaplan-Meier "not yet paid" curve of the sector, conditional on the time already elapsed
  const e = won ? Math.max(0, Math.min(35, Math.floor(monthsBetween(c.ruling.date, today)))) : 0;
  const lead = won ? 0 : D.months_notice_to_ruling;   // months still to wait for the ruling
  const S0 = S[e];
  const disc = (m) => Math.pow(1 + P.hurdle, -m / 12);
  let pv = 0, mass = 0, medianAt = null;
  for (let m = e + 1; m <= 36; m++) {
    const f = (S[m - 1] - S[m]) / S0;
    pv += f * disc(m - e + lead); mass += f;
    if (medianAt === null && mass >= 0.5 * (1 - S[36] / S0)) medianAt = m - e + lead;
  }
  const residual = S[36] / S0;
  pv += residual * P.unregistered_paid * disc(36 - e + P.unregistered_lag + lead);
  const ev = A * p * (mass + residual * P.unregistered_paid);
  const offer = Math.max(0, Math.round((A * p * pv) / 10) * 10);
  out.factors.push(['Prazo', `${curveKey === 'large' ? 'grandes empresas' : SECTOR_PT[curveKey]}: ${pct((S0 - S[Math.min(36, e + 12)]) / S0)} pagam nos próximos 12 meses${won && e > 0 ? ` (já se passaram ${e} meses da sentença)` : ''}; ${pct(residual)} dos casos nessa situação seguem sem pagamento registrado ao fim da janela medida (36 meses da sentença)`]);
  out.factors.push(['Custo do dinheiro', `${Math.round(P.hurdle * 100)}% ao ano, descontado mês a mês`]);
  Object.assign(out, { offer, award: A, p, ev: Math.round(ev), medianMonths: medianAt, residual, curve: S.slice(e).map((s) => s / S0), curveKey, elapsed: e, lead, won });
  return out;
}

export const brl = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
export const pct = (v) => Math.round(v * 100) + '%';
export const fmtDate = (s) => (s && /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : s);

export async function sha16(d) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(d));
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// live query first; the hashed sample index if the gazette cannot be reached
export async function lookup(d, { fetchImpl = fetch, index } = {}) {
  try {
    const res = await fetchImpl(`${DJEN}?numeroProcesso=${d}&pagina=1&itensPorPagina=100`, { headers: { Accept: 'application/json' } });
    if (res.status === 429) throw new Error('rate');
    if (!res.ok) throw new Error('http ' + res.status);
    const j = await res.json();
    if (j.items && j.items.length) return { source: 'live', items: j.items, count: j.count };
    const f = index && (await index())[await sha16(d)];
    return f ? { source: 'index', entry: f } : { source: 'live', items: [] };
  } catch (err) {
    const f = index && (await index())[await sha16(d)];
    if (f) return { source: 'index', entry: f, error: String(err.message || err) };
    return { source: 'none', error: String(err.message || err) };
  }
}
