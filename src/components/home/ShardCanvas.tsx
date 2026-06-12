"use client";

import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Html } from "@react-three/drei";
import {
  shardDefs,
  miniDefs,
  slots,
  pctToWorld,
  tIn,
  tRecede,
  STAGE_DUR,
  RECEDE_DUR,
  CONVERGE_AT,
  CONVERGE_STAGGER,
  CONVERGE_DUR,
  TOTAL,
  type ShardDef,
  type MiniDef,
} from "./shardConfig";
import { createPainter } from "./shardPainters";

/* ------------------------------------------------------------------ */
/*  Keyframe engine                                                   */
/* ------------------------------------------------------------------ */

type Vec3 = [number, number, number];

interface Key {
  t: number;
  pos: Vec3;
  rot: Vec3;
  scale: number;
  /** Easing applied across the segment ENDING at this key. */
  ease?: (u: number) => number;
}

const easeOut2 = (u: number) => 1 - (1 - u) * (1 - u);
const easeInOut3 = (u: number) =>
  u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2;

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerp3 = (a: Vec3, b: Vec3, u: number): Vec3 => [
  lerp(a[0], b[0], u),
  lerp(a[1], b[1], u),
  lerp(a[2], b[2], u),
];

function sample(keys: Key[], t: number) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].t) {
      const a = keys[i - 1];
      const b = keys[i];
      const span = b.t - a.t || 1;
      const u = (b.ease ?? ((x: number) => x))((t - a.t) / span);
      return {
        t,
        pos: lerp3(a.pos, b.pos, u),
        rot: lerp3(a.rot, b.rot, u),
        scale: lerp(a.scale, b.scale, u),
      };
    }
  }
  return keys[keys.length - 1];
}

function buildKeys(i: number, home: Vec3): Key[] {
  const s = slots[i];
  const spawnPos: Vec3 = [s.x * 1.5, -3.4, 0.5];
  const spawnRot: Vec3 = [-0.55, i % 2 ? -0.7 : 0.7, 0.2];
  const stagePos: Vec3 = [0, 0, 0.85];
  const slotPos: Vec3 = [s.x, s.y, s.z];
  const slotRot: Vec3 = [s.rotX, s.rotY, s.rotZ];
  const cAt = CONVERGE_AT + i * CONVERGE_STAGGER;

  return [
    { t: 0, pos: spawnPos, rot: spawnRot, scale: 0.9 },
    { t: tIn(i), pos: spawnPos, rot: spawnRot, scale: 0.9 },
    {
      t: tIn(i) + STAGE_DUR,
      pos: stagePos,
      rot: [0, 0, 0],
      scale: 1.1,
      ease: easeOut2,
    },
    { t: tRecede(i), pos: stagePos, rot: [0, 0, 0], scale: 1.1 },
    {
      t: tRecede(i) + RECEDE_DUR,
      pos: slotPos,
      rot: slotRot,
      scale: 0.5,
      ease: easeInOut3,
    },
    { t: cAt, pos: slotPos, rot: slotRot, scale: 0.5 },
    {
      t: cAt + CONVERGE_DUR,
      pos: home,
      rot: [0, 0, 0],
      scale: 1,
      ease: easeInOut3,
    },
    { t: TOTAL + 0.01, pos: home, rot: [0, 0, 0], scale: 1 },
  ];
}

/* ------------------------------------------------------------------ */
/*  Geometry                                                          */
/* ------------------------------------------------------------------ */

/** Extruded shard with bevelled edges — the bevel is what catches light. */
function buildShardGeometry(def: ShardDef) {
  const [ccx, ccy] = pctToWorld(def.cx, def.cy);
  const shape = new THREE.Shape();
  def.poly.forEach(([px, py], idx) => {
    const [wx, wy] = pctToWorld(px, py);
    if (idx === 0) shape.moveTo(wx - ccx, wy - ccy);
    else shape.lineTo(wx - ccx, wy - ccy);
  });
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.016,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.03);
  return geo;
}

