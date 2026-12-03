import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startFlow } from './flow.js';
import { analyse, EXAMPLES, formatCNJ, isCNJ } from './model.js';
import { parseCNJ, readCase, fromIndex, price, lookup, brl, fmtDate, SECTOR_PT } from './pricer.js';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- smooth scroll (one engine: Lenis) ---------- */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -60 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToEl = (el) => (lenis ? lenis.scrollTo(el, { offset: -40, duration: 1.4 }) : el.scrollIntoView({ behavior: 'smooth' }));

/* ---------- split headings word by word (accessible name kept) ---------- */
function split(el) {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(/\s+/).map((w) => `<span class="split-w" aria-hidden="true"><span>${w}</span></span>`).join(' ');
  return $$('.split-w > span', el);
}

/* ---------- hero flow ---------- */
startFlow(document.querySelector('[data-flow]'), document.querySelector('[data-hero-img]'), { reduce });

/* ---------- nav ---------- */
const nav = $('[data-nav]');
const navCheck = () => nav.classList.toggle('is-solid', scrollY > innerHeight * 0.8);
addEventListener('scroll', navCheck, { passive: true });
navCheck();

/* ---------- hero entrance ---------- */
const heroWords = split($('.hero__title'));
if (!reduce) {
  const tl = gsap.timeline({ delay: 0.15 });
  tl.from('.hero__img', { scale: 1.08, opacity: 0, duration: 2.2, ease: 'expo.out' }, 0)
    .from('.hero__flow', { opacity: 0, duration: 2, ease: 'power2.out' }, 1.2)
    .from('.hero__kicker', { y: 16, opacity: 0, duration: 0.8 }, 0.2)
    .from(heroWords, { yPercent: 110, duration: 1.1, stagger: 0.06, ease: 'expo.out' }, 0.3)
    .from('.hero__lead', { y: 20, opacity: 0 }, 0.85)
    .from('.cnj', { y: 20, opacity: 0 }, 1.0)
    .from('.hero__ticker', { opacity: 0, duration: 1.2 }, 1.2);
  gsap.from('.nav__in', { opacity: 0, duration: 1 , delay: 0.5});
}

/* ---------- section headings reveal ---------- */
$$('.h2[data-split]').forEach((h) => {
  const w = split(h);
  if (reduce) return;
  gsap.from(w, { yPercent: 110, duration: 1, stagger: 0.045, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 82%' } });
});

/* ---------- reveals ---------- */
if (!reduce) {
  $$('.plist li, .acc details, .sim__lead, .law__copy p, .law__copy .btn').forEach((el) =>
    gsap.from(el, { y: 26, opacity: 0, scrollTrigger: { trigger: el, start: 'top 88%' } }));
  gsap.from('.notif', { y: -40, opacity: 0, scale: 0.96, duration: 1, delay: 0.6, ease: 'expo.out', scrollTrigger: { trigger: '.promise__media', start: 'top 70%' } });
  $$('.promise__media').forEach((img) => {
    gsap.fromTo(img, { clipPath: 'inset(18% 10% 18% 10% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: img, start: 'top 80%' } });
  });
  gsap.from('.app', { y: 60, opacity: 0, duration: 1.2, scrollTrigger: { trigger: '.app', start: 'top 85%' } });
  gsap.from('.board', { y: 50, opacity: 0, duration: 1.2, scrollTrigger: { trigger: '.board', start: 'top 85%' } });
}

/* ---------- final: masked lines ---------- */
const ft = $('[data-mask]');
ft.setAttribute('aria-label', ft.textContent.replace(/\s+/g, ' ').trim());
ft.innerHTML = ft.innerHTML.split('<br>').map((l) => `<span class="mask-line" aria-hidden="true"><span>${l.trim()}</span></span>`).join('');
if (!reduce) gsap.from('.mask-line > span', { yPercent: 120, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: ft, start: 'top 78%' } });

/* ---------- story: pinned, scrubbed scenes ---------- */
const steps = $$('[data-step]');
const scenes = $$('[data-scene]');
const ring = $('[data-ring]');
const bars = $('[data-bars]');
const barH = [6, 12, 22, 38, 60, 82, 100, 88, 70, 52, 36, 24, 15, 9, 5];
bars.innerHTML = barH.map((h) => `<i style="height:${h}%"></i>`).join('');
let current = -1;
function setStep(i) {
  if (i === current) return;
  current = i;
  steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
  scenes.forEach((s, k) => s.classList.toggle('is-on', k === i));
  if (i === 2) {
    gsap.fromTo(ring, { strokeDashoffset: 314.16 }, { strokeDashoffset: 314.16 * (1 - 0.86), duration: 1.2, ease: 'expo.out' });
    gsap.fromTo($$('i', bars), { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.03, ease: 'power3.out' });
  }
  if (i === 3) gsap.fromTo('.ui-pix', { y: 20, opacity: 0 }, { y: 0, opacity: 1, delay: 0.5, duration: 0.7 });
}
setStep(0);
const mm = gsap.matchMedia();
mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
  ScrollTrigger.create({
    trigger: '.story', pin: '[data-story]', start: 'top top', end: '+=2400', scrub: 1, anticipatePin: 1,
    onUpdate: (st) => {
      gsap.set('[data-progress]', { scaleX: st.progress });
      setStep(Math.min(3, Math.floor(st.progress * 4)));
    },
  });
});
mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
  // no pin on phones: cycle the phone through the steps when it is on screen
  let k = 0, id;
  ScrollTrigger.create({
    trigger: '.hand', start: 'top 80%', end: 'bottom 10%',
    onToggle: (st) => {
      clearInterval(id);
      if (st.isActive) id = setInterval(() => { k = (k + 1) % 4; setStep(k); }, 2600);
    },
  });
  return () => clearInterval(id);
});

