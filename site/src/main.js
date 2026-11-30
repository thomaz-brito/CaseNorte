import './page.css';
import { p256 } from '@noble/curves/nist.js';
import { ml_kem768 } from '@noble/post-quantum/ml-kem.js';
import { hmac } from '@noble/hashes/hmac.js';
import { hkdf } from '@noble/hashes/hkdf.js';
import { sha256 } from '@noble/hashes/sha2.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const enc = new TextEncoder();
const NS = 'http://www.w3.org/2000/svg';

const hex = (u8, max = 24) => {
  const h = [...u8.slice(0, max)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return u8.length > max ? `${h}… (${u8.length} B)` : h;
};
const concat = (...arrs) => {
  const out = new Uint8Array(arrs.reduce((n, a) => n + a.length, 0));
  let o = 0; for (const a of arrs) { out.set(a, o); o += a.length; }
  return out;
};
const rand = (n) => crypto.getRandomValues(new Uint8Array(n));
const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const sleep = (ms) => new Promise((r) => setTimeout(r, reduced() ? 0 : ms));

async function wrap(kek, data) {
  const k = await crypto.subtle.importKey('raw', kek, 'AES-GCM', false, ['encrypt']);
  const iv = rand(12);
  return { iv, ct: new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, data)) };
}
async function unwrap(kek, { iv, ct }) {
  const k = await crypto.subtle.importKey('raw', kek, 'AES-GCM', false, ['decrypt']);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, ct));
}

// A GOOSE-like trip frame: IEC 61850-8-1 field names, encoding simplified.
function tripFrame(stNum) {
  const fields = {
    gocbRef: 'SE_138kV/LLN0$GO$TripGCB', datSet: 'SE_138kV/LLN0$TripDS', goID: 'BAY04_PTRC',
    t: '2035-03-14T03:12:08.417Z', stNum, sqNum: 0, test: false, confRev: 7,
    allData: { 'PTRC1.Tr.general': true, 'XCBR1.Pos.ctlVal': 'off' },
  };
  return { fields, bytes: enc.encode(JSON.stringify(fields)) };
}
const mac = (key, bytes) => hmac(sha256, key, bytes).slice(0, 16);

/* ---------------- the substation drawing: wide on a desktop, tall on a phone ---------------- */
const LAYOUTS = {
  wide: {
    vb: [760, 330],
    nodes: {
      control: [20, 116, 96, 64, 'Control', 'centre'],
      wan: [150, 128, 96, 40, 'WAN', '', 'pill'],
      module: [282, 110, 120, 76, 'RAIZ', 'ML-KEM-768'],
      relay: [440, 116, 104, 64, 'Relay', '2016, RSA root'],
      breaker: [584, 128, 52, 40, '', ''],
      attacker: [138, 246, 118, 56, 'Attacker', 'recording'],
    },
    wires: ['M116 148H150', 'M246 148H282', 'M402 148H440', 'M544 148H584', 'M636 148H700V226', 'M197 246V168'],
    town: [652, 226],
    breakerLabel: [610, 192],
    stops: { control: [116, 148], wan: [198, 148], module: [342, 148], relay: [492, 148], atk: [197, 246], atkUp: [197, 148] },
  },
  tall: {
    vb: [360, 560],
    nodes: {
      control: [126, 12, 108, 56, 'Control', 'centre'],
      wan: [132, 100, 96, 40, 'WAN', '', 'pill'],
      module: [120, 172, 120, 70, 'RAIZ', 'ML-KEM-768'],
      relay: [124, 274, 112, 60, 'Relay', '2016, RSA root'],
      breaker: [154, 366, 52, 40, '', ''],
      attacker: [8, 96, 104, 50, 'Attacker', 'recording'],
    },
    wires: ['M180 68V100', 'M180 140V172', 'M180 242V274', 'M180 334V366', 'M180 406V448', 'M112 120H132'],
    town: [126, 448],
    breakerLabel: [270, 392],
    stops: { control: [180, 68], wan: [180, 120], module: [180, 207], relay: [180, 304], atk: [112, 120], atkUp: [180, 120] },
  },
};

function el(tag, attrs = {}, parent) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
}

