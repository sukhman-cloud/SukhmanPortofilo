"use client";

// Simple line drawing of a person (side view) for exercise steps.
// Hand-made poses from joint angles — no photos, no faces, no AI.

import { useEffect, useMemo, useState } from "react";
import type { Pose } from "@/lib/fit/poses";

const L = { torso: 34, neck: 5, head: 8, upper: 17, fore: 16, thigh: 22, shin: 22, foot: 7 };
const rad = (d: number) => (d * Math.PI) / 180;
const step = (p: [number, number], deg: number, len: number): [number, number] => [p[0] + Math.cos(rad(deg)) * len, p[1] + Math.sin(rad(deg)) * len];

function limb(from: [number, number], a: number, b: number, l1: number, l2: number) {
  const mid = step(from, a, l1);
  const end = step(mid, b, l2);
  return { mid, end };
}

function joints(pose: Pose) {
  const hip = pose.hip;
  const neck = step(hip, pose.torso, L.torso);
  const headC = step(neck, pose.head ?? pose.torso, L.neck + L.head);
  const legN = limb(hip, pose.legN[0], pose.legN[1], L.thigh, L.shin);
  const legF = limb(hip, pose.legF[0], pose.legF[1], L.thigh, L.shin);
  const armN = limb(neck, pose.armN[0], pose.armN[1], L.upper, L.fore);
  const armF = limb(neck, pose.armF[0], pose.armF[1], L.upper, L.fore);
  const footN = step(legN.end, pose.footN ?? pose.legN[1] - 90, L.foot);
  const footF = step(legF.end, pose.footF ?? pose.legF[1] - 90, L.foot);
  return { hip, neck, headC, legN, legF, armN, armF, footN, footF };
}

const FURNITURE = ["chair", "wall", "step", "sofa"];

