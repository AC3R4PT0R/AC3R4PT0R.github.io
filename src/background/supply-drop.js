const clamp = x => Math.min(1, Math.max(0, x));
const round = Math.round;

const ink = '#14221f';
const dark = '#36443e';
const olive = '#73846c';
const light = '#aaba95';
const amber = '#f8ba64';
const cream = '#f5e3ad';

function brush(ctx) {
  function rect(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(round(x), round(y), round(w), round(h));
  }

  function line(x, y, X, Y, c) {
    const n = Math.max(
      1,
      Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y)))
    );

    for (let i = 0; i <= n; i++) {
      rect(
        x + (X - x) * i / n,
        y + (Y - y) * i / n,
        1,
        1,
        c
      );
    }
  }

  function poly(c, ...points) {
    const ys = points.map(p => p[1]);
    const bottom = Math.max(...ys);

    for (let y = Math.min(...ys); y < bottom; y++) {
      const cuts = [];

      let [a, b] = points.at(-1);

      for (const [x, Y] of points) {
        if ((b > y) !== (Y > y)) {
          cuts.push(
            round(a + (x - a) * (y - b) / (Y - b))
          );
        }

        a = x;
        b = Y;
      }

      cuts.sort((a, b) => a - b);

      for (let i = 0; i < cuts.length; i += 2) {
        rect(
          cuts[i],
          y,
          cuts[i + 1] - cuts[i],
          1,
          c
        );
      }
    }
  }

  return { rect, line, poly };
}


// C-130 Hercules

const OX = 86;
const OY = 56;
const CW = 170;
const CH = 104;

const margin = 80;
const ramp = 58;

const shade = '#485958';
const seam = '#626f6c';
const skin = '#88958a';
const topcoat = '#a9b4a2';

const rim = '#d6dcc0';
const glass = '#122c35';
const glint = '#81b8bd';
const black = '#192929';

let sprites;


function tools(ctx) {
  const {
    rect: r,
    line,
    poly: P
  } = brush(ctx);

  function shape(c, ...pts) {
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1]
    ]) {
      P(
        black,
        ...pts.map(([x, y]) => [x + a, y + b])
      );
    }

    P(c, ...pts);
  }

  return { r, line, P, shape };
}


// Turboprop engine housing

function engine(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);

  const { r, line, P, shape } = tools(ctx);

  shape(
    seam,
    [-24, 0],
    [-18, -3],
    [-5, -5],
    [-2, -4],
    [0, -2],
    [0, 3],
    [-3, 5],
    [-13, 4],
    [-20, 2]
  );

  P(
    skin,
    [-22, 0],
    [-16, -3],
    [-5, -5],
    [-2, -3],
    [-2, 0],
    [-14, 2]
  );

  line(-17, -2, -6, -4, topcoat);

  r(-8, -4, 5, 1, rim);
  r(-8, -3, 1, 6, seam);

  r(-15, 2, 10, 1, shade);

  r(-5, -2, 4, 6, black);
  r(-5, -3, 3, 1, topcoat);
  r(-4, 3, 3, 1, shade);

  r(-21, 1, 6, 2, black);
  r(-19, 1, 3, 1, '#a68562');

  ctx.restore();
}


// Far wing and horizontal stabiliser

function far(ctx) {
  const { shape, line, r, P } = tools(ctx);

  shape(
    seam,
    [-63, -10],
    [-46, -10],
    [-32, -25],
    [-42, -25]
  );

  line(-46, -11, -32, -25, topcoat);

  shape(
    seam,
    [-14, -11],
    [31, -48],
    [43, -48],
    [17, -11]
  );

  P(
    skin,
    [-6, -12],
    [35, -47],
    [43, -47],
    [17, -11]
  );

  line(16, -12, 43, -48, rim);
  line(8, -30, 29, -30, shade);
  line(24, -41, 37, -41, shade);

  r(40, -49, 3, 2, '#85f4ac');

  engine(ctx, 48, -36);
  engine(ctx, 36, -22);
}


// Main aircraft body