function drawStage(host, L) {
  host.textContent = '';
  const [W, H] = L.vb;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sub', 'aria-hidden': 'true' }, host);
  const g = el('g', { class: 'sub__wires' }, svg);
  L.wires.forEach((d, i) => el('path', { d, class: i === L.wires.length - 1 ? 'sub__tap' : '' }, g));
  const ref = {};
  for (const [id, [x, y, w, h, a, b, shape]] of Object.entries(L.nodes)) {
    const n = el('g', { class: `sub__node sub__${id}` }, svg);
    if (id === 'module') {
      el('rect', { x, y, width: w, height: h, rx: 8, class: 'sub__slot' }, n);
      el('text', { x: x + w / 2, y: y + h / 2 + 4, class: 'sub__slot-t' }, n).textContent = 'no module';
    }
    const body = el('g', { class: id === 'module' ? 'sub__mod' : '' }, n);
    el('rect', { x, y, width: w, height: h, rx: shape === 'pill' ? h / 2 : 6 }, body);
    if (id === 'breaker') {
      ref.arm = el('path', { d: `M${x + 10} ${y + h / 2}H${x + w - 10}`, class: 'sub__arm', style: `transform-origin:${x + 10}px ${y + h / 2}px` }, body);
    } else {
      el('text', { x: x + w / 2, y: y + h / 2 + (b ? -2 : 5), class: 'sub__t' }, body).textContent = a;
      if (b) ref[`${id}Sub`] = Object.assign(el('text', { x: x + w / 2, y: y + h / 2 + 15, class: 'sub__s' }, body), { textContent: b });
    }
    ref[id] = n;
  }
  const [tx, ty] = L.town;
  const town = el('g', { class: 'sub__town' }, svg);
  [[0, 10, 26, 32], [30, 0, 22, 42], [56, 14, 28, 28]].forEach(([x, y, w, h]) => el('rect', { x: tx + x, y: ty + y, width: w, height: h }, town));
  [[6, 18], [14, 30], [36, 8], [42, 22], [62, 22], [72, 22]].forEach(([x, y]) => el('rect', { x: tx + x, y: ty + y, width: 5, height: 5, class: 'sub__win' }, town));
  ref.town = town;
  const [bx, by] = L.breakerLabel;
  el('text', { x: bx, y: by, class: 'sub__s' }, svg).textContent = 'breaker 52-1';
  ref.pkt = el('circle', { r: 7, class: 'sub__pkt', opacity: 0 }, svg);
  return ref;
}

