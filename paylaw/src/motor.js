import { parseCNJ, readCase, fromIndex, price, lookup, brl, pct, fmtDate, SECTOR_PT } from './pricer.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let D = null, IDX = null;
const data = () => D || (D = fetch('./motor/pricer-data.json').then((r) => r.json()));
const index = () => IDX || (IDX = fetch('./motor/pricer-index.json').then((r) => r.json()));

// mask as the user types
$('#cnj').addEventListener('input', (e) => {
  const d = e.target.value.replace(/\D/g, '').slice(0, 20);
  const p = [d.slice(0, 7), d.slice(7, 9), d.slice(9, 13), d.slice(13, 14), d.slice(14, 16), d.slice(16, 20)];
  e.target.value = p[0] + (p[1] ? '-' + p[1] : '') + (p[2] ? '.' + p[2] : '') + (p[3] ? '.' + p[3] : '') + (p[4] ? '.' + p[4] : '') + (p[5] ? '.' + p[5] : '');
});

const show = (html) => { const r = $('#result'); r.innerHTML = html; r.hidden = false; };

$('#ask').addEventListener('submit', async (e) => {
  e.preventDefault();
  const v = parseCNJ($('#cnj').value);
  if (!v.ok) return show(`<p class="stop">${esc(v.why)}</p>`);
  $('#go').disabled = true;
  show('<p><span class="spin" aria-hidden="true"></span>Lendo as publicações no Diário de Justiça…</p>');
  try {
    const [Dv, hit] = await Promise.all([data(), lookup(v.digits, { index })]);
    if (hit.source === 'none') return show(`<p class="stop">Não conseguimos consultar o Diário agora${hit.error === 'rate' ? ' (limite de 20 consultas por minuto)' : ''}, e este processo não está no índice da amostra.<small>A API do Diário só responde a conexões do Brasil. Fora do país, teste com "Ver um caso da amostra".</small></p>`);
    if (hit.source === 'live' && !hit.items.length) return show('<p class="stop">O Diário não tem publicações para este número.<small>Processos que correm só em sistemas locais, ou anteriores à adesão do tribunal ao Diário nacional, não aparecem.</small></p>');
    const c = hit.source === 'live' ? readCase(hit.items) : fromIndex(hit.entry);
    render(c, price(c, Dv), hit, Dv);
  } catch (err) {
    show(`<p class="stop">Algo falhou ao ler o processo.<small>${esc(err.message)}</small></p>`);
  } finally { $('#go').disabled = false; }
});

// a case from the sample, priced as if it were two weeks after the ruling (no process number shown)
$('#example').addEventListener('click', async () => {
  const [Dv, I] = await Promise.all([data(), index()]);
  const pool = Object.values(I).filter((f) => f.a && f.tl && !f.p && (f.s === 'airline' || f.s === 'bank'));
  const f = pool[Math.floor(Math.random() * pool.length)];
  const c = fromIndex(f);
  const asOf = new Date(new Date(f.d).getTime() + 15 * 864e5).toISOString().slice(0, 10);
  render(c, price(c, Dv, asOf), { source: 'example', asOf }, Dv);
});

function render(c, r, hit, Dv) {
  const badge = hit.source === 'live'
    ? `<span class="src">Consulta ao vivo no Diário · ${hit.items.length} publicações</span>`
    : hit.source === 'index' ? '<span class="src idx">Índice da amostra (o Diário não respondeu)</span>'
    : `<span class="src idx">Caso real da amostra, precificado como em ${fmtDate(hit.asOf)}</span>`;
  const who = c.brand ? `${esc(c.brand)} (${SECTOR_PT[c.sector]})` : 'réu não identificado';
  if (r.stop) return show(`${badge}<p class="stop">${esc(r.stop)}<small>${esc(c.court || '')}${c.unit ? ' · ' + esc(c.unit) : ''}${c.brand ? ' · réu: ' + who : ''}</small></p>${pubs(c)}`);
  show(`${badge}
  <div class="res">
    <div class="offer">
      <small>Oferta hoje, por Pix</small>
      <p class="big">${brl(r.offer)}</p>
      <p class="sub">pelo crédito de ${brl(r.award)} contra ${who}, ${esc(c.court)}</p>
      <div class="kv">
        <div><b>${pct(r.p)}</b><span>${r.won ? 'chance de manter a vitória' : 'chance de ganhar'}</span></div>
        <div><b>${r.medianMonths ? Math.round(r.medianMonths) + ' meses' : '—'}</b><span>metade de quem recebe, recebe até aí</span></div>
        <div><b>${pct(r.residual)}</b><span>sem pagamento registrado em 3 anos (setor)</span></div>
      </div>
    </div>
    <div>
      <div class="fig" id="fig" role="img" aria-label="Chance de já ter recebido, mês a mês"></div>
      <p class="cap">Chance de já ter recebido, mês a mês, para ${r.curveKey === 'large' ? 'grandes empresas' : SECTOR_PT[r.curveKey]} (Kaplan-Meier, ${Dv.curve_cases[r.curveKey]} casos acompanhados).</p>
    </div>
  </div>
  <ul class="factors">${r.factors.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ul>
  ${c.ruling?.excerpt ? `<p class="excerpt">“…${esc(c.ruling.excerpt.trim())}…”</p>` : ''}
  ${pubs(c)}`);
  drawCurve(r);
}

