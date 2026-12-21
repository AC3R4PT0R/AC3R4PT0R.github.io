const TAU = Math.PI * 2;
const frames = 72;
const SIZE = 64, MID = 32;
const SKEW = .18;                       // oblique shear: depth pushes the image sideways
const VIEW = [SKEW, 0, 1];              // toward the viewer, in view space [x, down, depth]
const SHADOW = [18, 32, 44], HILITE = [255, 242, 208], SPECULAR = [226, 255, 248];
const OUTLINE = 'rgb(14,24,32)';
const TONES = [-.62, -.38, -.1, .12, .3];  // five pixel-art shading steps

const unit = v => { const l = Math.hypot(...v); return v.map(a => a / l); };
const LIGHT = unit([-.4, -.55, .73]);   // upper-left, in front of the jet
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mean = pts => [0, 1, 2].map(i => pts.reduce((t, p) => t + p[i], 0) / pts.length);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const css = c => `rgb(${c.map(Math.round)})`;
const lerp3 = (a, b, t) => mix(a, b, t);

export function createJet(accent = '#b9e498') {
  return { accent, cache: new Map() };
}

function buildMesh(accent) {
  const faces = [];
  const P = {
    hull: hex('#8ba698'), wing: hex('#7b9a8c'), fin: hex('#74928a'),
    dark: hex('#2b3d46'), glass: hex('#3fa3b4'), metal: hex('#55666c'),
    accent: hex(accent),
  };

  // One convex polygon. `ref` is any point inside the part: it orients the
  // normal outward, so winding order never matters.
  function face(pts, ref, o) {
    let n = [0, 0, 0];
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      n[0] += (p[1] - q[1]) * (p[2] + q[2]);
      n[1] += (p[2] - q[2]) * (p[0] + q[0]);
      n[2] += (p[0] - q[0]) * (p[1] + q[1]);
    });
    const l = Math.hypot(...n);
    if (l < 1e-6) return;
    n = n.map(a => a / l);
    if (dot(n, mean(pts).map((a, i) => a - ref[i])) < 0) n = n.map(a => -a);
    faces.push({ pts, n, color: o.color, flat: o.flat, gloss: o.gloss });
  }

  function loft(rings, o = {}) {
    const caps = o.caps || [true, true], skip = o.skip || [];
    for (let i = 0; i < rings.length - 1; i++) {
      const A = rings[i], B = rings[i + 1], ref = mean([mean(A), mean(B)]);
      A.forEach((a, j) => {
        if (skip.includes(j)) return;
        const k = (j + 1) % A.length;
        face([a, A[k], B[k], B[j]], ref, o);
      });
    }
    const last = rings.length - 1;
    if (caps[0]) face(rings[0], mean(rings[1]), { ...o, ...o.start });
    if (caps[1]) face(rings[last], mean(rings[last - 1]), { ...o, ...o.end });
  }

  const ring = (x, w, zt, zb) => {
    const h = zt - zb;
    return [[0, zt], [.6 * w, zt - .1 * h], [w, zb + .55 * h], [.7 * w, zb + .1 * h],
            [0, zb], [-.7 * w, zb + .1 * h], [-w, zb + .55 * h], [-.6 * w, zt - .1 * h]]
      .map(([y, z]) => [x, y, z]);
  };
  const circ = (x, yc, zc, r, n = 8) =>
    Array.from({ length: n }, (_, i) => [x, yc + r * Math.cos(TAU * i / n), zc + r * Math.sin(TAU * i / n)]);
  const rect = (x, y0, y1, z0, z1, k) =>
    [[x, y0 * k, z0], [x, y1 * k, z0], [x, y1 * k, z1], [x, y0 * k, z1]];
  const poly = (pts, z, k) => pts.map(([x, y]) => [x, y * k, z]);

  // Fuselage and radome.
  loft([ring(-20, 5.2, 2.8, -2.8), ring(-12, 6.6, 3.4, -3.4), ring(0, 6.2, 4, -3.2),
        ring(10, 4.8, 3.2, -2.6), ring(20, 2.8, 1.8, -1.4)],
       { color: P.hull, caps: [true, false] });
  loft([ring(20, 2.8, 1.8, -1.4), ring(25, 1.4, .9, -.7), ring(28.5, .15, .1, -.1)],
       { color: P.dark, caps: [false, true] });

  // Canopy.
  const bubble = (x, w, top, base) => {
    const mid = base + .6 * (top - base);
    return [[x, -w, base], [x, -.9 * w, mid], [x, -.4 * w, top],
            [x, .4 * w, top], [x, .9 * w, mid], [x, w, base]];
  };
  loft([bubble(3, 2.2, 6.2, 3.2), bubble(8, 2.6, 7.2, 2.8), bubble(13, 2.0, 5.6, 2.2),
        bubble(18, .9, 3.9, 1.4), bubble(20.5, .2, 2.4, 1.5)],
       { color: P.glass, gloss: true });

  for (const k of [-1, 1]) {
    // Intakes: dark mouth, hull-coloured trunk.
    loft([rect(14, 3.0, 5.6, -2.6, .6, k), rect(6, 4.6, 7.0, -3.4, .8, k)],
         { color: P.hull, caps: [true, false], start: { color: P.dark, flat: true } });

    // Swept wing in two pieces so the tip can carry the accent colour.
    const root = [[5, 5], [-3.25, 17], [-12.5, 17], [-14, 5]];
    const tip = [[-3.25, 17], [-6, 21], [-12, 21], [-12.5, 17]];
    loft([poly(root, .4, k), poly(root, -.4, k)], { color: P.wing, skip: [1, 3] });
    loft([poly(tip, .4, k), poly(tip, -.4, k)], { color: P.accent, skip: [3] });

    // Tailplane, slightly below the wing.
    const stab = [[-12.5, 5.5], [-21, 16], [-26, 16], [-24.5, 5.5]];
    loft([poly(stab, -.9, k), poly(stab, -1.5, k)], { color: P.wing });

    // Canted fin: lower body plus accent tip.
    const A = [-8, 4.3 * k, 2.8], B = [-20, 4.3 * k, 2.4];
    const C = [-25, 8.6 * k, 12], D = [-17, 8.6 * k, 12];
    const Bm = lerp3(B, C, .72), Am = lerp3(A, D, .72);
    const thick = r => [r, r.map(([x, y, z]) => [x, y + .9, z])];
    loft(thick([A, B, Bm, Am]), { color: P.fin, skip: [2] });
    loft(thick([Am, Bm, C, D]), { color: P.accent, skip: [0] });

    // Engine: nozzle, accent rim, then a three-stage afterburner flame.
    const yc = 3 * k, zc = -.2;
    loft([circ(-19, yc, zc, 3.3), circ(-23, yc, zc, 3.1), circ(-25, yc, zc, 2.6)],
         { color: P.metal, caps: [false, false] });
    loft([circ(-25, yc, zc, 2.75), circ(-26.2, yc, zc, 2.55)],
         { color: P.accent, caps: [false, false] });
    const flame = [[-26.2, 1.9], [-27.6, 1.5], [-29.3, .9], [-30.6, 0]];
    ['#ffe8a0', '#ffb040', '#ff6a2a'].forEach((c, i) =>
      loft([circ(flame[i][0], yc, zc, flame[i][1]), circ(flame[i + 1][0], yc, zc, flame[i + 1][1])],
           { color: hex(c), flat: true, caps: [false, false] }));
  }
  return faces;
}

