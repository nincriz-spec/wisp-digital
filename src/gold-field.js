// Gold particle field: a swirling ribbon that morphs into a wireframe globe,
// then opens into a wide constellation as you scroll. Fixed behind the page.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function buildShapes(n) {
  const r = rng(7);
  const A = new Float32Array(n * 3); // ribbon
  const B = new Float32Array(n * 3); // globe
  const C = new Float32Array(n * 3); // wide constellation
  const delay = new Float32Array(n);
  const size = new Float32Array(n);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    // A: twisted ribbon across the screen
    const u = r();
    const th = u * Math.PI * 3.2;
    const g = (r() + r() + r()) / 1.5 - 1; // soft centre
    const v = g * (0.5 + 0.25 * Math.sin(u * 7));
    const cx = (u - 0.5) * 3.0;
    const cy = Math.sin(th) * 0.55;
    const cz = Math.cos(th) * 0.55;
    const ax = cx + (r() - 0.5) * 0.3;
    const ay = cy + v * Math.cos(th) + (r() - 0.5) * 0.22;
    const az = cz - v * Math.sin(th) + (r() - 0.5) * 0.22;
    const tilt = -0.5; // diagonal
    A[i * 3] = ax * Math.cos(tilt) - ay * Math.sin(tilt);
    A[i * 3 + 1] = ax * Math.sin(tilt) + ay * Math.cos(tilt);
    A[i * 3 + 2] = az;
    // B: globe (fibonacci sphere)
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const phi = i * golden;
    const R = 1.15 + (r() - 0.5) * 0.04;
    B[i * 3] = Math.cos(phi) * rad * R;
    B[i * 3 + 1] = y * R;
    B[i * 3 + 2] = Math.sin(phi) * rad * R;
    // C: wide, flat constellation
    const ang = r() * Math.PI * 2;
    const dist = Math.pow(r(), 0.6) * 2.8;
    C[i * 3] = Math.cos(ang) * dist;
    C[i * 3 + 1] = (r() - 0.5) * 1.6;
    C[i * 3 + 2] = Math.sin(ang) * dist;
    delay[i] = r() * 0.35;
    size[i] = r() < 0.06 ? 2.6 : 1.0 + r() * 0.9;
  }
  // Lines: link each globe point to its 2 nearest neighbours
  const pairs = [];
  for (let i = 0; i < n; i++) {
    let b1 = -1, b2 = -1, d1 = 1e9, d2 = 1e9;
    const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const dx = B[j * 3] - x, dy = B[j * 3 + 1] - y, dz = B[j * 3 + 2] - z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < d1) { d2 = d1; b2 = b1; d1 = d; b1 = j; } else if (d < d2) { d2 = d; b2 = j; }
    }
    if (b1 > i) pairs.push(i, b1);
    if (b2 > i) pairs.push(i, b2);
  }
  return { A, B, C, delay, size, pairs: Uint16Array.from(pairs) };
}

const SHADES = [
  [184, 144, 74, 0.32],
  [205, 168, 104, 0.48],
  [222, 190, 130, 0.64],
  [240, 220, 176, 0.82],
];