/** A view box (10:7) around the body in all given poses and the floor. */
export function fitBox(poses: Pose[]): string {
  const pts = poses.flatMap((p) => {
    const j = joints(p);
    return [j.hip, j.neck, j.headC, j.legN.mid, j.legN.end, j.legF.mid, j.legF.end, j.armN.mid, j.armN.end, j.armF.mid, j.armF.end, j.footN, j.footF];
  });
  const props = poses.flatMap((p) => p.props ?? []);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minY = Math.min(...ys) - L.head - 6;
  let h = Math.max(70, 134 - minY);
  let w = Math.max(100, Math.max(...xs) - Math.min(...xs) + 36);
  const furn = props.some((x) => FURNITURE.includes(x));
  if (furn) w = Math.max(w, 160);
  if (w / h > 10 / 7) h = (w * 7) / 10;
  else w = (h * 10) / 7;
  const cx = furn ? 100 : (Math.max(...xs) + Math.min(...xs)) / 2;
  return `${(cx - w / 2).toFixed(1)} ${(134 - h).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
}

export default function Figure({ pose, size = 160, className = "", box }: { pose: Pose; size?: number; className?: string; box?: string }) {
  const { hip, neck, headC, legN, legF, armN, armF, footN, footF } = joints(pose);
  const path = (pts: [number, number][]) => "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  const props = pose.props ?? [];
  const bell = (p: [number, number]) => <rect x={p[0] - 6} y={p[1] - 2.5} width="12" height="5" rx="2" className="fill-ink" />;
  const vb = box ?? fitBox([pose]);

  return (
    <svg viewBox={vb} width={size} height={(size * 140) / 200} className={className} role="img" aria-hidden>
      {/* floor / mat */}
      <line x1="-100" y1="128" x2="300" y2="128" className="stroke-line" strokeWidth="2" />
      {props.includes("mat") && <rect x="20" y="126" width="160" height="4" rx="2" className="fill-accent-soft" />}
      {props.includes("chair") && (
        <path d={`M${pose.chairX ?? 40} 128 V96 H${(pose.chairX ?? 40) + 26} V128 M${pose.chairX ?? 40} 96 V68`} className="stroke-muted" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {props.includes("wall") && <line x1={pose.wallX ?? 160} y1="20" x2={pose.wallX ?? 160} y2="128" className="stroke-muted" strokeWidth="4" />}
      {props.includes("step") && <rect x={pose.stepX ?? 110} y="112" width="40" height="16" rx="2" className="fill-none stroke-muted" strokeWidth="2.5" />}
      {props.includes("sofa") && <rect x={pose.sofaX ?? 20} y="92" width="34" height="36" rx="4" className="fill-none stroke-muted" strokeWidth="2.5" />}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* far side, lighter */}
        <g className="stroke-ink" strokeWidth="5" opacity="0.35">
          <path d={path([hip, legF.mid, legF.end, footF])} />
          <path d={path([neck, armF.mid, armF.end])} />
        </g>
        <g className="stroke-ink" strokeWidth="5.5">
          <path d={path([hip, neck])} />
          <path d={path([hip, legN.mid, legN.end, footN])} />
          <path d={path([neck, armN.mid, armN.end])} />
        </g>
        {props.includes("band") && <path d={path([armN.end, footN])} className="stroke-accent" strokeWidth="2" strokeDasharray="3 3" />}
      </g>
      <circle cx={headC[0]} cy={headC[1]} r={L.head} className="fill-ink" />
      {props.includes("dumbbells") && (
        <>
          <g opacity="0.35">{bell(armF.end)}</g>
          {bell(armN.end)}
        </>
      )}
      {props.includes("kettlebell") && <circle cx={armN.end[0]} cy={armN.end[1] + 6} r="6" className="fill-ink" />}
    </svg>
  );
}

// ---------------------------------------------------------------- moving figure

const NUM_KEYS = ["torso", "head", "footN", "footF", "chairX", "wallX", "stepX", "sofaX"] as const;
const PAIR_KEYS = ["armN", "armF", "legN", "legF", "hip"] as const;

/** Angle-aware blend between two poses (t = 0..1). */
function blend(a: Pose, b: Pose, t: number): Pose {
  const ang = (x: number, y: number) => {
    let d = ((y - x + 540) % 360) - 180;
    if (d === -180) d = 180;
    return x + d * t;
  };
  const out: Pose = { ...a, props: t < 0.5 ? a.props : b.props };
  for (const k of PAIR_KEYS) {
    const pa = a[k] as [number, number];
    const pb = b[k] as [number, number];
    out[k] = (k === "hip" ? [pa[0] + (pb[0] - pa[0]) * t, pa[1] + (pb[1] - pa[1]) * t] : [ang(pa[0], pb[0]), ang(pa[1], pb[1])]) as never;
  }
  for (const k of NUM_KEYS) {
    const va = a[k] ?? (k === "head" ? a.torso : k === "footN" ? a.legN[1] - 90 : k === "footF" ? a.legF[1] - 90 : undefined);
    const vb = b[k] ?? (k === "head" ? b.torso : k === "footN" ? b.legN[1] - 90 : k === "footF" ? b.legF[1] - 90 : undefined);
    if (va === undefined || vb === undefined) continue;
    out[k] = k.endsWith("X") ? va + (vb - va) * t : ang(va, vb);
  }
  return out;
}

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Plays the frames in a loop: hold each position, then move smoothly to the next. */
export function MovingFigure({ frames, size = 220, playing = true, className = "" }: { frames: Pose[]; size?: number; playing?: boolean; className?: string }) {
  const [pose, setPose] = useState<Pose>(frames[0]);
  useEffect(() => {
    setPose(frames[0]);
    if (!playing || frames.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const HOLD = 700;
    const MOVE = 900;
    // go there and back: 0 → 1 → … → n-1 → … → 1
    const idx = frames.map((_, i) => i);
    const order = frames.length > 2 ? idx.concat(idx.slice(1, -1).reverse()) : [0, 1];
    const per = HOLD + MOVE;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const el = (now - start) % (per * order.length);
      const i = Math.floor(el / per);
      const into = el - i * per;
      const a = frames[order[i % order.length]] ?? frames[0];
      const b = frames[order[(i + 1) % order.length]] ?? frames[0];
      setPose(into < HOLD ? a : blend(a, b, ease((into - HOLD) / MOVE)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [frames, playing]);
  const box = useMemo(() => fitBox(frames), [frames]);
  return <Figure pose={pose} size={size} className={className} box={box} />;
}