function shade(f, lam) {
  if (f.flat) return f.color;
  if (f.gloss && lam > .93) return SPECULAR;
  const t = TONES[Math.max(0, Math.min(4, Math.floor((lam + .3) * 4.5)))];
  return t < 0 ? mix(f.color, SHADOW, -t) : mix(f.color, HILITE, t);
}

function renderBank(accent, angle) {
  const s = Math.sin(angle), c = Math.cos(angle);
  // Roll about the nose axis: [nose, screen-down, depth toward viewer].
  const toView = ([x, y, z]) => [x, y * s - z * c, y * c + z * s];

  const visible = [];
  for (const f of buildMesh(accent)) {
    const n = toView(f.n);
    if (dot(n, VIEW) <= 1e-6) continue;           // back face
    const p = f.pts.map(toView);
    const depth = p.reduce((t, q) => t + q[2] + SKEW * q[0], 0) / p.length;
    visible.push({ f, n, p, depth });
  }
  visible.sort((a, b) => a.depth - b.depth);      // far to near

  const buf = new Array(SIZE * SIZE).fill(null);
  for (const { f, n, p } of visible) {
    const pts = p.map(([x, u, d]) => [MID + x - SKEW * d, MID + u]);
    const col = css(shade(f, dot(n, LIGHT)));
    const ys = pts.map(q => q[1]);
    const y0 = Math.max(0, Math.floor(Math.min(...ys)));
    const y1 = Math.min(SIZE, Math.ceil(Math.max(...ys)));
    for (let j = y0; j < y1; j++) {
      const row = j + .5, cuts = [];
      pts.forEach(([x, y], i) => {
        const [X, Y] = pts[(i + 1) % pts.length];
        if ((y > row) !== (Y > row)) cuts.push(x + (X - x) * (row - y) / (Y - y));
      });
      cuts.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cuts.length; i += 2) {
        const a = Math.max(0, Math.round(cuts[i])), b = Math.min(SIZE, Math.round(cuts[i + 1]));
        for (let x = a; x < b; x++) buf[j * SIZE + x] = col;
      }
    }
  }

  // 1px outline around the silhouette.
  const out = buf.slice();
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    if (buf[y * SIZE + x]) continue;
    if ((x > 0 && buf[y * SIZE + x - 1]) || (x < SIZE - 1 && buf[y * SIZE + x + 1]) ||
        (y > 0 && buf[(y - 1) * SIZE + x]) || (y < SIZE - 1 && buf[(y + 1) * SIZE + x]))
      out[y * SIZE + x] = OUTLINE;
  }

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE;) {
      const col = out[y * SIZE + x];
      if (!col) { x++; continue; }
      let e = x + 1;
      while (e < SIZE && out[y * SIZE + e] === col) e++;
      ctx.fillStyle = col;
      ctx.fillRect(x, y, e - x, 1);
      x = e;
    }
  }
  return canvas;
}

export function drawJet(ctx, jet, point, next, reverse, progress = 0, roll = 0) {
  const heading = Math.atan2(next.y - point.y, next.x - point.x);
  const bank = .74 + .22 * Math.sin(TAU * progress) + .13 * Math.abs(Math.sin(heading));
  const spin = roll > 0 && roll < 1 ? TAU * (roll * roll * (3 - 2 * roll)) : 0;
  const key = Math.round((bank + spin) * frames / TAU) % frames;
  if (!jet.cache.has(key)) jet.cache.set(key, renderBank(jet.accent, key * TAU / frames));
  ctx.save();
  ctx.translate(Math.round(point.x), Math.round(point.y));
  ctx.rotate(heading);
  if (reverse) ctx.scale(1, -1);
  ctx.drawImage(jet.cache.get(key), -32, -32);
  ctx.restore();
}
