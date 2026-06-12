/**
 * Animated canvas painters — one tiny living scene per shard, baked
 * into the glass as an emissive texture and redrawn every frame.
 * Black = no glow; strokes glow through the material.
 */

export type Painter = (ctx: CanvasRenderingContext2D, t: number) => void;

const TAU = Math.PI * 2;
const frac = (x: number) => x - Math.floor(x);
const smooth = (u: number) => u * u * (3 - 2 * u);

/** Deterministic PRNG so layouts are stable across renders. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let z = Math.imul(a ^ (a >>> 15), 1 | a);
    z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const WHITE = (a: number) => `rgba(225,230,255,${a})`;

/* ------------------------------------------------------------------ */
/*  01 — circuit board: pulses travel the traces                      */
/* ------------------------------------------------------------------ */
function circuit(tint: string, w: number, h: number): Painter {
  const rnd = mulberry32(7);
  const gx = w / 12;
  const gy = h / 8;
  const paths: { pts: [number, number][]; len: number[]; total: number }[] = [];

  for (let i = 0; i < 10; i++) {
    let x = Math.round(1 + rnd() * 10) * gx;
    let y = Math.round(1 + rnd() * 6) * gy;
    const pts: [number, number][] = [[x, y]];
    let horizontal = rnd() > 0.5;
    for (let s = 0; s < 3 + Math.floor(rnd() * 2); s++) {
      const step = (1 + Math.floor(rnd() * 3)) * (rnd() > 0.5 ? 1 : -1);
      if (horizontal) x = Math.min(w - gx, Math.max(gx, x + step * gx));
      else y = Math.min(h - gy, Math.max(gy, y + step * gy));
      pts.push([x, y]);
      horizontal = !horizontal;
    }
    const len: number[] = [0];
    let total = 0;
    for (let p = 1; p < pts.length; p++) {
      total += Math.hypot(pts[p][0] - pts[p - 1][0], pts[p][1] - pts[p - 1][1]);
      len.push(total);
    }
    if (total > 0) paths.push({ pts, len, total });
  }

  return (ctx, t) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    ctx.lineWidth = 1.4;
    ctx.strokeStyle = WHITE(0.16);
    for (const p of paths) {
      ctx.beginPath();
      ctx.moveTo(p.pts[0][0], p.pts[0][1]);
      for (let i = 1; i < p.pts.length; i++) ctx.lineTo(p.pts[i][0], p.pts[i][1]);
      ctx.stroke();
      for (const end of [p.pts[0], p.pts[p.pts.length - 1]]) {
        ctx.beginPath();
        ctx.arc(end[0], end[1], 3, 0, TAU);
        ctx.stroke();
      }
    }

    // Pulses
    for (let i = 0; i < paths.length; i++) {
      const p = paths[i];
      const d = frac(t * 0.12 + i * 0.137) * p.total;
      let seg = 1;
      while (seg < p.len.length && p.len[seg] < d) seg++;
      const u = (d - p.len[seg - 1]) / (p.len[seg] - p.len[seg - 1] || 1);
      const x = p.pts[seg - 1][0] + (p.pts[seg][0] - p.pts[seg - 1][0]) * u;
      const y = p.pts[seg - 1][1] + (p.pts[seg][1] - p.pts[seg - 1][1]) * u;
      ctx.shadowColor = tint;
      ctx.shadowBlur = 10;
      ctx.fillStyle = rgba(tint, 0.95);
      ctx.beginPath();
      ctx.arc(x, y, 2.6, 0, TAU);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  };
}

/* ------------------------------------------------------------------ */
/*  02 — code that types itself                                       */
/* ------------------------------------------------------------------ */
function code(tint: string, w: number, h: number): Painter {
  const rnd = mulberry32(21);
  const rows = 12;
  const rowH = h / (rows + 1);
  const lines = Array.from({ length: rows }, (_, r) => {
    const indent = [0, 1, 1, 2, 2, 3, 2, 1, 1, 2, 1, 0][r];
    const tokens = Array.from(
      { length: 2 + Math.floor(rnd() * 3) },
      () => 0.05 + rnd() * 0.12,
    );
    return { indent, tokens };
  });
  const total = lines.reduce((s, l) => s + l.tokens.length, 0);

  return (ctx, t) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    const visible = frac(t * 0.045) * (total + 8);
    let idx = 0;
    let cursor: [number, number] | null = null;

    for (let r = 0; r < rows; r++) {
      const { indent, tokens } = lines[r];
      const y = (r + 0.5) * rowH;
      // line-number tick
      ctx.fillStyle = WHITE(0.12);
      ctx.fillRect(w * 0.035, y, w * 0.018, 2);

      let x = w * 0.09 + indent * w * 0.05;
      for (const tw of tokens) {
        const tokenW = tw * w;
        let drawW = 0;
        if (idx + 1 <= visible) drawW = tokenW;
        else if (idx < visible) drawW = tokenW * (visible - idx);
        if (drawW > 0) {
          ctx.fillStyle = idx % 3 === 0 ? rgba(tint, 0.45) : WHITE(0.22);
          ctx.beginPath();
          ctx.roundRect(x, y - rowH * 0.19, drawW, rowH * 0.38, 2);
          ctx.fill();
          if (drawW < tokenW) cursor = [x + drawW + 3, y];
        }
        x += tokenW + w * 0.018;
        idx++;
      }
      if (!cursor && Math.floor(visible) === idx) cursor = [x, y];
    }

    if (cursor && Math.sin(t * 7) > -0.2) {
      ctx.fillStyle = rgba(tint, 0.9);
      ctx.fillRect(cursor[0], cursor[1] - rowH * 0.25, 2.5, rowH * 0.5);
    }
  };
}

