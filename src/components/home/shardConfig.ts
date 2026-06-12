/**
 * Shared geometry + choreography timing for the glass-shard finale.
 * The DOM timeline (captions/cracks/finale) and the WebGL scene both
 * read from here so they stay in lock-step.
 */

/** Frame dimensions in world units (the assembled pane). */
export const FRAME_W = 4;
export const FRAME_H = 2.5;

/**
 * A real shatter pattern: cracks radiate from an impact point at
 * (52%, 46%) to six points on the perimeter. The six shards partition
 * the frame exactly — converged, they fuse into one complete pane.
 */
export const IMPACT = { x: 52, y: 46 };

export interface ShardDef {
  /** Polygon in percent coordinates of the frame. */
  poly: [number, number][];
  /** Label anchor (percent). */
  cx: number;
  cy: number;
  /** Glass tint. */
  tint: string;
}

export const shardDefs: ShardDef[] = [
  {
    poly: [[0, 0], [35, 0], [52, 46], [0, 40]],
    cx: 20, cy: 21, tint: "#5b9dff",
  },
  {
    poly: [[35, 0], [78, 0], [52, 46]],
    cx: 55, cy: 15, tint: "#a78bfa",
  },
  {
    poly: [[78, 0], [100, 0], [100, 55], [52, 46]],
    cx: 82, cy: 33, tint: "#f472b6",
  },
  {
    poly: [[100, 55], [100, 100], [62, 100], [52, 46]],
    cx: 78, cy: 74, tint: "#22d3ee",
  },
  {
    poly: [[62, 100], [20, 100], [52, 46]],
    cx: 45, cy: 81, tint: "#fbbf24",
  },
  {
    poly: [[20, 100], [0, 100], [0, 40], [52, 46]],
    cx: 16, cy: 70, tint: "#a78bfa",
  },
];

/** Crack endpoints on the perimeter, for the DOM seam overlay. */
export const crackEnds = [
  { x: 35, y: 0 },
  { x: 78, y: 0 },
  { x: 100, y: 55 },
  { x: 62, y: 100 },
  { x: 20, y: 100 },
  { x: 0, y: 40 },
];

/** Percent → world (frame centered on origin, y up). */
export function pctToWorld(px: number, py: number): [number, number] {
  return [((px - 50) / 100) * FRAME_W, ((50 - py) / 100) * FRAME_H];
}

/** Constellation slots — a circle around the stage, gentle tilts only. */
export const slots = shardDefs.map((_, i) => {
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  return {
    x: Math.cos(angle) * 2.0,
    y: Math.sin(angle) * 1.3,
    z: -0.4,
    rotX: i % 3 === 0 ? 0.14 : -0.12,
    rotY: i % 2 === 0 ? 0.34 : -0.3,
    rotZ: i % 2 === 0 ? -0.08 : 0.09,
  };
});

/** Small unlabeled fragments drifting at the edges of the break. */
export interface MiniDef {
  poly: [number, number][]; // local units (~0.5 scale)
  pos: [number, number, number];
  tint: string;
  phase: number;
}

export const miniDefs: MiniDef[] = [
  { poly: [[0, 0], [0.55, 0.12], [0.18, 0.5]], pos: [-2.7, 1.1, -0.6], tint: "#5b9dff", phase: 0.4 },
  { poly: [[0.1, 0], [0.5, 0.3], [0, 0.45]], pos: [2.75, 1.25, -0.9], tint: "#a78bfa", phase: 1.7 },
  { poly: [[0, 0.1], [0.6, 0], [0.35, 0.55]], pos: [2.6, -1.05, -0.3], tint: "#f472b6", phase: 2.9 },
  { poly: [[0.2, 0], [0.55, 0.5], [0, 0.4]], pos: [-2.65, -1.2, -0.8], tint: "#22d3ee", phase: 4.1 },
  { poly: [[0, 0], [0.45, 0.1], [0.25, 0.5]], pos: [0.2, -1.75, -1.1], tint: "#fbbf24", phase: 5.3 },
];

/* ------------------------------------------------------------------ */
/*  Choreography timing (unit time; TOTAL maps to scroll progress 1)  */
/* ------------------------------------------------------------------ */
export const N = shardDefs.length;
export const STEP = 0.9;
export const STAGE_DUR = 0.6;
export const RECEDE_DUR = 0.65;

export const tIn = (i: number) => i * STEP;
export const tRecede = (i: number) =>
  i < N - 1 ? tIn(i) + STEP : tIn(i) + STEP * 0.85;

export const HOLD_AT = N * STEP + 0.35; // 5.75 — full constellation
export const CONVERGE_AT = 6.3;
export const CONVERGE_STAGGER = 0.06;
export const CONVERGE_DUR = 0.9;
export const CRACKS_AT = 7.3;
export const FINALE_AT = 7.5;
export const TOTAL = 8.0;
