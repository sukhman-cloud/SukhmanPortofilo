// Trainer logic: what to aim for next time (progressive overload) — simple rules, no AI.
//
// The rule is ACSM's own, quoted from the 2009 Position Stand "Progression Models in
// Resistance Training for Healthy Adults" (Med Sci Sports Exerc 41(3):687-708):
// a 2-10% increase in load when she can perform the current workload for one to two
// repetitions over the desired number.
//
// At home there is often no load to add, so we need a second signal: reps in reserve.
// If she finished the last set with 2+ reps still in her, that is the same message the
// barbell would have given — time to move up a rung or add reps.

import type { ExKind, WorkSet } from "../db";

export interface CoachStrings {
  first: (target: string) => string;
  firstTime: (target: string) => string;
  holdTime: (best: string) => string;
  cardio: string;
  upWeight: (kg: string) => string;
  upHarder: string;
  upRung: (name: string) => string;
  topRung: string;
  addReps: string;
  holdWeight: (kg: string, low: number) => string;
  holdBody: string;
  spent: string;
}

const range = (target?: string): [number, number] | null => {
  const m = target?.match(/×\s*(\d+)(?:-(\d+))?(?!\s*s)/);
  return m ? [Number(m[1]), Number(m[2] ?? m[1])] : null;
};

/** One short coaching line for this exercise, based on last time. */
export function coachTip(
  kind: ExKind,
  last: WorkSet[] | null,
  target: string | undefined,
  bodyweight: boolean,
  L: CoachStrings,
  /** The next harder rung of this movement she can actually do, if there is one. */
  nextRungName?: string | null,
): string | null {
  if (!last || !last.length) return target ? (kind === "reps" ? L.first(target) : L.firstTime(target)) : null;

  if (kind === "time") {
    const best = Math.max(...last.map((s) => s.sec ?? 0));
    return best ? L.holdTime(`${Math.floor(best / 60)}:${String(best % 60).padStart(2, "0")}`) : null;
  }
  if (kind === "cardio") return L.cardio;

  const r = range(target);
  const done = last.filter((s) => s.reps);
  if (!done.length) return null;

  const kg = Math.max(...done.map((s) => s.kg ?? 0));
  const useKg = !bodyweight && kg > 0;
  const allTop = r ? done.every((s) => (s.reps ?? 0) >= r[1]) : false;
  const anyLow = r ? done.some((s) => (s.reps ?? 0) < r[0]) : false;
  // Reps in reserve from the last set she logged it on.
  const rir = [...done].reverse().find((s) => s.rir != null)?.rir ?? null;

  if (anyLow) return useKg ? L.holdWeight(String(kg), r![0]) : L.holdBody;

  if (allTop) {
    // She reached the top of the range. ACSM wants 1-2 reps over the target before
    // moving up; reps-in-reserve tells us whether she had that much left.
    if (rir !== null && rir <= 1) return L.spent;
    if (useKg) return L.upWeight(String(+(kg + (kg < 5 ? 0.5 : 1)).toFixed(1)));
    return nextRungName ? L.upRung(nextRungName) : nextRungName === null ? L.topRung : L.upHarder;
  }

  if (rir !== null && rir >= 3) {
    if (useKg) return L.upWeight(String(+(kg + (kg < 5 ? 0.5 : 1)).toFixed(1)));
    return nextRungName ? L.upRung(nextRungName) : L.upHarder;
  }
  return L.addReps;
}
