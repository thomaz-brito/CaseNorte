// Deterministic stand-in for the pricing model: the same process number always gets the same analysis.
// Fiction for the 2035 launch page; the logic is the real one (expected value, time to payment, cost of money).

export const EXAMPLES = [
  { title: 'Voo cancelado', against: 'contra companhia aérea', place: 'Juizado Cível, São Paulo', stage: 'Aguardando audiência', won: false, cnj: '1042318-77.2034.8.26.0100', kind: 0 },
  { title: 'Cobrança indevida', against: 'contra banco', place: 'Juizado Cível, Rio de Janeiro', stage: 'Aguardando sentença', won: false, cnj: '0812044-31.2034.8.19.0001', kind: 1 },
  { title: 'Linha bloqueada', against: 'contra operadora', place: 'Juizado Cível, Belo Horizonte', stage: 'Sentença favorável', won: true, cnj: '5003927-08.2035.8.13.0024', kind: 2 },
];

const COURTS = { '26': 'TJSP', '19': 'TJRJ', '13': 'TJMG', '05': 'TJBA', '16': 'TJPR', '21': 'TJRS', '07': 'TJDFT', '24': 'TJSC' };
const DEF = [
  { name: 'Companhia aérea', claim: [6000, 15000], p: [0.78, 0.92], ratio: [0.55, 0.75], med: [10, 15], pay: 'paga em mediana 41 dias depois da sentença' },
  { name: 'Banco', claim: [5000, 20000], p: [0.74, 0.9], ratio: [0.45, 0.7], med: [9, 16], pay: 'paga em mediana 33 dias depois da sentença' },
  { name: 'Operadora', claim: [4000, 12000], p: [0.7, 0.86], ratio: [0.5, 0.7], med: [12, 19], pay: 'paga em mediana 58 dias depois da sentença' },
];

function hash(s) {
  let h = 2166136261;
  for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
const lerp = (a, b, t) => a + (b - a) * t;
const round = (v, step) => Math.round(v / step) * step;

export function formatCNJ(v) {
  const d = v.replace(/\D/g, '').slice(0, 20);
  const parts = [d.slice(0, 7), d.slice(7, 9), d.slice(9, 13), d.slice(13, 14), d.slice(14, 16), d.slice(16, 20)];
  let out = parts[0];
  if (parts[1]) out += '-' + parts[1];
  if (parts[2]) out += '.' + parts[2];
  if (parts[3]) out += '.' + parts[3];
  if (parts[4]) out += '.' + parts[4];
  if (parts[5]) out += '.' + parts[5];
  return out;
}
export const isCNJ = (v) => v.replace(/\D/g, '').length === 20;
export const brl = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

export function analyse(cnj) {
  const r = hash(cnj);
  const ex = EXAMPLES.find((e) => e.cnj === cnj);
  const d = cnj.replace(/\D/g, '');
  const def = DEF[ex ? ex.kind : Math.floor(r() * DEF.length)];
  const court = COURTS[d.slice(14, 16)] || 'TJ' + d.slice(14, 16);
  const claim = round(lerp(def.claim[0], def.claim[1], r()), 500);
  const p = lerp(def.p[0], def.p[1], r());
  const award = round(claim * lerp(def.ratio[0], def.ratio[1], r()), 100);
  const median = Math.round(lerp(def.med[0], def.med[1], r()));
  // time-to-payment histogram: log-normal-ish around the median, 18 monthly bins from 3 to 30 months
  const lo = 3, hi = 30, n = 18, sigma = 0.32;
  const hist = Array.from({ length: n }, (_, i) => {
    const m = lo + ((hi - lo) * (i + 0.5)) / n;
    return Math.exp(-((Math.log(m) - Math.log(median)) ** 2) / (2 * sigma * sigma));
  });
  const max = Math.max(...hist);
  const medianBin = Math.min(n - 1, Math.floor(((median - lo) / (hi - lo)) * n));
  // price: expected value discounted at a 45% a.a. required return over the median time (see pitch/model.py for the benchmark)
  const ev = p * award;
  const offer = round(ev / Math.pow(1.45, median / 12), 10);
  const peers = Math.round(lerp(1800, 9600, r()));
  return {
    cnj, court, defendant: def.name, claim, award, p: Math.round(p * 100), median,
    hist: hist.map((h) => h / max), medianBin, axis: [lo, hi],
    offer, shareLabel: '100%', pages: Math.round(lerp(90, 320, r())), peers,
    whyCourt: ` · ${Math.round(lerp(81, 93, r()))}% de procedência em causas iguais nesta vara nos últimos 3 anos.`,
    whyDefendant: ` · ${def.pay}; nunca deixou de pagar uma condenação deste tipo.`,
    whyPeers: ` · ${peers.toLocaleString('pt-BR')} processos com o mesmo pedido e o mesmo réu; o valor costuma sair em ${Math.round((award / claim) * 100)}% do pedido.`,
  };
}
