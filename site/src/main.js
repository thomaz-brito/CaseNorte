import './style.css';
import { p256 } from '@noble/curves/nist.js';
import { ml_kem768 } from '@noble/post-quantum/ml-kem.js';
import { hmac } from '@noble/hashes/hmac.js';
import { hkdf } from '@noble/hashes/hkdf.js';
import { sha256 } from '@noble/hashes/sha2.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const enc = new TextEncoder();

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
const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));

// Key wrap: AES-GCM with a key derived from the handshake (real WebCrypto).
async function wrap(kek, data) {
  const k = await crypto.subtle.importKey('raw', kek, 'AES-GCM', false, ['encrypt']);
  const iv = rand(12);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, data));
  return { iv, ct };
}
async function unwrap(kek, { iv, ct }) {
  const k = await crypto.subtle.importKey('raw', kek, 'AES-GCM', false, ['decrypt']);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, ct));
}

// A GOOSE-like trip frame (fields follow IEC 61850-8-1; encoding simplified to UTF-8 TLV-ish text).
function tripFrame(stNum) {
  const fields = {
    gocbRef: 'SE_ITAPEVA_138kV/LLN0$GO$TripGCB',
    datSet: 'SE_ITAPEVA_138kV/LLN0$TripDS',
    goID: 'BAY04_PTRC',
    t: new Date('2035-03-14T03:12:08.417Z').toISOString(),
    stNum, sqNum: 0, test: false, confRev: 7,
    allData: { 'PTRC1.Tr.general': true, 'XCBR1.Pos.ctlVal': 'off' },
  };
  return { fields, bytes: enc.encode(JSON.stringify(fields)) };
}
const mac = (key, bytes) => hmac(sha256, key, bytes).slice(0, 16); // 62351-6 style truncated HMAC

