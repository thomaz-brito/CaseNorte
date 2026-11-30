// Runs each primitive in batches and reports the median time per operation (ms).
// Batching matters: browsers coarsen performance.now(), so single-op timing of a
// microsecond HMAC would read as zero.
import { ml_dsa44 } from '@noble/post-quantum/ml-dsa.js';
import { ml_kem768 } from '@noble/post-quantum/ml-kem.js';
import { p256 } from '@noble/curves/nist.js';
import { hmac } from '@noble/hashes/hmac.js';
import { sha256 } from '@noble/hashes/sha2.js';

const frame = new Uint8Array(180); // about the size of a GOOSE trip frame
crypto.getRandomValues(frame);

function measure(fn, { chunkMs = 60, chunks = 9 } = {}) {
  for (let i = 0; i < 3; i++) fn(); // warm-up (JIT)
  const per = [];
  for (let c = 0; c < chunks; c++) {
    let n = 0;
    const t0 = performance.now();
    let t = t0;
    while (t - t0 < chunkMs) { fn(); n++; t = performance.now(); }
    per.push((t - t0) / n);
  }
  per.sort((a, b) => a - b);
  return per[Math.floor(per.length / 2)];
}

self.onmessage = () => {
  const out = (id, ms, extra = {}) => self.postMessage({ id, ms, ...extra });

  const key = new Uint8Array(32); crypto.getRandomValues(key);
  out('hmac', measure(() => hmac(sha256, key, frame)));

  const esk = p256.utils.randomSecretKey();
  out('ecdsa-sign', measure(() => p256.sign(frame, esk)), { bytes: 64 });

  const dk = ml_dsa44.keygen();
  const dsig = ml_dsa44.sign(frame, dk.secretKey);
  out('mldsa-sign', measure(() => ml_dsa44.sign(frame, dk.secretKey)), { bytes: dsig.length });
  out('mldsa-verify', measure(() => ml_dsa44.verify(dsig, frame, dk.publicKey)));

  const kk = ml_kem768.keygen();
  const { cipherText } = ml_kem768.encapsulate(kk.publicKey);
  out('mlkem-encap', measure(() => ml_kem768.encapsulate(kk.publicKey)), { bytes: cipherText.length });
  out('mlkem-decap', measure(() => ml_kem768.decapsulate(cipherText, kk.secretKey)));

  self.postMessage({ done: true });
};