/* scale the 320px-wide app UI to the photographed screen */
const screenBox = document.querySelector('.hand__screen');
const fitScreen = () => screenBox && screenBox.style.setProperty('--s', screenBox.getBoundingClientRect().width / 250);
fitScreen();
addEventListener('resize', fitScreen);
document.querySelector('.hand__img').addEventListener('load', fitScreen);

/* ---------- CNJ inputs ---------- */
$$('[data-cnj-input]').forEach((inp) => inp.addEventListener('input', () => {
  const pos = inp.value.length;
  inp.value = formatCNJ(inp.value);
  if (pos === inp.value.length) inp.setSelectionRange(pos, pos);
}));

/* ---------- live app: the real pricer (DJEN read in the browser + measured curves) ---------- */
const result = $('[data-result]');
let DATA = null, INDEX = null;
const loadData = () => DATA || (DATA = fetch('./motor/pricer-data.json').then((r) => r.json()));
const loadIndex = () => INDEX || (INDEX = fetch('./motor/pricer-index.json').then((r) => r.json()));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SECTOR_TITLE = { airline: 'Contra companhia aérea', bank: 'Contra banco', utility: 'Contra distribuidora', telecom: 'Contra operadora', retail: 'Contra varejista' };

// three real won cases from the sample (no process number shown), priced as if two weeks after the ruling
let SAMPLES = null;
async function samples() {
  if (SAMPLES) return SAMPLES;
  const I = await loadIndex();
  const keys = Object.keys(I).sort();
  SAMPLES = ['airline', 'bank', 'utility'].map((s) => {
    const k = keys.find((k) => { const f = I[k]; return f.s === s && f.tl && !f.p && f.a >= 2500 && f.a <= 9000 && f.o === 'win'; });
    return k && I[k];
  }).filter(Boolean);
  return SAMPLES;
}
const sampleRow = (f, i) => `
      <li><button type="button" data-sample="${i}">
        <span class="pick__case"><b>${SECTOR_TITLE[f.s]}</b><small>${esc(f.b)}</small></span>
        <span class="pick__place">Juizado Cível, ${esc(f.c)}</span>
        <span class="pick__stage is-won">Sentença favorável</span>
        <code><span class="kind kind--real">dado real · 2026</span></code>
        <em>Simular →</em>
      </button></li>`;