/* ------------------------------------------------------------------ */
/*  03 — product wireframe with a wandering cursor                    */
/* ------------------------------------------------------------------ */
function product(tint: string, w: number, h: number): Painter {
  const els = [
    { x: 0.06, y: 0.06, w: 0.88, h: 0.1 }, // nav
    { x: 0.06, y: 0.22, w: 0.2, h: 0.7 }, // sidebar
    { x: 0.32, y: 0.22, w: 0.28, h: 0.3 }, // card A
    { x: 0.66, y: 0.22, w: 0.28, h: 0.3 }, // card B
    { x: 0.32, y: 0.58, w: 0.62, h: 0.34 }, // panel
    { x: 0.76, y: 0.76, w: 0.15, h: 0.1 }, // button
  ].map((e) => ({ x: e.x * w, y: e.y * h, w: e.w * w, h: e.h * h }));
  const route = [0, 2, 5, 3, 1, 4];

  return (ctx, t) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    const tt = t * 0.28;
    const i = Math.floor(tt) % route.length;
    const u = smooth(frac(tt));
    const target = route[(i + 1) % route.length];

    els.forEach((e, ix) => {
      const hot = ix === target;
      ctx.lineWidth = hot ? 1.8 : 1.1;
      ctx.strokeStyle = hot ? rgba(tint, 0.7) : WHITE(0.18);
      if (hot) {
        ctx.fillStyle = rgba(tint, 0.08 + 0.05 * Math.sin(t * 3));
        ctx.beginPath();
        ctx.roundRect(e.x, e.y, e.w, e.h, 4);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.roundRect(e.x, e.y, e.w, e.h, 4);
      ctx.stroke();
    });

    // detail lines
    ctx.fillStyle = WHITE(0.14);
    for (let r = 0; r < 4; r++)
      ctx.fillRect(els[1].x + 8, els[1].y + 14 + r * 16, els[1].w - 16, 3);
    ctx.fillRect(els[2].x + 8, els[2].y + 10, els[2].w * 0.5, 4);
    ctx.fillRect(els[3].x + 8, els[3].y + 10, els[3].w * 0.5, 4);
    ctx.fillRect(els[4].x + 8, els[4].y + 12, els[4].w * 0.7, 4);
    ctx.fillRect(els[4].x + 8, els[4].y + 24, els[4].w * 0.45, 4);

    // cursor
    const a = els[route[i]];
    const b = els[target];
    const cx = a.x + a.w / 2 + (b.x + b.w / 2 - a.x - a.w / 2) * u;
    const cy = a.y + a.h / 2 + (b.y + b.h / 2 - a.y - a.h / 2) * u;
    if (u > 0.82) {
      const ru = (u - 0.82) / 0.18;
      ctx.strokeStyle = rgba(tint, (1 - ru) * 0.6);
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + ru * 14, 0, TAU);
      ctx.stroke();
    }
    ctx.fillStyle = WHITE(0.9);
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, TAU);
    ctx.fill();
  };
}

/* ------------------------------------------------------------------ */
/*  04 — neural net, signals firing through it                        */
/* ------------------------------------------------------------------ */
function neural(tint: string, w: number, h: number): Painter {
  const rnd = mulberry32(33);
  const layers = [4, 5, 3].map((count, li) =>
    Array.from({ length: count }, (_, ni) => ({
      x: w * (0.15 + li * 0.35),
      y: h * (0.14 + (0.72 * (ni + 0.5)) / count),
    })),
  );
  const edges: { a: { x: number; y: number }; b: { x: number; y: number }; ph: number }[] = [];
  for (let li = 0; li < layers.length - 1; li++) {
    for (const a of layers[li]) {
      for (const b of layers[li + 1]) {
        if (rnd() < 0.6) edges.push({ a, b, ph: rnd() });
      }
    }
  }

  return (ctx, t) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    ctx.lineWidth = 1;
    ctx.strokeStyle = WHITE(0.1);
    for (const e of edges) {
      ctx.beginPath();
      ctx.moveTo(e.a.x, e.a.y);
      ctx.lineTo(e.b.x, e.b.y);
      ctx.stroke();
    }

    // signals
    for (const e of edges) {
      const p = frac(t * 0.22 + e.ph);
      const x = e.a.x + (e.b.x - e.a.x) * p;
      const y = e.a.y + (e.b.y - e.a.y) * p;
      ctx.fillStyle = rgba(tint, 0.8 * Math.sin(Math.PI * p));
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, TAU);
      ctx.fill();
    }

    layers.forEach((layer, li) => {
      layer.forEach((n, ni) => {
        const glow = 0.5 + 0.5 * Math.sin(t * 1.8 + li * 1.1 + ni * 0.7);
        ctx.fillStyle = rgba(tint, 0.12 + 0.3 * glow);
        ctx.strokeStyle = WHITE(0.35);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 4.5 + glow, 0, TAU);
        ctx.fill();
        ctx.stroke();
      });
    });
  };
}

