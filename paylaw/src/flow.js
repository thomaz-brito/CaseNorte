// Hero visual: streams of value arriving from the right (the future, spread out in time)
// and converging into one point (today). Plain 2D canvas, paused off screen.

export function startFlow(canvas, { reduce = false } = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1, focus = { x: 0, y: 0 }, curves = [], parts = [];
  let running = false, raf = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function layout() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const narrow = W < 820;
    focus = narrow ? { x: W * 0.72, y: H * 0.2 } : { x: W * 0.66, y: H * 0.5 };
    const n = narrow ? 46 : 96;
    curves = Array.from({ length: n }, (_, i) => {
      const y0 = (i + Math.random()) / n * H * 1.3 - H * 0.15;
      return {
        x0: W + 40, y0,
        c1x: rnd(focus.x + (W - focus.x) * 0.55, W * 1.02), c1y: y0 + rnd(-40, 40),
        c2x: rnd(focus.x + 40, focus.x + (W - focus.x) * 0.5), c2y: focus.y + (y0 - focus.y) * rnd(0.05, 0.3),
        w: rnd(0.4, 1.1),
      };
    });
    const count = narrow ? 320 : 900;
    parts = Array.from({ length: count }, () => spawn(true));
    ctx.fillStyle = '#0c0f14';
    ctx.fillRect(0, 0, W, H);
  }

  function spawn(anyT) {
    return { c: (Math.random() * curves.length) | 0, t: anyT ? Math.random() : 0, s: rnd(0.0016, 0.0042), money: Math.random() < 0.07, px: null, py: null };
  }

  function point(cv, t, bend) {
    const u = 1 - t;
    const fx = focus.x, fy = focus.y;
    const c1y = cv.c1y + bend * (1 - t) * 0.6;
    const x = u * u * u * cv.x0 + 3 * u * u * t * cv.c1x + 3 * u * t * t * cv.c2x + t * t * t * fx;
    const y = u * u * u * cv.y0 + 3 * u * u * t * c1y + 3 * u * t * t * cv.c2y + t * t * t * fy;
    return [x, y];
  }

  function drawStatic() {
    ctx.fillStyle = '#0c0f14'; ctx.fillRect(0, 0, W, H);
    for (const cv of curves) {
      ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const [x, y] = point(cv, k / 40, 0); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = 'rgba(80,115,255,0.22)'; ctx.lineWidth = cv.w; ctx.stroke();
    }
    glow(1);
  }

  function glow(pulse) {
    const r = Math.min(W, H) * 0.3 * pulse;
    const g = ctx.createRadialGradient(focus.x, focus.y, 0, focus.x, focus.y, r);
    g.addColorStop(0, 'rgba(170,190,255,0.10)');
    g.addColorStop(0.25, 'rgba(47,91,255,0.035)');
    g.addColorStop(1, 'rgba(47,91,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(focus.x, focus.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(235,241,255,0.5)'; ctx.beginPath(); ctx.arc(focus.x, focus.y, 2.6, 0, Math.PI * 2); ctx.fill();
  }

  let time = 0;
  function frame() {
    time += 1;
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(12,15,20,0.16)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const cv = curves[p.c];
      p.t += p.s * (0.6 + p.t * 1.6); // speeds up as it approaches today
      if (p.t >= 1) { Object.assign(p, spawn(false)); continue; }
      const bend = my * 80 * (cv.y0 < focus.y ? 1 : -1) + mx * 30;
      const [x, y] = point(cv, p.t, bend);
      if (p.px !== null) {
        const a = Math.min(1, 0.15 + p.t * 0.9);
        ctx.strokeStyle = p.money ? `rgba(18,179,122,${a})` : `rgba(${110 + p.t * 120 | 0},${140 + p.t * 100 | 0},255,${a * 0.8})`;
        ctx.lineWidth = cv.w + p.t * 0.8;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(x, y); ctx.stroke();
      }
      p.px = x; p.py = y;
    }
    ctx.globalCompositeOperation = 'source-over';
    glow(1 + Math.sin(time / 50) * 0.06);
    raf = running ? requestAnimationFrame(frame) : 0;
  }

  function play() { if (!running && !reduce) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; cancelAnimationFrame(raf); }

  layout();
  if (reduce) drawStatic();
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); if (reduce) drawStatic(); }, 150); });
  canvas.parentElement.parentElement.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5;
  });
  new IntersectionObserver(([en]) => (en.isIntersecting ? play() : stop())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
}