const fakeRow = (e, i) => `
      <li><button type="button" data-ex="${i}">
        <span class="pick__case"><b>${e.title}</b><small>${e.against}</small></span>
        <span class="pick__place">${e.place}</span>
        <span class="pick__stage${e.won ? ' is-won' : ''}">${e.stage}</span>
        <code><span class="kind">simulação · 2035</span></code>
        <em>Simular →</em>
      </button></li>`;
const emptyHTML = (S = []) => `
  <div class="pick">
    <h3 class="pick__h">Ou escolha um caso</h3>
    <ul class="pick__rows">${S.map(sampleRow).join('')}${EXAMPLES.map(fakeRow).join('')}</ul>
  </div>
  <dl class="ghost" aria-hidden="true">
    <div><dt>Proposta</dt><dd>R$ —</dd></div>
    <div><dt>Chance de êxito</dt><dd>— %</dd></div>
    <div><dt>Pagamento esperado</dt><dd>— meses</dd></div>
    <div><dt>Valor provável</dt><dd>R$ —</dd></div>
  </dl>`;
result.innerHTML = emptyHTML();
samples().then((S) => { if (result.querySelector('.pick')) result.innerHTML = emptyHTML(S); }).catch(() => {});
const appInput = $('#cnj2');
let running = null;

function render(c, r, hit) {
  const src = hit.source === 'live' ? `Processo lido agora no Diário de Justiça (${hit.items.length} publicações)`
    : hit.source === 'index' ? 'Processo da nossa amostra do Diário de Justiça' : `Caso real da amostra, calculado como no dia ${fmtDate(hit.asOf)}, duas semanas após a sentença`;
  const more = `<p class="res__more">${esc(src)}; curvas medidas em 2024 a 2026. <a href="./motor.html">Como o número sai</a><button type="button" data-reset>Voltar</button></p>`;
  if (r.stop) {
    result.innerHTML = `<div class="res"><div class="card why"><p class="ui-label">Não compramos este processo</p><p class="stopmsg">${esc(r.stop)}</p>
      <p class="ui-label" style="margin-top:10px">${esc([c.court, c.unit, c.brand].filter(Boolean).join(' · '))}</p></div></div>${more}`;
    return;
  }
  const n = r.curve.length - 1;
  const dens = Array.from({ length: n }, (_, i) => Math.max(0, r.curve[i] - r.curve[i + 1]));
  const max = Math.max(...dens, 1e-9);
  const medBin = Math.max(0, Math.min(n - 1, Math.round((r.medianMonths || 1) - r.lead) - 1));
  const hist = dens.map((h, i) => `<i class="${i === medBin ? 'med' : ''}" style="height:${Math.max(4, (h / max) * 100)}%"></i>`).join('');
  const who = `${c.brand} · ${SECTOR_PT[c.sector]}`;
  result.innerHTML = `
  <div class="res">
    <div class="card card--offer">
      <div><p class="ui-label">Proposta pelo crédito, hoje <span class="kind kind--real">dado real · 2026</span></p><p class="big" data-count="${r.offer}">${brl(0)}</p></div>
      <button class="btn btn--accent" type="button" data-accept>Aceitar e receber por Pix</button>
    </div>
    <div class="card"><p class="ui-label">${r.won ? 'Chance de manter a vitória' : 'Chance de êxito'}</p><p class="big"><span data-count-pct="${Math.round(r.p * 100)}">0</span><small>%</small></p><div class="bar-meter"><span data-meter="${Math.round(r.p * 100)}"></span></div></div>
    <div class="card"><p class="ui-label">${r.won && c.ruling.award ? 'Condenação na sentença' : 'Valor provável da condenação'}</p><p class="big" data-count="${r.award}">${brl(0)}</p>${c.claim ? `<p class="ui-label" style="margin-top:10px">pedido: ${brl(c.claim)}</p>` : ''}</div>
    <div class="card"><p class="ui-label">Quando o dinheiro deve cair</p><div class="hist">${hist}</div><div class="axis"><span>${Math.round(r.lead)} m</span><span>mediana ${r.medianMonths ? Math.round(r.medianMonths) : '—'} m</span><span>${Math.round(n + r.lead)} m</span></div></div>
    <div class="card why"><p class="ui-label">Por que esse número</p><ul>
      ${r.factors.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}
      <li><b>Réu</b>${esc(who)}${c.unit ? ', ' + esc(c.unit) : ''}</li>
    </ul></div>
  </div>${more}`;
  if (reduce) {
    $$('[data-count]', result).forEach((el) => (el.textContent = brl(+el.dataset.count)));
    $$('[data-count-pct]', result).forEach((el) => (el.textContent = el.dataset.countPct));
    $$('[data-meter]', result).forEach((el) => (el.style.transform = `scaleX(${el.dataset.meter / 100})`));
    return;
  }
  gsap.from($$('.card', result), { y: 24, opacity: 0, duration: 0.8, stagger: 0.07 });
  $$('[data-count]', result).forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'expo.out', onUpdate: () => (el.textContent = brl(o.v)) });
  });
  $$('[data-count-pct]', result).forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.countPct, duration: 1.4, ease: 'expo.out', onUpdate: () => (el.textContent = Math.round(o.v)) });
  });
  $$('[data-meter]', result).forEach((el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: el.dataset.meter / 100, duration: 1.4, ease: 'expo.out' }));
  gsap.from($$('.hist i', result), { scaleY: 0, duration: 0.9, stagger: 0.02, ease: 'power3.out' });
}