function near(ctx) {
  const { shape, line, r, P } = tools(ctx);

  // Vertical stabiliser

  shape(
    skin,
    [-62, -8],
    [-65, -44],
    [-51, -44],
    [-31, -17],
    [-16, -12],
    [-15, -8]
  );

  P(
    seam,
    [-65, -43],
    [-59, -43],
    [-55, -12],
    [-62, -10]
  );

  line(-58, -42, -55, -13, shade);
  line(-51, -44, -31, -17, rim);
  line(-31, -17, -16, -12, topcoat);

  r(-65, -44, 14, 2, black);
  r(-64, -42, 14, 2, '#dc9246');
  r(-63, -40, 14, 1, cream);

  // ND tail markings

  [
    '100101110',
    '110101001',
    '101101001',
    '100101001',
    '100101110'
  ].forEach((row, j) => {
    [...row].forEach((v, i) => {
      if (v === '1') {
        r(i - 56, j - 32, 1, 1, black);
      }
    });
  });

  r(-55, -25, 7, 1, shade);
  r(-55, -23, 4, 1, shade);

  // Fuselage

  shape(
    skin,
    [-69, -10],
    [-45, -12],
    [-26, -13],
    [35, -13],
    [41, -12],
    [47, -9],
    [52, -4],
    [58, -3],
    [63, 0],
    [65, 4],
    [64, 7],
    [59, 10],
    [48, 12],
    [-26, 12],
    [-38, 7],
    [-47, 0],
    [-66, -6]
  );

  P(
    topcoat,
    [-68, -10],
    [-27, -13],
    [35, -13],
    [44, -10],
    [49, -6],
    [32, -7],
    [-44, -7]
  );

  P(
    seam,
    [-57, -5],
    [-32, 0],
    [57, 1],
    [63, 6],
    [52, 11],
    [-26, 11],
    [-43, 2]
  );

  P(
    shade,
    [-39, 3],
    [-21, 7],
    [55, 7],
    [59, 9],
    [48, 12],
    [-26, 12]
  );

  line(-59, -11, -25, -13, rim);
  line(-25, -13, 36, -13, rim);
  line(36, -13, 44, -10, rim);

  line(-29, 0, 50, 0, shade);

  // Nose and radome

  P(
    black,
    [53, -3],
    [59, -2],
    [64, 1],
    [65, 5],
    [62, 8],
    [56, 9],
    [54, 5]
  );

  line(55, -3, 61, -1, skin);
  line(56, -1, 62, 1, shade);

  // Cockpit windows

  P(
    glass,
    [33, -10],
    [42, -10],
    [47, -8],
    [52, -3],
    [34, -4]
  );

  line(34, -9, 42, -9, glint);
  line(45, -8, 49, -5, glint);

  line(38, -10, 39, -4, topcoat);
  line(44, -10, 46, -4, topcoat);

  r(48, -1, 3, 2, glass);
  r(36, -2, 4, 1, shade);

  // Crew access door

  r(22, -6, 8, 15, shade);
  r(23, -5, 6, 13, skin);

  r(24, -4, 4, 3, glass);
  r(24, -4, 3, 1, glint);
  r(27, 2, 2, 1, black);

  // Cabin windows

  for (const x of [-31, -23, 16, 33]) {
    r(x, -4, 3, 3, shade);
    r(x, -4, 2, 2, black);
  }

  r(39, 3, 8, 1, black);
  r(40, 5, 5, 1, shade);

  r(55, 8, 2, 1, cream);

  // Antenna

  r(28, -16, 1, 3, black);
  r(27, -15, 1, 2, shade);

  // Landing gear fairing

  shape(
    shade,
    [-22, 8],
    [-15, 4],
    [9, 4],
    [16, 9],
    [11, 13],
    [-18, 13]
  );

  line(-16, 5, 9, 5, topcoat);

  r(-18, 7, 29, 3, seam);

  for (const x of [-12, -5, 2]) {
    r(x, 7, 1, 5, shade);
  }

  // Open cargo bay

  P(
    black,
    [-53, -3],
    [-40, -1],
    [-31, 11],
    [-45, 10],
    [-53, 5]
  );

  line(-53, -2, -58, 10, seam);
  line(-47, 0, -42, 8, shade);
  line(-42, 1, -37, 8, seam);

  r(-46, 3, 2, 1, amber);

  // Rear loading ramp

  shape(
    shade,
    [-59, 10],
    [-31, 9],
    [-27, 12],
    [-58, 13]
  );

  line(-58, 10, -33, 9, topcoat);
  line(-33, 10, -28, 11, skin);

  for (let x = -58; x < -46; x += 4) {
    r(x, 10, 2, 2, amber);
  }

  // Near horizontal stabiliser

  shape(
    skin,
    [-64, -11],
    [-45, -11],
    [-68, 3],
    [-78, 3]
  );

  line(-68, 2, -46, -11, rim);
  line(-73, 1, -61, -10, seam);

  // Near wing

  shape(
    topcoat,
    [-14, -13],
    [17, -13],
    [-28, 30],
    [-43, 30],
    [-28, 4]
  );

  P(
    seam,
    [-14, -12],
    [-7, -12],
    [-39, 29],
    [-43, 29],
    [-28, 4]
  );

  P(
    skin,
    [-7, -12],
    [14, -12],
    [-29, 29],
    [-38, 29]
  );

  line(-8, -12, -39, 29, shade);
  line(16, -13, -28, 29, rim);

  line(-25, 1, 1, 1, seam);
  line(-34, 15, -14, 15, seam);
  line(-40, 25, -25, 25, seam);

  r(-42, 29, 14, 1, shade);

  // Navigation light

  r(-30, 29, 3, 2, '#ff7358');

  // Near engines

  engine(ctx, 13, 3);
  engine(ctx, -4, 19);
}