/* ---------------- attack demo ---------------- */
function attackDemo() {
  const root = $('#attack-demo');
  if (!root) return;
  const host = $('#stage');
  const logEl = $('#log');
  const verdict = $('#verdict');
  const steps = $$('.demo__step', root);
  const mq = matchMedia('(max-width: 639px)');
  let L, ref, mode = 'classical', st = {}, busy = false;
  const t0 = performance.now();

  const log = (html) => {
    const t = ((performance.now() - t0) / 1000).toFixed(2).padStart(6, ' ');
    logEl.insertAdjacentHTML('beforeend', `<span class="lg-t">${t}s</span>  ${html}\n`);
    logEl.scrollTop = logEl.scrollHeight;
  };
  const setStep = (i) => steps.forEach((b, j) => {
    b.disabled = j > i;
    b.classList.toggle('is-next', j === i);
    b.classList.toggle('is-done', j < i);
  });
  const paint = () => {
    const raiz = mode === 'raiz';
    host.classList.toggle('is-raiz', raiz);
    ref.moduleSub && (ref.moduleSub.textContent = 'ML-KEM-768');
    $('.sub__attacker .sub__s', host).textContent = st.atk || 'recording';
    host.classList.toggle('is-armed', !!st.armed);
    host.classList.toggle('is-tripped', !!st.tripped);
  };
  const render = () => { L = LAYOUTS[mq.matches ? 'tall' : 'wide']; ref = drawStage(host, L); paint(); };

  function reset(quiet) {
    st = { step: 0 };
    logEl.textContent = '';
    verdict.textContent = 'Press step 1 to start.';
    verdict.className = 'demo__verdict';
    setStep(0);
    paint();
    if (!quiet) log(mode === 'raiz'
      ? '<span class="lg-k">scenario</span> 2035: a Raiz module handles key exchange for the 2016 relay'
      : '<span class="lg-k">scenario</span> 2034: the relay receives its group key over classical ECDH');
  }

  async function fly(names, bad) {
    const pts = names.map((n) => L.stops[n]);
    const p = ref.pkt;
    p.classList.toggle('is-bad', !!bad);
    p.setAttribute('opacity', 1);
    const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
    const total = seg.reduce((a, b) => a + b, 0);
    const dur = reduced() ? 1 : 900;
    const start = performance.now();
    await new Promise((res) => {
      const tick = (now) => {
        let d = Math.min(1, (now - start) / dur) * total, i = 0;
        while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
        const f = seg[i] ? d / seg[i] : 1;
        p.setAttribute('cx', pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f);
        p.setAttribute('cy', pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f);
        if (now - start < dur) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
  }

  const actions = [
    async () => {
      const raiz = mode === 'raiz';
      const gcks = p256.utils.randomSecretKey(), dev = p256.utils.randomSecretKey();
      const gcksPub = p256.getPublicKey(gcks), devPub = p256.getPublicKey(dev);
      const ecdh = p256.getSharedSecret(gcks, devPub).slice(1);
      st.transcript = { gcksPub, devPub };
      let ikm = ecdh, label = 'ECDH';
      if (raiz) {
        const kp = ml_kem768.keygen();
        const { cipherText, sharedSecret } = ml_kem768.encapsulate(kp.publicKey);
        Object.assign(st.transcript, { kemPub: kp.publicKey, kemCt: cipherText });
        ikm = concat(ecdh, sharedSecret); label = 'ECDH + ML-KEM-768';
      }
      st.ecdh = ecdh;
      st.groupKey = rand(32);
      st.wrapped = await wrap(hkdf(sha256, ikm, undefined, enc.encode('raiz kek'), 32), st.groupKey);
      await fly(['control', 'wan', raiz ? 'module' : 'relay']);
      ref.pkt.setAttribute('opacity', 0);
      log(`key server → ${raiz ? 'module' : 'relay'}, public key ${hex(gcksPub, 10)}`);
      if (raiz) log(`ML-KEM-768 public key ${st.transcript.kemPub.length} B, ciphertext ${st.transcript.kemCt.length} B`);
      log(`key-encryption key = HKDF(${label}); group key wrapped with AES-GCM ${hex(st.wrapped.ct, 12)}`);
      log('<span class="lg-g">bus live</span>: each trip frame now carries HMAC-SHA256 under the group key');
    },
    async () => {
      st.armed = true; st.atk = 'stored'; paint();
      const n = Object.values(st.transcript).reduce((a, b) => a + b.length, 0) + st.wrapped.ct.length + 12;
      log(`<span class="lg-b">attacker</span> copies the exchange off the WAN: ${n.toLocaleString('en-US')} bytes, public by design`);
      log('nothing readable yet; stored to decrypt later');
    },
    async () => {
      st.atk = 'quantum'; paint();
      log('<span class="lg-k">simulated</span> a quantum computer runs Shor on the recorded P-256 keys');
      log(`<span class="lg-b">attacker</span> recovers the ECDH secret ${hex(st.ecdh, 10)}`);
      let ikm = st.ecdh;
      if (mode === 'raiz') { ikm = concat(st.ecdh, rand(32)); log('ML-KEM-768 half: no known quantum attack, so the attacker guesses'); }
      try {
        st.atkKey = await unwrap(hkdf(sha256, ikm, undefined, enc.encode('raiz kek'), 32), st.wrapped);
        log(`<span class="lg-b">AES-GCM unwrap succeeds</span>: the attacker holds the group key ${hex(st.atkKey, 10)}`);
      } catch {
        st.atkKey = rand(32);
        log('<span class="lg-g">AES-GCM unwrap fails</span>, tag mismatch: the group key stays secret');
      }
    },
    async () => {
      const { fields, bytes } = tripFrame(4182);
      st.frame = bytes; st.tag = mac(st.atkKey, bytes);
      log(`forged frame ${fields.goID}, stNum ${fields.stNum}, PTRC1.Tr.general = <span class="lg-b">true</span>`);
      log(`${bytes.length} B payload, forged MAC ${hex(st.tag, 16)}`);
    },
    async () => {
      const raiz = mode === 'raiz';
      await fly(['atk', 'atkUp', raiz ? 'module' : 'relay'], true);
      const expect = mac(st.groupKey, st.frame);
      const ok = eq(expect, st.tag);
      const N = 2000, t = performance.now();
      for (let i = 0; i < N; i++) mac(st.groupKey, st.frame);
      const us = (((performance.now() - t) / N) * 1000).toFixed(1);
      log(`${raiz ? 'module' : 'relay'} recomputes the MAC ${hex(expect, 16)} in ${us} µs on this device`);
      if (ok) {
        log('<span class="lg-b">MAC valid: the relay opens breaker 52-1</span>');
        st.tripped = true; paint();
        verdict.textContent = 'Accepted. The breaker opened and the feeder went dark.';
        verdict.className = 'demo__verdict is-bad';
      } else {
        ref.pkt.setAttribute('opacity', 0);
        log('<span class="lg-g">MAC invalid: the module drops the frame and raises an alarm; the relay never sees it</span>');
        verdict.textContent = 'Rejected at the module. The lights stay on.';
        verdict.className = 'demo__verdict is-ok';
      }
    },
  ];

  steps.forEach((b) => b.addEventListener('click', async () => {
    const i = +b.dataset.step;
    if (busy || i !== st.step) return;
    busy = true;
    try { await actions[i](); st.step = i + 1; setStep(st.step); } catch (e) { log(`<span class="lg-b">error</span> ${e.message}`); }
    busy = false;
  }));
  $$('.demo__mode', root).forEach((b) => b.addEventListener('click', () => {
    if (busy) return;
    mode = b.dataset.mode;
    $$('.demo__mode', root).forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    reset();
  }));
  $('#reset').addEventListener('click', () => !busy && reset());
  mq.addEventListener('change', render);
  render();
  reset();
}

/* ---------------- benchmark: an SVG chart drawn at the container's own width ---------------- */
const BUDGET = 3;
const ROWS = [
  { id: 'hmac', label: 'HMAC-SHA256, per frame', cls: 'sym', ms: 0.0093 },
  { id: 'ecdsa-sign', label: 'ECDSA P-256 sign', cls: 'cl', ms: 0.30 },
  { id: 'mlkem-encap', label: 'ML-KEM-768 encapsulate', cls: 'pq', ms: 0.62 },
  { id: 'mlkem-decap', label: 'ML-KEM-768 decapsulate', cls: 'pq', ms: 0.92 },
  { id: 'mldsa-verify', label: 'ML-DSA-44 verify', cls: 'pq', ms: 1.10 },
  { id: 'mldsa-sign', label: 'ML-DSA-44 sign', cls: 'pq', ms: 4.29 },
  { id: 'mcu', label: 'ML-DSA-44 sign, relay-class chip [5]', cls: 'mcu', ms: 60.3 },
];
const LO = Math.log10(0.0005), HI = Math.log10(100);
const frac = (ms) => Math.max(0, Math.min(1, (Math.log10(ms) - LO) / (HI - LO)));
const fmt = (ms) => (ms < 0.1 ? `${(ms * 1000).toFixed(ms < 0.01 ? 1 : 0)} µs` : `${ms.toFixed(ms < 10 ? 2 : 1)} ms`);

function drawBench(host, rows) {
  const W = Math.max(300, Math.round(host.clientWidth));
  const narrow = W < 640;
  const labW = narrow ? 0 : Math.min(320, W * 0.27), valW = narrow ? 0 : 96;
  const x0 = labW, x1 = W - valW - (narrow ? 0 : 24);
  const rowH = narrow ? 58 : 40, top = 24;
  const H = top + rows.length * rowH + 44;
  const X = (ms) => x0 + frac(ms) * (x1 - x0);
  host.textContent = '';
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'bch' }, host);
  const bx = X(BUDGET);
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    const ty = narrow ? y + 30 : y + 10;
    el('text', { x: 0, y: narrow ? y + 16 : y + 22, class: 'bch__label' }, svg).textContent = r.label;
    el('rect', { x: x0, y: ty, width: x1 - x0, height: 14, rx: 3, class: 'bch__track' }, svg);
    el('rect', { x: x0, y: ty, width: Math.max(2, X(r.ms) - x0), height: 14, rx: 3, class: `bch__fill bch__fill--${r.cls}` }, svg);
    const v = el('text', { x: W, y: narrow ? y + 16 : y + 22, class: `bch__val${r.ms > BUDGET ? ' is-over' : ''}` }, svg);
    v.textContent = fmt(r.ms);
  });
  el('line', { x1: bx, x2: bx, y1: top - 14, y2: top + rows.length * rowH, class: 'bch__budget' }, svg);
  const ticks = narrow
    ? [[0.001, '1 µs'], [0.1, '0.1 ms'], [BUDGET, '3 ms'], [100, '100 ms']]
    : [[0.001, '1 µs'], [0.01, '10 µs'], [0.1, '0.1 ms'], [1, '1 ms'], [BUDGET, '3 ms budget'], [10, '10 ms'], [100, '100 ms']];
  ticks.forEach(([v, l]) => { el('text', { x: X(v), y: H - 12, class: `bch__tick${v === BUDGET ? ' is-budget' : ''}` }, svg).textContent = l; });
  host.setAttribute('aria-label', 'Bar chart, log scale: ' + rows.map((r) => `${r.label} ${fmt(r.ms)}`).join('; ') + '. Trip budget 3 ms.');
}