/* ------------------------------------------------------------------ */
/*  05 — easing curves with riders                                    */
/* ------------------------------------------------------------------ */
function motionCurves(tint: string, w: number, h: number): Painter {
  const m = 0.14;
  const px = (x: number) => w * (m + x * (1 - 2 * m));
  const py = (y: number) => h * (1 - m - y * (1 - 2 * m));
  const fns = [
    (x: number) => 1 - (1 - x) ** 3,
    (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2),
    (x: number) => Math.min(1.12, x + 0.22 * Math.sin(x * Math.PI * 2) * (1 - x) * 2),
  ];
  const alphas = [0.3, 0.42, 0.2];

  return (ctx, t) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    // axes
    ctx.strokeStyle = WHITE(0.14);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.moveTo(px(0), py(0));
    ctx.lineTo(px(1), py(0));
    ctx.moveTo(px(0), py(0));
    ctx.lineTo(px(0), py(1));
    ctx.stroke();
    ctx.setLineDash([]);

    fns.forEach((f, fi) => {
      ctx.strokeStyle = fi === 1 ? rgba(tint, alphas[fi]) : WHITE(alphas[fi]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let s = 0; s <= 40; s++) {
        const x = s / 40;
        if (s === 0) ctx.moveTo(px(x), py(f(x)));
        else ctx.lineTo(px(x), py(f(x)));
      }
      ctx.stroke();

      // rider + trail
      const head = frac(t * 0.21 + fi * 0.33);
      for (let j = 10; j >= 0; j--) {
        const x = head - j * 0.014;
        if (x < 0) continue;
        ctx.fillStyle = rgba(tint, (1 - j / 10) * 0.7);
        ctx.beginPath();
        ctx.arc(px(x), py(f(x)), 2.6 - j * 0.18, 0, TAU);
        ctx.fill();
      }
    });
  };
}

/* ------------------------------------------------------------------ */
/*  06 — the missing piece, waiting                                   */
/* ------------------------------------------------------------------ */
function missing(tint: string, w: number, h: number): Painter {
  const marks = [0.22, 0.4, 0.58, 0.74, 0.5].map((x, i) => ({ x, ph: i * 0.21 }));

  return (ctx, t) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    // marching dashed slot
    ctx.strokeStyle = rgba(tint, 0.55);
    ctx.lineWidth = 1.6;
    ctx.setLineDash([8, 7]);
    ctx.lineDashOffset = -t * 22;
    ctx.beginPath();
    ctx.roundRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68, 10);
    ctx.stroke();
    ctx.setLineDash([]);

    // pulsing plus
    const pulse = 0.45 + 0.3 * Math.sin(t * 2.2);
    const arm = Math.min(w, h) * 0.085 * (1 + 0.08 * Math.sin(t * 2.2));
    ctx.strokeStyle = rgba(tint, pulse + 0.2);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(w / 2 - arm, h / 2);
    ctx.lineTo(w / 2 + arm, h / 2);
    ctx.moveTo(w / 2, h / 2 - arm);
    ctx.lineTo(w / 2, h / 2 + arm);
    ctx.stroke();

    // drifting question marks
    ctx.font = `${Math.round(h * 0.1)}px monospace`;
    ctx.textAlign = "center";
    for (const q of marks) {
      const p = frac(t * 0.07 + q.ph);
      ctx.fillStyle = rgba(tint, Math.sin(Math.PI * p) * 0.4);
      ctx.fillText("?", q.x * w, h * (0.9 - 0.7 * p));
    }
  };
}

/* ------------------------------------------------------------------ */

export function createPainter(
  index: number,
  tint: string,
  w: number,
  h: number,
): Painter {
  switch (index) {
    case 0:
      return circuit(tint, w, h);
    case 1:
      return code(tint, w, h);
    case 2:
      return product(tint, w, h);
    case 3:
      return neural(tint, w, h);
    case 4:
      return motionCurves(tint, w, h);
    default:
      return missing(tint, w, h);
  }
}