function pubs(c) {
  if (!c.list || !c.list.length) return '';
  return `<details><summary>As ${c.list.length} publicações lidas</summary><div class="pubs"><table><tr><th>Data</th><th>Tipo</th><th>Órgão</th></tr>${
    c.list.map((p) => `<tr><td>${fmtDate(p.date)}</td><td>${esc(p.doc)}${p.cls ? ' · ' + esc(p.cls.toLowerCase()) : ''}</td><td>${esc(p.unit)}</td></tr>`).join('')}</table></div></details>`;
}

function drawCurve(r) {
  const box = $('#fig');
  const draw = () => {
    const W = box.clientWidth, Hh = box.clientHeight, L = 40, R = 12, T = 12, B = 30;
    const n = r.curve.length - 1, x = (i) => L + (i / Math.max(1, n)) * (W - L - R), y = (v) => T + (1 - v) * (Hh - T - B);
    const pts = r.curve.map((s, i) => `${x(i).toFixed(1)},${y(1 - s).toFixed(1)}`);
    const area = `M${x(0)},${y(0)} L${pts.join(' L')} L${x(n)},${y(0)} Z`;
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#ebe9e3"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v * 100}%</text>`).join('');
    const xt = Array.from({ length: n + 1 }, (_, i) => i).filter((i) => i % (W < 520 ? 12 : 6) === 0 || i === n)
      .map((i) => `<text x="${x(i)}" y="${Hh - 8}" text-anchor="middle">${i + r.lead > 0 ? Math.round(i + r.lead) : 0}</text>`).join('');
    const last = 1 - r.curve[n];
    box.innerHTML = `<svg viewBox="0 0 ${W} ${Hh}">${ticks}<path d="${area}" fill="#e3e9ff"/><polyline points="${pts.join(' ')}" fill="none" stroke="#2f5bff" stroke-width="2.5"/>${xt}
      <text class="lab" x="${x(n) - 4}" y="${y(last) - 8}" text-anchor="end">${Math.round(last * 100)}% em ${n} meses</text>
      <text x="${W - R}" y="${Hh - 8}" text-anchor="end" dx="0" dy="0"></text></svg>`;
  };
  draw();
  new ResizeObserver(draw).observe(box);
}

// method and premises, from the data file
data().then((Dv) => {
  const P = Dv.premises;
  $('#fine').innerHTML = `<p><b>Fontes.</b> Taxas de vitória e valores: ${esc(Dv.sources.rates)}. Prazos: ${esc(Dv.sources.curves)}.</p>
  <p><b>Premissas que não são medidas.</b> ${Math.round(P.reversal_if_appealed * 100)}% dos recursos revertem ou reduzem a condenação; dos casos sem pagamento registrado após 36 meses, ${Math.round(P.unregistered_paid * 100)}% são tratados como pagos fora do Diário ${P.unregistered_lag} meses depois e o resto como perda; retorno exigido de ${Math.round(P.hurdle * 100)}% ao ano.</p>
  <p><b>Limites.</b> Lê só o que é publicado no Diário. Em 2024, São Paulo e Rio quase não publicavam nele, então as curvas pesam mais outros estados. A oferta é indicativa e não é proposta de compra.</p>`;
});