function buildMiniGeometry(def: MiniDef) {
  const shape = new THREE.Shape();
  def.poly.forEach(([x, y], idx) => {
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
}

/* ------------------------------------------------------------------ */
/*  Materials                                                          */
/* ------------------------------------------------------------------ */

function GlassMaterial({
  tint,
  emissiveMap,
}: {
  tint: string;
  emissiveMap?: THREE.Texture;
}) {
  const color = useMemo(
    () => new THREE.Color(tint).lerp(new THREE.Color("#ffffff"), 0.55),
    [tint],
  );
  return (
    <meshPhysicalMaterial
      color={color}
      transmission={1}
      thickness={0.4}
      roughness={0.06}
      ior={1.5}
      clearcoat={1}
      clearcoatRoughness={0.12}
      iridescence={0.35}
      iridescenceIOR={1.3}
      envMapIntensity={1.4}
      attenuationColor={new THREE.Color(tint)}
      attenuationDistance={1.4}
      emissive={emissiveMap ? new THREE.Color("#ffffff") : new THREE.Color("#000000")}
      emissiveIntensity={emissiveMap ? 0.6 : 0}
      emissiveMap={emissiveMap}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Scene pieces                                                      */
/* ------------------------------------------------------------------ */

interface Smooth {
  current: number;
}

/** Lerps the raw scroll progress so the 3D motion matches the scrub feel. */
function Smoother({
  rawRef,
  smoothRef,
}: {
  rawRef: RefObject<number>;
  smoothRef: Smooth;
}) {
  useFrame(() => {
    const target = rawRef.current ?? 0;
    smoothRef.current += (target - smoothRef.current) * 0.14;
  }, -1);
  return null;
}

const facetLabels = [
  { num: "01", label: "knows the machine", missing: false },
  { num: "02", label: "builds it right", missing: false },
  { num: "03", label: "builds the right thing", missing: false },
  { num: "04", label: "makes it smart", missing: false },
  { num: "05", label: "makes it feel good", missing: false },
  { num: "06", label: "your idea goes here", missing: true },
];

/**
 * Animated emissive texture mapped onto a shard's bounding box.
 * ExtrudeGeometry UVs are raw local x/y — the texture transform
 * remaps them to 0..1 across the shard so the art fills it edge to edge.
 */
function useShardArt(def: ShardDef, index: number) {
  const art = useMemo(() => {
    const [ccx, ccy] = pctToWorld(def.cx, def.cy);
    const pts = def.poly.map(([px, py]) => {
      const [wx, wy] = pctToWorld(px, py);
      return [wx - ccx, wy - ccy] as [number, number];
    });
    const minX = Math.min(...pts.map((p) => p[0]));
    const maxX = Math.max(...pts.map((p) => p[0]));
    const minY = Math.min(...pts.map((p) => p[1]));
    const maxY = Math.max(...pts.map((p) => p[1]));
    const bw = maxX - minX || 1;
    const bh = maxY - minY || 1;

    const W = 384;
    const H = Math.max(160, Math.round((W * bh) / bw));
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d")!;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(1 / bw, 1 / bh);
    tex.offset.set(-minX / bw, -minY / bh);

    const paint = createPainter(index, def.tint, W, H);
    // Closure owns the mutation; callers just tick it each frame.
    const tick = (time: number) => {
      paint(ctx, time);
      tex.needsUpdate = true;
    };
    return { tex, tick };
  }, [def, index]);

  return art;
}

function Shard({ index, smooth }: { index: number; smooth: Smooth }) {
  const def = shardDefs[index];
  const mesh = useRef<THREE.Mesh>(null);
  const label = useRef<HTMLDivElement>(null);
  const geo = useMemo(() => buildShardGeometry(def), [def]);
  const art = useShardArt(def, index);
  const home = useMemo<Vec3>(() => {
    const [x, y] = pctToWorld(def.cx, def.cy);
    return [x, y, 0];
  }, [def]);
  const keys = useMemo(() => buildKeys(index, home), [index, home]);
  const phase = index * 1.13;
  const meta = facetLabels[index];

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    // Repaint the living texture inside the glass.
    art.tick(clock.elapsedTime);

    const t = smooth.current * TOTAL;
    const st = sample(keys, t);
    const cAt = CONVERGE_AT + index * CONVERGE_STAGGER;
    const settle = THREE.MathUtils.clamp((t - cAt) / CONVERGE_DUR, 0, 1);
    const amp = 1 - settle;
    const time = clock.elapsedTime;

    // Idle float on top of the choreography — slow, weightless drift.
    mesh.current.position.set(
      st.pos[0] + Math.sin(time * 0.5 + phase) * 0.05 * amp,
      st.pos[1] + Math.sin(time * 0.7 + phase * 2.1) * 0.06 * amp,
      st.pos[2] + Math.sin(time * 0.4 + phase * 3.2) * 0.05 * amp,
    );
    mesh.current.rotation.set(
      st.rot[0] + Math.sin(time * 0.45 + phase) * 0.06 * amp,
      st.rot[1] + Math.sin(time * 0.34 + phase * 1.7) * 0.09 * amp,
      st.rot[2] + Math.sin(time * 0.55 + phase * 0.6) * 0.04 * amp,
    );
    mesh.current.scale.setScalar(st.scale);

    if (label.current) {
      // Labels dissolve as the pane fuses.
      label.current.style.opacity = String(
        Math.max(0, Math.min(1, (t - tIn(index)) * 3) - settle * 1.8),
      );
    }
  });

  return (
    <mesh ref={mesh} geometry={geo}>
      <GlassMaterial tint={def.tint} emissiveMap={art.tex} />
      <Html
        position={[0, 0, 0.15]}
        center
        zIndexRange={[12, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div
          ref={label}
          className={`whitespace-nowrap rounded-md bg-black/30 px-2.5 py-1.5 text-center font-mono leading-tight backdrop-blur-[2px] ${
            meta.missing ? "text-accent-violet" : "text-fg/85"
          }`}
          style={{ opacity: 0 }}
        >
          <span style={{ fontSize: 11 }}>{meta.num}</span>
          <br />
          <span className="opacity-85" style={{ fontSize: 10 }}>
            {meta.label}
          </span>
        </div>
      </Html>
    </mesh>
  );
}

function Mini({
  def,
  index,
  smooth,
}: {
  def: MiniDef;
  index: number;
  smooth: Smooth;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => buildMiniGeometry(def), [def]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = smooth.current * TOTAL;
    const time = clock.elapsedTime;

    const inU = easeOut2(
      THREE.MathUtils.clamp((t - (0.2 + index * 0.12)) / 0.6, 0, 1),
    );
    const outU = easeInOut3(
      THREE.MathUtils.clamp((t - (6.5 + index * 0.05)) / 0.45, 0, 1),
    );
    const scale = Math.max(0.0001, inU * (1 - outU));

    mesh.current.position.set(
      def.pos[0] + Math.sin(time * 0.4 + def.phase) * 0.12,
      def.pos[1] + Math.sin(time * 0.55 + def.phase * 2) * 0.14,
      def.pos[2] + Math.sin(time * 0.3 + def.phase * 3) * 0.1,
    );
    mesh.current.rotation.set(
      Math.sin(time * 0.3 + def.phase) * 0.35,
      Math.sin(time * 0.24 + def.phase * 1.6) * 0.5,
      Math.sin(time * 0.36 + def.phase * 0.7) * 0.25,
    );
    mesh.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={mesh} geometry={geo}>
      <GlassMaterial tint={def.tint} />
    </mesh>
  );
}

/**
 * A soft aurora backdrop inside the scene — this is what the glass
 * refracts, so the shards visibly bend light as they tumble.
 */
function Backdrop() {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 320;
    const g = c.getContext("2d")!;
    g.fillStyle = "#0b0b18";
    g.fillRect(0, 0, 512, 320);
    const blob = (x: number, y: number, r: number, color: string) => {
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, color);
      rg.addColorStop(1, "rgba(11,11,24,0)");
      g.fillStyle = rg;
      g.fillRect(0, 0, 512, 320);
    };
    blob(150, 100, 190, "rgba(91,157,255,0.5)");
    blob(390, 110, 180, "rgba(167,139,250,0.45)");
    blob(280, 250, 200, "rgba(244,114,182,0.35)");
    blob(100, 240, 150, "rgba(34,211,238,0.28)");
    // Vignette back to the page background so the scene has no edges.
    const vg = g.createRadialGradient(256, 160, 110, 256, 160, 290);
    vg.addColorStop(0, "rgba(11,11,24,0)");
    vg.addColorStop(1, "rgba(11,11,24,0.95)");
    g.fillStyle = vg;
    g.fillRect(0, 0, 512, 320);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  return (
    <mesh position={[0, 0, -3.6]}>
      <planeGeometry args={[20, 11]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Canvas                                                            */
/* ------------------------------------------------------------------ */

export default function ShardCanvas({
  progress,
}: {
  progress: RefObject<number>;
}) {
  const smooth = useRef(0);

  return (
    <Canvas
      camera={{ fov: 35, position: [0, 0, 6.35] }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Smoother rawRef={progress} smoothRef={smooth} />
      <Backdrop />
      <ambientLight intensity={0.4} />

      {shardDefs.map((_, i) => (
        <Shard key={i} index={i} smooth={smooth} />
      ))}
      {miniDefs.map((d, i) => (
        <Mini key={i} def={d} index={i} smooth={smooth} />
      ))}

      {/* Procedural studio lighting — the streaks the glass reflects */}
      <Environment resolution={256}>
        <Lightformer
          intensity={4}
          position={[0, 3, 2]}
          scale={[9, 2, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={2.6}
          position={[-4, 0.5, 1]}
          rotation-y={Math.PI / 2}
          scale={[6, 1.5, 1]}
          color="#8b7bff"
        />
        <Lightformer
          intensity={2.6}
          position={[4, -0.5, 1]}
          rotation-y={-Math.PI / 2}
          scale={[6, 1.5, 1]}
          color="#5b9dff"
        />
        <Lightformer
          intensity={1.8}
          position={[0, -3, 3]}
          scale={[5, 1, 1]}
          color="#f472b6"
        />
      </Environment>
    </Canvas>
  );
}
