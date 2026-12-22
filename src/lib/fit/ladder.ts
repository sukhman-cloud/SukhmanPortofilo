// Progression ladders — the missing half of progressive overload at home.
//
// ACSM's 2009 Position Stand says to raise the load 2-10% once she can do the current
// workload for 1-2 reps over the target. With no barbell there is no load to raise, so
// "go harder" has to mean something concrete: the next rung of the same movement.
//
// Each ladder is one movement pattern, ordered easiest to hardest, and every rung is a
// real exercise already in the library (so the steps, cues and drawing already exist).
// Rungs are ordered by the library's own `level` plus the practitioner judgement of a
// trainer — this is craft, not a published table, and the app says so.
//
// Equipment matters: a rung she cannot do (no dumbbells, no band) is skipped, never
// suggested. That is the "equipment-aware substitution" a real trainer does in her room.

import { LIBRARY, type Equip, type LibEx } from "./exercises";
import { exKey } from "./plan";

/** Ladders by name, in library spelling. Each list is easiest → hardest. */
export const LADDERS: Record<string, string[]> = {
  push: ["Wall push-ups", "Knee push-ups", "Push-ups"],
  squat: ["Wall sit", "Squats", "Sumo squat", "Goblet squat"],
  lunge: ["Step-ups", "Reverse lunge", "Lunges", "Curtsy lunge", "Bulgarian split squat"],
  bridge: ["Glute bridges", "Frog pumps", "Hip thrusts", "Single-leg glute bridge", "Banded glute kickback"],
  hinge: ["Good morning", "Romanian deadlift", "Kettlebell swing"],
  calf: ["Calf raises", "Single-leg calf raise"],
  pull: ["Band pull-apart", "Reverse fly", "Dumbbell row", "Bent-over rows"],
  press: ["Front raise", "Lateral raise", "Shoulder press", "Arnold press"],
  triceps: ["Overhead tricep extension", "Tricep kickback", "Chair tricep dips"],
  biceps: ["Band bicep curl", "Bicep curls", "Hammer curl"],
  coreHold: ["Plank", "Side plank", "Hollow hold"],
  coreReps: ["Dead bug", "Bird dog", "Heel taps", "Crunches", "Leg raises", "Shoulder taps"],
  rotate: ["Pallof press", "Russian twists", "Bicycle crunches", "Wood chop"],
  cardio: ["Walk at home", "Spot jogging", "Butt kicks", "High knees", "Skater hops", "Mountain climbers", "Burpees"],
  abduct: ["Clamshells", "Side leg raises", "Inner thigh lift", "Fire hydrants", "Banded lateral walk"],
};

const BY_NAME = new Map<string, LibEx>(LIBRARY.map((e) => [e.name, e]));

export interface Rung {
  ladder: string;
  /** 1-based position on the ladder, counting only rungs that exist in the library. */
  step: number;
  total: number;
  names: string[];
}

/** Where this exercise sits on its ladder, by exercise key. */
export function rungOf(key: string): Rung | null {
  for (const [ladder, names] of Object.entries(LADDERS)) {
    const real = names.filter((n) => BY_NAME.has(n));
    const i = real.findIndex((n) => exKey(n) === key);
    if (i >= 0) return { ladder, step: i + 1, total: real.length, names: real };
  }
  return null;
}

const canDo = (e: LibEx, have: Equip[]) => e.equip.every((q) => have.includes(q));

/**
 * The next harder rung she can actually do with the equipment she has.
 * Returns null at the top of the ladder, or when nothing above it is possible.
 */
export function nextRung(key: string, have: Equip[]): LibEx | null {
  const r = rungOf(key);
  if (!r) return null;
  for (let i = r.step; i < r.names.length; i++) {
    const e = BY_NAME.get(r.names[i]);
    if (e && canDo(e, have)) return e;
  }
  return null;
}

/** The next easier rung — for a day when the current one is too much, or something hurts. */
export function prevRung(key: string, have: Equip[]): LibEx | null {
  const r = rungOf(key);
  if (!r) return null;
  for (let i = r.step - 2; i >= 0; i--) {
    const e = BY_NAME.get(r.names[i]);
    if (e && canDo(e, have)) return e;
  }
  return null;
}
