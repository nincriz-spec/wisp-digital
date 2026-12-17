// Wisp Digital: the "W" as a ring of fire (canvas, no libraries)
// A thin, white-hot line traces the outline of the W, with flames flaring out of it.
// startFire({ back, front, img }) -> stop()
//   back/front: canvases (front draws some flames on top)
//   img: URL of the W image; only its shape is used
export function startFire({ back, front, img }) {
  const bctx = back.getContext("2d");
  const fctx = front.getContext("2d");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, dpr = 1, raf = 0, visible = true, last = 0, spawnAcc = 0;
  const edge = []; // [u, v, nx, ny] outline points with an outward direction
  const parts = [];
  let line = null; // the W outline as a thin hot line

  const sprite = (stops) => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return c;
  };
  const HOT = sprite([[0, "rgba(255,240,200,1)"], [0.3, "rgba(255,170,70,0.75)"], [1, "rgba(230,90,20,0)"]]);
  const SMOKE = sprite([[0, "rgba(235,110,35,0.7)"], [0.5, "rgba(170,55,15,0.3)"], [1, "rgba(90,20,6,0)"]]);

  // Read the W shape, find its outline
  const shape = new Image();
  shape.onload = () => {
    const w = 520, h = Math.round((520 * shape.height) / shape.width);
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const x = c.getContext("2d");
    x.drawImage(shape, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data;
    const A = (i, j) => (i < 0 || j < 0 || i >= w || j >= h ? 0 : d[(j * w + i) * 4 + 3]);
    const out = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      if (A(i, j) < 128) continue;
      let isEdge = false;
      for (let r = 1; r <= 6 && !isEdge; r++) {
        const q = Math.round(r * 0.7);
        isEdge = A(i - r, j) < 128 || A(i + r, j) < 128 || A(i, j - r) < 128 || A(i, j + r) < 128 ||
          A(i - q, j - q) < 128 || A(i + q, j + q) < 128 || A(i - q, j + q) < 128 || A(i + q, j - q) < 128;
      }
      if (!isEdge) continue;
      const k = (j * w + i) * 4;
      out.data[k] = 255; out.data[k + 1] = 222; out.data[k + 2] = 160; out.data[k + 3] = 255;
      const outer = A(i - 1, j) < 128 || A(i + 1, j) < 128 || A(i, j - 1) < 128 || A(i, j + 1) < 128;
      if (outer) {
        let nx = A(i - 2, j) - A(i + 2, j);
        let ny = A(i, j - 2) - A(i, j + 2);
        const len = Math.hypot(nx, ny) || 1;
        edge.push([i / w, j / h, nx / len, ny / len]);
      }
    }
    const l = document.createElement("canvas");
    l.width = w; l.height = h;
    l.getContext("2d").putImageData(out, 0, 0);
    line = l;
  };
  shape.src = img;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = back.clientWidth;
    H = back.clientHeight;
    for (const c of [back, front]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
  };
  resize();
  const ro = window.ResizeObserver ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(back); else window.addEventListener("resize", resize);
  const io = window.IntersectionObserver
    ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); })
    : null;
  if (io) io.observe(back);

  function draw(now) {
    raf = 0;
    if (!visible) return;
    const t = now || 0;
    const dt = last ? Math.min(50, t - last) : 16;
    last = t;
    const small = W < 700;
    const MAX = small ? 1600 : 3000;

    const ww = Math.min(W * (small ? 0.66 : 0.48), H * 1.2), wh = ww * (259 / 480);
    const left = W / 2 - ww / 2;
    const top = H * 0.55 - wh / 2;

    // flames flare out from the outline
    if (edge.length && !reduce) {
      spawnAcc += dt * (small ? 1.1 : 2);
      while (spawnAcc > 1 && parts.length < MAX) {
        spawnAcc -= 1;
        const [u, v, nx, ny] = edge[(Math.random() * edge.length) | 0];
        const sp = 0.012 + Math.random() * 0.045;
        parts.push({
          x: left + u * ww,
          y: top + v * wh,
          vx: nx * sp + (Math.random() - 0.5) * 0.01,
          vy: ny * sp - 0.012 - Math.random() * 0.02, // outward + a little up
          life: 0,
          max: 350 + Math.random() * 900,
          s: (0.012 + Math.random() * 0.036) * ww,
          ph: Math.random() * 6.28,
          front: Math.random() < 0.3,
        });
      }
    }

    for (const ctx of [bctx, fctx]) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); }

    // dim warm light behind
    const g = bctx.createRadialGradient(W / 2, top + wh * 0.5, ww * 0.1, W / 2, top + wh * 0.5, Math.min(W, H) * 0.6);
    g.addColorStop(0, "rgba(200,95,30,0.22)");
    g.addColorStop(0.5, "rgba(140,50,15,0.07)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    bctx.fillStyle = g;
    bctx.fillRect(0, 0, W, H);

    bctx.globalCompositeOperation = "lighter";
    fctx.globalCompositeOperation = "lighter";

    // flames
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1) { parts.splice(i, 1); continue; }
      p.x += (p.vx + Math.sin(t / 300 + p.ph) * 0.006) * dt;
      p.y += p.vy * dt;
      p.vx *= 0.995;
      p.vy -= 0.00002 * dt;
      const size = p.s * (0.6 + k * 1.4) * 2;
      const fadeIn = k < 0.08 ? k / 0.08 : 1;
      const a = (1 - k) * fadeIn * (p.front ? 0.35 : 0.55);
      const ctx = p.front ? fctx : bctx;
      ctx.globalAlpha = a * (1 - k);
      ctx.drawImage(HOT, p.x - size / 2, p.y - size / 2, size, size);
      ctx.globalAlpha = a * k * 0.9;
      ctx.drawImage(SMOKE, p.x - size / 2, p.y - size / 2, size, size);
    }

    // the white-hot outline with an orange glow
    if (line) {
      const flick = reduce ? 0.9 : 0.82 + 0.1 * Math.sin(t / 110) + 0.06 * Math.sin(t / 37);
      fctx.save();
      fctx.globalAlpha = flick;
      fctx.shadowColor = "rgba(255,140,40,1)";
      fctx.shadowBlur = ww * 0.06;
      fctx.drawImage(line, left, top, ww, wh);
      fctx.drawImage(line, left, top, ww, wh);
      fctx.shadowBlur = ww * 0.015;
      fctx.shadowColor = "rgba(255,210,140,1)";
      fctx.drawImage(line, left, top, ww, wh);
      fctx.restore();
    }

    for (const ctx of [bctx, fctx]) { ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
    if (!reduce) raf = requestAnimationFrame(draw);
  }
  raf = requestAnimationFrame(draw);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    if (ro) ro.disconnect(); else window.removeEventListener("resize", resize);
    if (io) io.disconnect();
  };
}