// Animated four-blade propellers

function prop(ctx, x, y, t, phase) {
  const { rect: r, line } = brush(ctx);

  const angle = t * 34 + phase;

  ctx.save();
  ctx.translate(x, y);

  ctx.globalAlpha = .15;

  for (let j = -11; j <= 11; j++) {
    const v = round(
      5.5 * Math.sqrt(1 - (j / 11) ** 2)
    );

    r(-v, j, 2 * v + 1, 1, '#d3e1d8');
  }

  for (let i = 0; i < 4; i++) {
    const a = angle + i * Math.PI / 2;

    for (let k = 3; k >= 0; k--) {
      const b = a - k * .14;

      const dx = Math.cos(b) * 5.5;
      const dy = Math.sin(b) * 11 + dx * .4;

      ctx.globalAlpha = k ? .15 : .92;

      line(0, 0, dx, dy, black);
      line(1, 0, dx + 1, dy, shade);
      line(.86 * dx, .86 * dy, dx, dy, cream);
    }
  }

  ctx.globalAlpha = 1;

  r(-2, -2, 4, 5, black);
  r(-1, -1, 4, 3, skin);
  r(-1, -1, 3, 1, rim);
  r(2, 0, 2, 1, topcoat);

  ctx.restore();
}


// Cache static aircraft geometry

function cache(paint) {
  if (typeof document === 'undefined') {
    return null;
  }

  const c = document.createElement('canvas');

  c.width = CW;
  c.height = CH;

  const g = c.getContext('2d');

  g.translate(OX, OY);

  paint(g);

  return c;
}


// Render aircraft

function transport(ctx, x, y, time, scale) {
  sprites ??= [
    cache(far),
    cache(near)
  ];

  ctx.save();

  ctx.translate(round(x), round(y));
  ctx.scale(scale, scale);

  ctx.imageSmoothingEnabled = false;

  const { rect: r } = brush(ctx);

  if (sprites[0]) {
    ctx.drawImage(sprites[0], -OX, -OY);
  } else {
    far(ctx);
  }

  prop(ctx, 48, -36, time, 1);
  prop(ctx, 36, -22, time, 2);

  if (sprites[1]) {
    ctx.drawImage(sprites[1], -OX, -OY);
  } else {
    near(ctx);
  }

  prop(ctx, 13, 3, time, 0);
  prop(ctx, -4, 19, time, 3);

  // Anti-collision lights

  if (time % 1.2 < .14) {
    r(-63, -46, 3, 2, '#ff603d');
    r(0, -15, 3, 2, cream);
  }

  if (time % 1.2 > .6 && time % 1.2 < .69) {
    r(-30, 28, 3, 2, '#fff9db');
  }

  ctx.restore();
}


// Supply crate and parachute

function parcel(ctx, x, y, age, landed, index) {
  const { rect: r, line } = brush(ctx);

  const open =
    clamp((age - .42) / .50) *
    (1 - clamp(landed / .42));

  const sway =
    Math.sin(age * 2.6 + index) * 3 * open;

  if (open > 0) {
    const cx = round(
      x + sway + clamp(landed / .42) * 13
    );

    const cy = round(y - 5 - 19 * open);

    const radius = Math.max(
      1,
      round(13 * Math.sqrt(open))
    );

    // Suspension lines

    for (const k of [-1, -.45, .45, 1]) {
      line(
        cx + radius * k,
        cy,
        x + Math.sign(k) * 4,
        y - 4,
        '#c6bea0'
      );
    }

    // Parachute canopy

    for (let j = -radius; j <= radius; j++) {
      const u = j / radius;

      const h = round(
        10 * open * Math.sqrt(1 - u * u)
      );

      const rib = Math.floor((u + 1) * 2.5);

      const base =
        cy + round(Math.cos(u * 7.85) * open);

      const color = rib % 2
        ? '#dc8944'
        : '#e7d6a6';

      r(
        cx + j,
        cy - h - 1,
        1,
        Math.max(1, base - cy + h + 3),
        dark
      );

      r(
        cx + j,
        cy - h,
        1,
        Math.max(1, base - cy + h + 1),
        color
      );

      r(
        cx + j,
        cy - h,
        1,
        1,
        rib % 2 ? amber : '#fff1c7'
      );
    }
  }

  // Wooden supply crate

  r(x - 6, y - 5, 13, 11, ink);

  r(x - 5, y - 4, 11, 8, '#906137');
  r(x - 5, y - 4, 11, 2, '#d4a465');
  r(x - 5, y + 3, 11, 1, '#bd8749');

  for (const dx of [-4, 4]) {
    r(x + dx, y - 4, 1, 9, dark);
  }

  // Supply marking

  r(x - 2, y - 1, 5, 1, cream);
  r(x, y - 3, 1, 5, cream);

  // Landing dust

  if (landed >= 0 && landed < .46) {
    const u = landed / .46;

    ctx.globalAlpha = (1 - u) * .7;

    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        r(
          x + side * (6 + u * (7 + i * 3)),
          y + 3 - Math.sin(u * Math.PI) * (i + 1),
          2,
          2,
          '#ddbb86'
        );
      }
    }

    ctx.globalAlpha = 1;
  }
}