export function startGoldField(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.innerWidth < 760;
  const N = small ? 1000 : 1700;
  const S = buildShapes(N);
  const SH = [S.A, S.B, S.C];
  const P = new Float32Array(N * 3); // projected x, y, depth
  const buckets = SHADES.map(() => []);
  let w = 0, h = 0, dpr = 1, raf = 0, running = true;
  let scrollP = 0, eased = 0;
  const t0 = performance.now();

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  };
  const readScroll = () => {
    scrollP = Math.max(0, window.scrollY / Math.max(1, window.innerHeight));
  };

  const draw = (now) => {
    const time = (now - t0) / 1000;
    eased += (scrollP - eased) * 0.08;
    // one shape every ~1.6 screens: ribbon -> globe -> constellation -> ribbon ...
    const stage = eased / 1.6;
    const k = Math.floor(stage);
    const fr = stage - k;
    const m = smooth(0.45, 1, fr);
    const from = SH[k % 3], to = SH[(k + 1) % 3];
    const globe = (k % 3 === 1 ? 1 - m : 0) + ((k + 1) % 3 === 1 ? m : 0);
    const wide = (k % 3 === 2 ? 1 - m : 0) + ((k + 1) % 3 === 2 ? m : 0);
    const rotY = time * 0.07 + eased * 0.9;
    const rotX = 0.32 + Math.sin(time * 0.13) * 0.08 + Math.sin(eased * 0.7) * 0.15;
    const cyR = Math.cos(rotY), syR = Math.sin(rotY), cxR = Math.cos(rotX), sxR = Math.sin(rotX);
    // zoom: push in as each shape settles, pull back while it morphs
    const camZ = 4.4 - 0.55 * Math.sin(fr * Math.PI) - wide * 0.4;
    const scale = Math.min(w, h * 1.1) * (small ? 0.62 : 0.5);
    const ox = w * 0.5;
    const oy = h * 0.5;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // breathing glow: brighter, then dimmer, then brighter again (~6s)
    ctx.globalAlpha = reduce ? 0.7 : 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(time * (Math.PI * 2 / 8)));
    for (const b of buckets) b.length = 0;

    for (let i = 0; i < N; i++) {
      const k3 = i * 3;
      const mm = smooth(S.delay[i], S.delay[i] + 0.65, m);
      const x = from[k3] + (to[k3] - from[k3]) * mm;
      let y = from[k3 + 1] + (to[k3 + 1] - from[k3 + 1]) * mm;
      const z = from[k3 + 2] + (to[k3 + 2] - from[k3 + 2]) * mm;
      // gentle drift
      y += Math.sin(time * 0.6 + i) * 0.012;
      // rotate
      const x1 = x * cyR - z * syR;
      const z1 = x * syR + z * cyR;
      const y1 = y * cxR - z1 * sxR;
      const z2 = y * sxR + z1 * cxR;
      const zz = camZ + z2;
      if (zz < 0.3) { P[k3 + 2] = -1; continue; }
      const f = 1 / zz;
      const sx = ox + x1 * scale * f * 2.7;
      const sy = oy + y1 * scale * f * 2.7;
      P[k3] = sx; P[k3 + 1] = sy; P[k3 + 2] = f;
      if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
      const depth = Math.min(1, Math.max(0, (f - 0.18) / 0.12));
      const bi = Math.min(3, Math.floor(depth * 4));
      buckets[bi].push(sx, sy, S.size[i] * (0.7 + depth * 1.3));
    }

    // lines (globe, fading into constellation)
    const lineA = globe + wide * 0.45;
    if (lineA > 0.02) {
      const maxLen = small ? 70 : 95;
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = `rgba(222, 190, 130, ${0.22 * lineA})`;
      ctx.beginPath();
      const pr = S.pairs;
      for (let q = 0; q < pr.length; q += 2) {
        const a = pr[q] * 3, b = pr[q + 1] * 3;
        if (P[a + 2] < 0 || P[b + 2] < 0) continue;
        const dx = P[a] - P[b], dy = P[a + 1] - P[b + 1];
        if (dx * dx + dy * dy > maxLen * maxLen * (1 + wide * 2)) continue;
        ctx.moveTo(P[a], P[a + 1]);
        ctx.lineTo(P[b], P[b + 1]);
      }
      ctx.stroke();
    }

    for (let bi = 0; bi < 4; bi++) {
      const c = SHADES[bi];
      ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${c[3]})`;
      const arr = buckets[bi];
      for (let q = 0; q < arr.length; q += 3) {
        const s = arr[q + 2];
        ctx.fillRect(arr[q] - s / 2, arr[q + 1] - s / 2, s, s);
      }
    }

    if (running && !reduce) raf = requestAnimationFrame(draw);
  };

  const onVis = () => {
    const vis = document.visibilityState === "visible";
    if (vis && !running) { running = true; raf = requestAnimationFrame(draw); }
    if (!vis) { running = false; cancelAnimationFrame(raf); }
  };
  const onScroll = () => {
    readScroll();
    if (reduce) { eased = scrollP; requestAnimationFrame(draw); }
  };
  const onResize = () => { resize(); readScroll(); if (reduce) requestAnimationFrame(draw); };

  resize();
  readScroll();
  eased = scrollP;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVis);
  raf = requestAnimationFrame(draw);

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVis);
  };
}