/* ---------------- attack demo ---------------- */
function attackDemo() {
  const root = $('#attack-demo');
  if (!root) return;
  const logEl = $('#log');
  const steps = $$('.step', root);
  const verdict = $('#verdict');
  let mode = 'classical';
  let st = {};
  let busy = false;

  const t0 = performance.now();
  const log = (html) => {
    const t = ((performance.now() - t0) / 1000).toFixed(2).padStart(6, ' ');
    logEl.insertAdjacentHTML('beforeend', `<span class="t">${t}s</span>  ${html}\n`);
    logEl.scrollTop = logEl.scrollHeight;
  };

  function setStep(i) {
    steps.forEach((b, j) => {
      b.disabled = j > i;
      b.classList.toggle('next', j === i);
      b.classList.toggle('done', j < i);
    });
  }

  function reset(quiet) {
    st = { step: 0 };
    logEl.textContent = '';
    $('#breaker').classList.remove('open');
    $('#town').classList.remove('dark');
    $('#attacker').classList.remove('armed');
    $('#atk-sub').textContent = 'recording';
    $('#pkt').setAttribute('opacity', 0);
    verdict.className = 'verdict';
    const raiz = mode === 'raiz';
    $('#module').setAttribute('opacity', raiz ? 1 : 0);
    $('#module-slot').setAttribute('opacity', raiz ? 0 : 1);
    $('#s0-sub').textContent = raiz ? 'hybrid ML-KEM-768 + ECDH, real' : 'ECDH P-256 key agreement, real';
    setStep(0);
    if (!quiet) log(raiz
      ? '<span class="k">scenario</span> 2035 · a Raiz module terminates key management for the 2016 relay'
      : '<span class="k">scenario</span> 2034 · the relay gets its group key over classical ECDH');
  }

  // Animate a packet along a polyline in the SVG.
  async function fly(points, bad) {
    const p = $('#pkt');
    p.classList.toggle('bad', !!bad);
    p.setAttribute('opacity', 1);
    const seg = points.slice(1).map((q, i) => Math.hypot(q[0] - points[i][0], q[1] - points[i][1]));
    const total = seg.reduce((a, b) => a + b, 0);
    const dur = reduced ? 1 : 900;
    const start = performance.now();
    await new Promise((res) => {
      const tick = (now) => {
        let d = Math.min(1, (now - start) / dur) * total;
        let i = 0;
        while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
        const f = seg[i] ? d / seg[i] : 1;
        const [x0, y0] = points[i], [x1, y1] = points[i + 1];
        p.setAttribute('cx', x0 + (x1 - x0) * f);
        p.setAttribute('cy', y0 + (y1 - y0) * f);
        if (now - start < dur) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
  }

  const actions = [
    // 1. key distribution
    async () => {
      const raiz = mode === 'raiz';
      const gcks = p256.utils.randomSecretKey();             // key server (control centre)
      const dev = p256.utils.randomSecretKey();              // relay, or module on its behalf
      const gcksPub = p256.getPublicKey(gcks), devPub = p256.getPublicKey(dev);
      const ecdh = p256.getSharedSecret(gcks, devPub).slice(1);
      st.transcript = { gcksPub, devPub };
      let ikm = ecdh, label = 'ECDH';
      if (raiz) {
        const kp = ml_kem768.keygen();                       // module's KEM key
        const { cipherText, sharedSecret } = ml_kem768.encapsulate(kp.publicKey);
        st.transcript.kemPub = kp.publicKey; st.transcript.kemCt = cipherText;
        st.kemSecretKey = kp.secretKey;
        ikm = concat(ecdh, sharedSecret); label = 'ECDH ‖ ML-KEM-768';
      }
      st.ecdh = ecdh;
      const kek = hkdf(sha256, ikm, undefined, enc.encode('raiz-demo kek'), 32);
      st.groupKey = rand(32);
      st.wrapped = await wrap(kek, st.groupKey);
      await fly([[55, 120], [250, 120], [raiz ? 325 : 440, 120]]);
      log(`key server → ${raiz ? 'module' : 'relay'}  pub ${hex(gcksPub, 12)}`);
      if (raiz) log(`ML-KEM-768 public key ${st.transcript.kemPub.length} B · ciphertext ${st.transcript.kemCt.length} B`);
      log(`KEK = HKDF(${label}) · group key wrapped with AES-GCM: ${hex(st.wrapped.ct, 14)}`);
      log(`<span class="g">relay bus is live</span> · every GOOSE frame now carries HMAC-SHA256/128 under the group key`);
    },
    // 2. harvest
    async () => {
      $('#attacker').classList.add('armed');
      $('#atk-sub').textContent = 'stored';
      const n = Object.values(st.transcript).reduce((a, b) => a + b.length, 0) + st.wrapped.ct.length + 12;
      log(`<span class="b">attacker</span> copies the handshake off the WAN: ${n} bytes, public by design`);
      log('nothing to read yet. Stored for later: "harvest now, decrypt later"');
    },
    // 3. quantum break (simulated)
    async () => {
      $('#atk-sub').textContent = 'quantum';
      log('<span class="k">SIMULATED</span> a cryptographically relevant quantum computer runs Shor on the recorded P-256 keys');
      log(`<span class="b">attacker</span> recovers the ECDH secret ${hex(st.ecdh, 12)}`);
      let ikm = st.ecdh;
      if (mode === 'raiz') {
        // Shor does nothing against ML-KEM: the attacker has to guess the lattice half.
        ikm = concat(st.ecdh, rand(32));
        log('ML-KEM-768 half: no known quantum attack. Attacker substitutes a guess.');
      }
      const kek = hkdf(sha256, ikm, undefined, enc.encode('raiz-demo kek'), 32);
      try {
        st.atkKey = await unwrap(kek, st.wrapped);
        log(`<span class="b">AES-GCM unwrap succeeded</span> · attacker now holds the group key ${hex(st.atkKey, 12)}`);
      } catch {
        st.atkKey = rand(32);
        log('<span class="g">AES-GCM unwrap failed (authentication tag mismatch)</span> · the group key stays secret');
        log('attacker falls back to a random key');
      }
    },
    // 4. forge
    async () => {
      const { fields, bytes } = tripFrame(4182);
      st.frame = bytes;
      st.tag = mac(st.atkKey, bytes);
      log(`forged GOOSE frame  goID=${fields.goID}  stNum=${fields.stNum}  PTRC1.Tr.general=<span class="b">TRUE</span>`);
      log(`${bytes.length} B payload · forged MAC ${hex(st.tag, 16)}`);
    },
    // 5. send
    async () => {
      const raiz = mode === 'raiz';
      const stop = raiz ? 270 : 400;
      await fly([[170, 250], [170, 120], [stop, 120]], true);
      const expect = mac(st.groupKey, st.frame);
      const ok = eq(expect, st.tag);
      const N = 2000, t = performance.now();
      for (let i = 0; i < N; i++) mac(st.groupKey, st.frame);
      const us = (((performance.now() - t) / N) * 1000).toFixed(1);
      log(`${raiz ? 'module' : 'relay'} recomputes MAC ${hex(expect, 16)} · ${us} µs per frame on this device`);
      if (ok) {
        log('<span class="b">MAC valid · relay trips breaker 52-1</span>');
        $('#breaker').classList.add('open');
        await sleep(250);
        $('#town').classList.add('dark');
        verdict.textContent = 'Accepted. Breaker open, feeder dark.';
        verdict.className = 'verdict show bad';
      } else {
        log('<span class="g">MAC invalid · module drops the frame and raises an alarm. The relay never sees it.</span>');
        verdict.textContent = 'Rejected at the module. Lights stay on.';
        verdict.className = 'verdict show ok';
        $('#pkt').setAttribute('opacity', 0);
      }
    },
  ];

  steps.forEach((b) => b.addEventListener('click', async () => {
    const i = +b.dataset.step;
    if (busy || i !== st.step) return;
    busy = true;
    try { await actions[i](); st.step = i + 1; setStep(st.step); }
    catch (e) { log(`<span class="b">error</span> ${e.message}`); }
    busy = false;
  }));

  $$('.seg', root).forEach((b) => b.addEventListener('click', () => {
    if (busy) return;
    mode = b.dataset.mode;
    $$('.seg', root).forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    reset();
  }));
  $('#reset').addEventListener('click', () => !busy && reset());
  reset();
}

/* ---------------- benchmark ---------------- */
const BUDGET = 3; // ms
const ROWS = [
  { id: 'hmac', label: 'HMAC-SHA256', sub: 'per-frame MAC · symmetric', cls: 'sym' },
  { id: 'ecdsa-sign', label: 'ECDSA P-256 sign', sub: 'classical, retiring', cls: '' },
  { id: 'mlkem-encap', label: 'ML-KEM-768 encapsulate', sub: 'post-quantum key exchange', cls: 'pq' },
  { id: 'mlkem-decap', label: 'ML-KEM-768 decapsulate', sub: 'post-quantum key exchange', cls: 'pq' },
  { id: 'mldsa-verify', label: 'ML-DSA-44 verify', sub: 'post-quantum signature', cls: 'pq' },
  { id: 'mldsa-sign', label: 'ML-DSA-44 sign', sub: 'post-quantum signature', cls: 'pq' },
  { id: 'ref-sign', label: 'ML-DSA-44 sign', sub: 'relay-class MCU · STM32, wolfSSL [5]', cls: 'ref', ms: 60.3 },
];
const LO = Math.log10(0.0005), HI = Math.log10(100);
const pos = (ms) => `${Math.max(0, Math.min(100, ((Math.log10(ms) - LO) / (HI - LO)) * 100))}%`;
const fmt = (ms) => (ms < 0.1 ? `${(ms * 1000).toFixed(ms < 0.01 ? 1 : 0)} µs` : `${ms.toFixed(ms < 10 ? 2 : 1)} ms`);

function bench() {
  const btn = $('#bench-run');
  const chart = $('#bench-chart');
  const note = $('#bench-note');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.disabled = true; btn.textContent = 'Measuring…';
    chart.innerHTML = `<div class="bars">${ROWS.map((r) => `
      <div class="bar-row" data-id="${r.id}">
        <div class="bar-label">${r.label}<small>${r.sub}</small></div>
        <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:0"></div><div class="budget" style="left:${pos(BUDGET)}"><span>3 ms budget</span></div></div>
        <div class="bar-val">…</div>
      </div>`).join('')}</div>
      <div class="axis"><div></div><div>${[[0.001,'1 µs'],[0.01,'10 µs'],[0.1,'0.1 ms'],[1,'1 ms'],[10,'10 ms'],[100,'100 ms']].map(([v,l]) => `<span style="left:${pos(v)}">${l}</span>`).join('')}</div><div></div></div>`;
    const res = {};
    const show = (id, ms) => {
      const row = $(`.bar-row[data-id="${id}"]`, chart);
      if (!row) return;
      $('.bar-fill', row).style.width = pos(ms);
      const v = $('.bar-val', row);
      v.textContent = fmt(ms);
      v.classList.toggle('over', ms > BUDGET);
    };
    show('ref-sign', 60.3);
    const w = new Worker(new URL('./bench.worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data }) => {
      if (data.done) {
        w.terminate();
        btn.disabled = false; btn.textContent = 'Measure again';
        const s = res['mldsa-sign'], h = res['hmac'];
        note.innerHTML = `On this device one ML-DSA-44 signature took <strong>${fmt(s)}</strong>, ${Math.round((s / BUDGET) * 100)}% of the trip budget, and the
          signature is ${(res.sigBytes ?? 2420).toLocaleString('en-US')} bytes. A relay-class microcontroller needs about <strong>60 ms</strong>. The per-frame MAC took
          <strong>${fmt(h)}</strong>. That is the design: post-quantum cryptography runs once per key rotation, inside the module's dedicated
          core; the 3 ms path stays symmetric.`;
        return;
      }
      res[data.id] = data.ms;
      if (data.id === 'mldsa-sign') res.sigBytes = data.bytes;
      show(data.id, data.ms);
    };
    w.postMessage('go');
  });
}

attackDemo();
bench();