// Flight and supply drop calculations

export function drawSupplyDrop(ctx, w, h, t, count) {
  const scale = Math.min(
    1,
    w / 365,
    h / 155
  );

  const speed = (w + 2 * margin * scale) / 10;

  const offset = (margin + ramp) * scale;

  const altitude = Math.min(
    h * .44,
    Math.max(62 * scale, h * .23)
  );

  const level = s =>
    altitude + 2 * Math.sin(s * 1.25);

  const ground = h - 9;

  const fall = Math.max(
    2.4,
    Math.min(6, h / 75)
  );

  // Keep supply crates clear of the truck.

  const first = w * .08;

  const last = Math.max(
    first,
    Math.min(
      w * .67,
      w - 130 - speed * .29 - fall * 2
    )
  );

  const releases = Array.from(
    { length: count },
    (_, i) => (
      first +
      (last - first) * i / (count - 1) +
      offset
    ) / speed
  );

  const end = Math.max(
    10,
    releases.at(-1) + fall
  ) + 2;

  if (t >= end) {
    return false;
  }

  for (const [i, release] of releases.entries()) {
    const age = t - release;

    if (age < 0) continue;

    const landed = age - fall;

    const elapsed = Math.min(age, fall);

    const x = round(
      release * speed -
      offset +
      speed * .29 * (1 - Math.exp(-elapsed / .29)) +
      elapsed * 2 +
      Math.sin(elapsed * 2.6 + i) *
      2 *
      clamp(elapsed)
    );

    // Initial free fall and parachute deceleration

    const distance = s =>
      s < .5
        ? 2 * s * s
        : s < .8
          ? .5 + 2 * (s - .5) - (s - .5) ** 2 / .6
          : s;

    const start = level(release) + 7 * scale;

    const y = round(
      start +
      (ground - 6 - start) *
      distance(elapsed) /
      fall
    );

    ctx.save();

    ctx.globalAlpha = clamp((end - t) / .7);

    ctx.fillStyle = ink;

    ctx.fillRect(
      x - 7,
      ground,
      15,
      1
    );

    parcel(
      ctx,
      x,
      y,
      age,
      landed,
      i
    );

    ctx.restore();
  }

  if (t <= 10) {
    transport(
      ctx,
      t * speed - margin * scale,
      level(t),
      t,
      scale
    );
  }

  return true;
}


// Supply drop manager

export function createSupplyDrop(anchor, blocked, fps) {
  const layer = document.createElement('canvas');

  layer.setAttribute('aria-hidden', 'true');

  layer.className = 'supply-layer';

  anchor.parentNode?.insertBefore(
    layer,
    anchor
  );

  const ctx = layer.getContext('2d');

  let frame = null;
  let start;
  let last;
  let count;

  function stop() {
    if (frame !== null) {
      cancelAnimationFrame(frame);
    }

    frame = null;

    ctx.clearRect(
      0,
      0,
      layer.width,
      layer.height
    );
  }

  function paint(now) {
    if (blocked()) {
      return stop();
    }

    if (now - last >= 1000 / fps - 1) {
      last = now;

      ctx.clearRect(
        0,
        0,
        layer.width,
        layer.height
      );

      const active = drawSupplyDrop(
        ctx,
        layer.width,
        layer.height,
        Math.max(0, now - start) / 1000,
        count
      );

      if (!active) {
        frame = null;
        return;
      }
    }

    frame = requestAnimationFrame(paint);
  }

  return {
    call() {
      if (blocked() || frame !== null) {
        return;
      }

      count = 4 + Math.floor(Math.random() * 3);

      start = performance.now();

      last = -Infinity;

      frame = requestAnimationFrame(paint);
    },

    resize() {
      layer.style.cssText = anchor.style.cssText;

      layer.width = anchor.width;
      layer.height = anchor.height;
    },

    stop,

    dispose() {
      stop();
      layer.remove();
    }
  };
}