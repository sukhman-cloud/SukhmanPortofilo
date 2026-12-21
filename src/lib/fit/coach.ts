// Trainer logic: what to aim for next time (progressive overload) — simple rules, no AI.

import type { ExKind, WorkSet } from "../db";

const range = (target?: string): [number, number] | null => {
  const m = target?.match(/×\s*(\d+)(?:-(\d+))?(?!\s*s)/);
  return m ? [Number(m[1]), Number(m[2] ?? m[1])] : null;
};

/** One short coaching line for this exercise, based on last time. */
export function coachTip(kind: ExKind, last: WorkSet[] | null, target?: string): string | null {
  if (!last || !last.length) return target ? `Aim for ${target}. Pick a weight where the last 2 reps feel hard but clean.` : null;
  if (kind === "time") {
    const best = Math.max(...last.map((s) => s.sec ?? 0));
    return best ? `Last best hold ${Math.floor(best / 60)}:${String(best % 60).padStart(2, "0")}. Try 5-10 seconds more today.` : null;
  }
  if (kind === "cardio") return "Same time as last time, a little faster or a little longer.";
  const r = range(target);
  const done = last.filter((s) => s.reps);
  if (!done.length) return null;
  const kg = Math.max(...done.map((s) => s.kg ?? 0));
  const allTop = r ? done.every((s) => (s.reps ?? 0) >= r[1]) : false;
  const anyLow = r ? done.some((s) => (s.reps ?? 0) < r[0]) : false;
  if (allTop) return kg ? `You hit every rep last time — go up to ${+(kg + (kg < 5 ? 0.5 : 1)).toFixed(1)} kg today.` : "You hit every rep last time — add 2 reps per set, or try the harder version.";
  if (anyLow) return kg ? `Stay at ${kg} kg until you reach ${r![0]}+ reps in every set.` : "Same reps as last time, slow and controlled.";
  return "Try 1 more rep in each set than last time.";
}