function scan(lines) {
  result.innerHTML = `<ul class="scan">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
  const items = $$('.scan li', result);
  if (reduce) { items.forEach((li) => { li.style.opacity = 1; li.classList.add('done'); }); return Promise.resolve(); }
  return new Promise((done) => {
    running = gsap.timeline({ onComplete: done });
    items.forEach((li, i) => running.to(li, { opacity: 1, duration: 0.3 }, i * 0.4).call(() => li.classList.add('done'), null, i * 0.4 + 0.35));
    running.to({}, { duration: 0.3 });
  });
}

async function run(value) {
  if (running) running.kill();
  const v = parseCNJ(value);
  if (!v.ok) {
    result.innerHTML = `<div class="res"><div class="card why"><p class="ui-label">Confira o número</p><p class="stopmsg">${esc(v.why)}</p></div></div><p class="res__more"><button type="button" data-reset>Voltar</button></p>`;
    return;
  }
  const work = Promise.all([loadData(), lookup(v.digits, { index: loadIndex })]);
  await scan([`Consultando o Diário de Justiça (${v.court})`, 'Lendo as publicações do processo', 'Identificando sentença, réu e valor', 'Aplicando a curva de pagamento do setor', 'Montando a proposta']);
  try {
    const [D, hit] = await work;
    if (hit.source === 'none') {
      result.innerHTML = `<div class="res"><div class="card why"><p class="ui-label">Não conseguimos consultar o Diário agora</p><p class="stopmsg">${hit.error === 'rate' ? 'O Diário limita 20 consultas por minuto. Tente de novo em instantes.' : 'O Diário de Justiça só responde a conexões do Brasil, e este processo não está na nossa amostra.'}</p></div></div><p class="res__more"><button type="button" data-reset>Voltar</button></p>`;
      return;
    }
    if (hit.source === 'live' && !hit.items.length) {
      result.innerHTML = `<div class="res"><div class="card why"><p class="ui-label">Nada publicado</p><p class="stopmsg">O Diário de Justiça não tem publicações para este número. Processos que correm só em sistemas locais não aparecem nele.</p></div></div><p class="res__more"><button type="button" data-reset>Voltar</button></p>`;
      return;
    }
    const c = hit.source === 'live' ? readCase(hit.items) : fromIndex(hit.entry);
    render(c, price(c, D), hit);
  } catch (err) {
    result.innerHTML = `<div class="res"><div class="card why"><p class="ui-label">Algo falhou</p><p class="stopmsg">${esc(err.message)}</p></div></div>`;
  }
}


function renderFake(a) {
  const hist = a.hist.map((h, i) => `<i class="${i === a.medianBin ? 'med' : ''}" style="height:${Math.max(4, h * 100)}%"></i>`).join('');
  result.innerHTML = `
  <div class="res">
    <div class="card card--offer">
      <div><p class="ui-label">Proposta para ${a.shareLabel} do crédito <span class="kind">simulação · 2035</span></p><p class="big" data-count="${a.offer}">${brl(0)}</p></div>
      <button class="btn btn--accent" type="button" data-accept>Aceitar e receber por Pix</button>
    </div>
    <div class="card"><p class="ui-label">Chance de êxito</p><p class="big"><span data-count-pct="${a.p}">0</span><small>%</small></p><div class="bar-meter"><span data-meter="${a.p}"></span></div></div>
    <div class="card"><p class="ui-label">Valor provável da condenação</p><p class="big" data-count="${a.award}">${brl(0)}</p><p class="ui-label" style="margin-top:10px">pedido: ${brl(a.claim)}</p></div>
    <div class="card"><p class="ui-label">Quando o dinheiro deve cair</p><div class="hist">${hist}</div><div class="axis"><span>${a.axis[0]} m</span><span>mediana ${a.median} m</span><span>${a.axis[1]} m</span></div></div>
    <div class="card why"><p class="ui-label">Por que esse número</p><ul>
      <li><b>${a.court}</b>${a.whyCourt}</li>
      <li><b>${a.defendant}</b>${a.whyDefendant}</li>
      <li><b>Causas parecidas</b>${a.whyPeers}</li>
    </ul></div>
  </div>
  <p class="res__more">Exemplo fictício da PayLaw em 2035, para mostrar o produto. Digite um número real para ver o cálculo com dados de verdade.<button type="button" data-reset>Voltar</button></p>`;
  if (reduce) {
    $$('[data-count]', result).forEach((el) => (el.textContent = brl(+el.dataset.count)));
    $$('[data-count-pct]', result).forEach((el) => (el.textContent = el.dataset.countPct));
    $$('[data-meter]', result).forEach((el) => (el.style.transform = `scaleX(${el.dataset.meter / 100})`));
    return;
  }
  gsap.from($$('.card', result), { y: 24, opacity: 0, duration: 0.8, stagger: 0.07 });
  $$('[data-count]', result).forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'expo.out', onUpdate: () => (el.textContent = brl(o.v)) });
  });
  $$('[data-count-pct]', result).forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.countPct, duration: 1.4, ease: 'expo.out', onUpdate: () => (el.textContent = Math.round(o.v)) });
  });
  $$('[data-meter]', result).forEach((el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: el.dataset.meter / 100, duration: 1.4, ease: 'expo.out' }));
  gsap.from($$('.hist i', result), { scaleY: 0, duration: 0.9, stagger: 0.025, ease: 'power3.out' });
}

function runFake(cnj) {
  if (running) running.kill();
  const a = analyse(cnj);
  scan([`Buscando autos no ${a.court}`, `Lendo ${a.pages} páginas`, `Comparando com ${a.peers.toLocaleString('pt-BR')} causas parecidas`, 'Medindo prazo de pagamento do réu', 'Montando a proposta']).then(() => renderFake(a));
}

async function runSample(i) {
  if (running) running.kill();
  const [D, S] = await Promise.all([loadData(), samples()]);
  const f = S[i]; if (!f) return;
  await scan(['Abrindo um caso real da amostra', 'Lendo a sentença', 'Aplicando a curva de pagamento do setor', 'Montando a proposta']);
  const asOf = new Date(new Date(f.d).getTime() + 15 * 864e5).toISOString().slice(0, 10);
  const c = fromIndex(f);
  render(c, price(c, D, asOf), { source: 'sample', asOf });
}

result.addEventListener('click', (e) => {
  if (e.target.closest('[data-reset]')) {
    if (running) running.kill();
    appInput.value = '';
    result.innerHTML = emptyHTML(SAMPLES || []);
    if (!reduce) gsap.from($$('.pick__rows li, .ghost > div', result), { y: 12, opacity: 0, duration: 0.6, stagger: 0.05 });
    return;
  }
  const b = e.target.closest('[data-sample]');
  if (b) { appInput.value = ''; runSample(+b.dataset.sample); return; }
  const x = e.target.closest('[data-ex]');
  if (x) { appInput.value = EXAMPLES[x.dataset.ex].cnj; runFake(EXAMPLES[x.dataset.ex].cnj); }
});
$('[data-app-form]').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!isCNJ(appInput.value)) { appInput.focus(); gsap.fromTo(appInput, { x: -6 }, { x: 0, duration: 0.4, ease: 'elastic.out(1,0.3)' }); return; }
  run(appInput.value);
});
result.addEventListener('click', (e) => {
  const b = e.target.closest('[data-accept]');
  if (!b) return;
  b.textContent = 'Pix enviado ✓';
  b.style.background = 'var(--money)';
  b.disabled = true;
});

/* hero form → live app */
const heroForm = $('[data-cnj-form]');
const heroInput = $('#cnj');
heroForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!isCNJ(heroInput.value)) {
    heroForm.classList.remove('is-shake'); void heroForm.offsetWidth; heroForm.classList.add('is-shake');
    heroInput.focus();
    return;
  }
  appInput.value = heroInput.value;
  scrollToEl($('#proposta'));
  setTimeout(() => run(heroInput.value), 900);
});
$('[data-example]').addEventListener('click', () => {
  scrollToEl($('#proposta'));
  setTimeout(() => runSample(0), 900);
});
// arriving with ?cnj= (old links to the separate pricer page)
const qcnj = new URLSearchParams(location.search).get('cnj');
if (qcnj) { appInput.value = formatCNJ(qcnj); setTimeout(() => { scrollToEl($('#proposta')); run(qcnj); }, 600); }
/* ---------- lawyers board: live rows ---------- */
const board = $('[data-board]');
const rows = [
  ['0812044-31.2034.8.19.0001', 'Banco', '91%', '11 m', 'ok', 'Adiantado'],
  ['1042318-77.2034.8.26.0100', 'Aérea', '86%', '13 m', 'new', 'Proposta pronta'],
  ['5003927-08.2035.8.13.0024', 'Operadora', '78%', '16 m', '', 'Em análise'],
  ['0700215-64.2034.8.05.0001', 'Varejo', '82%', '9 m', 'ok', 'Adiantado'],
  ['1000981-12.2035.8.26.0002', 'Aérea', '89%', '12 m', 'new', 'Proposta pronta'],
];
const rowHTML = (r) => `<tr><td class="mono">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="tag ${r[4] ? 'tag--' + r[4] : ''}">${r[5]}</span></td></tr>`;
board.innerHTML = rows.map(rowHTML).join('');
if (!reduce) {
  let n = 0;
  ScrollTrigger.create({
    trigger: '.board', start: 'top 80%', end: 'bottom 10%',
    onToggle: (st) => {
      clearInterval(board._t);
      if (!st.isActive) return;
      board._t = setInterval(() => {
        const trs = $$('tr', board);
        const tr = trs[n % trs.length];
        const tag = $('.tag', tr);
        if (tag.textContent === 'Em análise') { tag.className = 'tag tag--new'; tag.textContent = 'Proposta pronta'; }
        else if (tag.textContent === 'Proposta pronta') { tag.className = 'tag tag--ok'; tag.textContent = 'Adiantado'; }
        else { tag.className = 'tag'; tag.textContent = 'Em análise'; }
        tr.classList.remove('flash'); void tr.offsetWidth; tr.classList.add('flash');
        n += 2;
      }, 3200);
    },
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