function bench() {
  const btn = $('#bench-run'), chart = $('#bench-chart'), note = $('#bench-note'), who = $('#bench-who');
  if (!btn) return;
  const rows = ROWS.map((r) => ({ ...r }));
  const redraw = () => drawBench(chart, rows);
  new ResizeObserver(redraw).observe(chart);
  redraw();
  btn.addEventListener('click', () => {
    btn.disabled = true; btn.textContent = 'Measuring this device';
    who.textContent = 'This device, measured now';
    const w = new Worker(new URL('./bench.worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data }) => {
      if (data.done) {
        w.terminate();
        btn.disabled = false; btn.textContent = 'Measure this device';
        const s = rows.find((r) => r.id === 'mldsa-sign').ms, h = rows.find((r) => r.id === 'hmac').ms;
        note.textContent = `On this device one ML-DSA-44 signature took ${fmt(s)}, ${Math.round((s / BUDGET) * 100)}% of the trip budget. The per-frame MAC took ${fmt(h)}. That gap is why Raiz keeps post-quantum work at key rotation, inside the module.`;
        return;
      }
      const r = rows.find((x) => x.id === data.id);
      if (r) { r.ms = data.ms; redraw(); }
    };
    w.postMessage('go');
  });
}

/* ---------------- the module's front view, a technical drawing ---------------- */
function drawModule(host) {
  const narrow = host.clientWidth < 560;
  const [W, H] = narrow ? [330, 420] : [640, 520];
  const ox = narrow ? 48 : 230, oy = narrow ? 40 : 90; // the body's top-left
  const bw = 180, bh = 290;                            // 72 x 116 mm at 2.5 px/mm
  host.textContent = '';
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'drw', 'aria-hidden': 'true' }, host);
  const defs = el('defs', {}, svg);
  const pat = el('pattern', { id: 'hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  el('line', { x1: 0, y1: 0, x2: 0, y2: 6, class: 'drw__hatch' }, pat);
  const ry = oy + bh / 2 - 44;
  el('rect', { x: narrow ? 8 : 110, y: ry, width: narrow ? W - 16 : 420, height: 88, fill: 'url(#hatch)', class: 'drw__rail' }, svg);
  el('rect', { x: ox, y: oy, width: bw, height: bh, rx: 8, class: 'drw__body' }, svg);
  el('line', { x1: ox, x2: ox + bw, y1: oy + 58, y2: oy + 58, class: 'drw__fine' }, svg);
  el('line', { x1: ox, x2: ox + bw, y1: oy + bh - 46, y2: oy + bh - 46, class: 'drw__fine' }, svg);
  const port = (x, kind) => {
    const g = el('g', {}, svg);
    if (kind === 'fibre') {
      el('rect', { x, y: oy + 16, width: 30, height: 26, rx: 3, class: 'drw__part' }, g);
      el('circle', { cx: x + 9, cy: oy + 29, r: 4, class: 'drw__fine' }, g);
      el('circle', { cx: x + 21, cy: oy + 29, r: 4, class: 'drw__fine' }, g);
    } else {
      el('rect', { x, y: oy + 16, width: 30, height: 26, rx: 2, class: 'drw__part' }, g);
      el('path', { d: `M${x + 9} ${oy + 42}v-6h12v6`, class: 'drw__fine' }, g);
    }
  };
  port(ox + 14, 'fibre'); port(ox + 52, 'fibre'); port(ox + 98, 'copper'); port(ox + 136, 'copper');
  el('text', { x: ox + 18, y: oy + 84, class: 'drw__name' }, svg).textContent = 'RAIZ  R1';
  el('rect', { x: ox + 18, y: oy + 100, width: bw - 36, height: 54, rx: 4, class: 'drw__screen' }, svg);
  el('text', { x: ox + 28, y: oy + 122, class: 'drw__screen-t' }, svg).textContent = 'KEY  ML-KEM-768';
  el('text', { x: ox + 28, y: oy + 142, class: 'drw__screen-t' }, svg).textContent = 'ROTATED  14 d ago';
  ['PWR', 'LINK', 'KEY', 'ALARM', 'TRIP'].forEach((t, i) => {
    const y = oy + 178 + i * 14;
    el('circle', { cx: ox + 26, cy: y, r: 4, class: `drw__lamp${i < 3 ? ' is-on' : ''}` }, svg);
    el('text', { x: ox + 38, y: y + 4, class: 'drw__lamp-t' }, svg).textContent = t;
  });
  [0, 1, 2].forEach((i) => {
    const cx = ox + 50 + i * 40;
    el('rect', { x: cx - 14, y: oy + bh - 34, width: 28, height: 22, rx: 2, class: 'drw__part' }, svg);
    el('path', { d: `M${cx - 5} ${oy + bh - 23}h10`, class: 'drw__fine' }, svg);
  });
  const dimY = oy + bh + 30;
  el('path', { d: `M${ox} ${dimY - 8}v16M${ox + bw} ${dimY - 8}v16M${ox} ${dimY}H${ox + bw}`, class: 'drw__dim' }, svg);
  el('text', { x: ox + bw / 2, y: dimY - 8, class: 'drw__dim-t', 'text-anchor': 'middle' }, svg).textContent = '72 mm';
  const dimX = ox + bw + 30;
  el('path', { d: `M${dimX - 8} ${oy}h16M${dimX - 8} ${oy + bh}h16M${dimX} ${oy}V${oy + bh}`, class: 'drw__dim' }, svg);
  el('text', { x: dimX + 12, y: oy + bh / 2, class: 'drw__dim-t' }, svg).textContent = '116 mm';
  if (narrow) return;
  const call = (ty, label, tx, tyy) => {
    el('path', { d: `M150 ${ty - 4}H200L${tx} ${tyy}`, class: 'drw__lead' }, svg);
    el('circle', { cx: tx, cy: tyy, r: 2.5, class: 'drw__dot' }, svg);
    el('text', { x: 144, y: ty, class: 'drw__call', 'text-anchor': 'end' }, svg).textContent = label;
  };
  call(oy + 22, '2 fibre ports', ox + 30, oy + 29);
  call(oy + 130, 'Key state', ox + 18, oy + 127);
  call(oy + 210, '5 status lamps', ox + 22, oy + 206);
  call(oy + 262, 'DIN rail, 35 mm', ox - 6, ry + 70);
  el('path', { d: `M${ox + 151} ${oy + 29}L560 ${oy - 20}H600`, class: 'drw__lead' }, svg);
  el('circle', { cx: ox + 151, cy: oy + 29, r: 2.5, class: 'drw__dot' }, svg);
  el('text', { x: 560, y: oy - 28, class: 'drw__call' }, svg).textContent = '2 copper ports';
  el('path', { d: `M${ox + 130} ${oy + bh - 23}L560 ${oy + bh + 20}H600`, class: 'drw__lead' }, svg);
  el('circle', { cx: ox + 130, cy: oy + bh - 23, r: 2.5, class: 'drw__dot' }, svg);
  el('text', { x: 560, y: oy + bh + 12, class: 'drw__call' }, svg).textContent = '24 to 250 V DC';
}

function module() {
  const host = $('#drawing');
  if (!host) return;
  let last = null;
  const draw = () => { const n = host.clientWidth < 560; if (n !== last) { last = n; drawModule(host); } };
  new ResizeObserver(draw).observe(host);
  draw();
}

attackDemo();
bench();
module();
