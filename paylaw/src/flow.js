// Hero overlay: thin streams of value cross the evening sky and converge into the phone in the photograph
// (money from the future arriving today). Transparent 2D canvas over the hero image, paused off screen.

// Phone position in hero.jpg (1672 x 941), as a fraction of the image.
const PHONE = { x: 0.836, y: 0.488 };
const IMG = { w: 1672, h: 941 };

export function startFlow(canvas, img, { reduce = false } = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1, focus = { x: 0, y: 0 }, curves = [], parts = [];
  let running = false, raf = 0, mx = 0, my = 0, tmx = 0, tmy = 0, time = 0, last = 0;
  const SPEED = 0.6; // fraction of the original pace, tuned on a 60 Hz screen
  const rnd = (a, b) => a + Math.random() * (b - a);

  // where the phone lands on screen, following object-fit: cover and the image's object-position
  function phoneOnScreen() {
    const r = img.getBoundingClientRect();
    const scale = Math.max(r.width / IMG.w, r.height / IMG.h);
    const dw = IMG.w * scale, dh = IMG.h * scale;
    const pos = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const ox = (r.width - dw) * (isNaN(pos[0]) ? 0.5 : pos[0]);
    const oy = (r.height - dh) * (isNaN(pos[1]) ? 0.5 : pos[1]);
    const c = canvas.getBoundingClientRect();
    return { x: r.left - c.left + ox + PHONE.x * dw, y: r.top - c.top + oy + PHONE.y * dh };
  }

  function layout() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    focus = phoneOnScreen();
    const narrow = W < 820;
    const n = narrow ? 30 : 60;
    curves = Array.from({ length: n }, (_, i) => {
      // origins spread across the sky, above and to the left of the phone
      const x0 = lerp(focus.x - W * 0.75, focus.x - W * 0.2, (i + Math.random()) / n);
      const y0 = -20 - Math.random() * 40;
      return {
        x0, y0,
        c1x: x0 + rnd(-60, 60), c1y: rnd(H * 0.12, H * 0.35),
        c2x: focus.x - rnd(W * 0.1, W * 0.26), c2y: focus.y + rnd(-H * 0.06, H * 0.08),
        w: rnd(0.35, 0.9),
      };
    });
    parts = Array.from({ length: narrow ? 160 : 360 }, () => spawn(true));
    ctx.clearRect(0, 0, W, H);
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  const spawn = (anyT) => ({ c: (Math.random() * curves.length) | 0, t: anyT ? Math.random() : 0, s: rnd(0.0018, 0.004), money: Math.random() < 0.08, px: null, py: null });

  function point(cv, t, bend) {
    const u = 1 - t;
    const c1x = cv.c1x + bend * u;
    const x = u * u * u * cv.x0 + 3 * u * u * t * c1x + 3 * u * t * t * cv.c2x + t * t * t * focus.x;
    const y = u * u * u * cv.y0 + 3 * u * u * t * cv.c1y + 3 * u * t * t * cv.c2y + t * t * t * focus.y;
    return [x, y];
  }

  function frame(now) {
    // k = how many 60 Hz frames elapsed, so speed does not depend on the monitor's refresh rate
    const k = last ? Math.min((now - last) / (1000 / 60), 3) : 1;
    last = now;
    time += k;
    mx += (tmx - mx) * 0.05 * k; my += (tmy - my) * 0.05 * k;
    // fade old trails without painting a background (same trail length at any refresh rate)
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = `rgba(0,0,0,${1 - Math.pow(1 - 0.1, k)})`;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const cv = curves[p.c];
      p.t += p.s * (0.6 + p.t * 1.4) * SPEED * k;
      if (p.t >= 0.985) { Object.assign(p, spawn(false)); continue; }
      const [x, y] = point(cv, p.t, mx * 90);
      if (p.px !== null) {
        const a = 0.12 + p.t * 0.6;
        ctx.strokeStyle = p.money ? `rgba(40,210,150,${a})` : `rgba(${120 + p.t * 110 | 0},${150 + p.t * 90 | 0},255,${a})`;
        ctx.lineWidth = cv.w + p.t * 0.6;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(x, y); ctx.stroke();
      }
      p.px = x; p.py = y;
    }
    const pulse = 1 + Math.sin(time / 40) * 0.12;
    const g = ctx.createRadialGradient(focus.x, focus.y, 0, focus.x, focus.y, 26 * pulse);
    g.addColorStop(0, 'rgba(140,170,255,0.10)'); g.addColorStop(1, 'rgba(47,91,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(focus.x, focus.y, 26 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    raf = running ? requestAnimationFrame(frame) : 0;
  }

  const play = () => { if (!running && !reduce) { running = true; last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  const init = () => { layout(); if (!reduce) play(); };
  img.complete ? init() : img.addEventListener('load', init, { once: true });
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 150); });
  canvas.closest('section').addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5;
  });
  new IntersectionObserver(([en]) => (en.isIntersecting ? play() : stop())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  return { relayout: layout };
}
