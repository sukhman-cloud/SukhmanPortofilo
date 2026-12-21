// Daily trainer check-in: before training she answers a few questions (time of day,
// what she ate, sleep, energy, soreness). Simple fixed rules — like a trainer asking
// "how are you today?" — then change today's session and give food timing advice.
// No AI: every rule is written here.

import { LIB, periodDay, stretches, type DayPlan, type FitProfile, type Phase, type PlanItem } from "./plan";

export type When = "morning" | "afternoon" | "evening" | "night";
export type Fuel = "empty" | "snack" | "meal" | "big" | "none";
export type Sleep = "bad" | "ok" | "good";
export type Energy = "low" | "ok" | "high";
export type Sore = "none" | "some" | "very";

export interface Check {
  when: When;
  fuel: Fuel;
  sleep: Sleep;
  energy: Energy;
  sore: Sore;
  at: number;
}

export const WHENS: When[] = ["morning", "afternoon", "evening", "night"];
export const FUELS: Fuel[] = ["empty", "snack", "meal", "big", "none"];
export const SLEEPS: Sleep[] = ["bad", "ok", "good"];
export const ENERGIES: Energy[] = ["low", "ok", "high"];
export const SORES: Sore[] = ["none", "some", "very"];

/** -2 recovery, -1 lighter, 0 as planned, 1 push a little. */
export type Level = -2 | -1 | 0 | 1;

export type NoteKey =
  | "sleepBad"
  | "energyLow"
  | "verySore"
  | "someSore"
  | "lastHard"
  | "lastEasy"
  | "comeback"
  | "pushDay"
  | "phaseCap"
  | "fuelBig"
  | "fuelEmpty"
  | "fuelNone"
  | "fuelSnack"
  | "fuelMeal"
  | "morning"
  | "afternoon"
  | "evening"
  | "night"
  | "bestTime";

export interface TrainerResult {
  level: Level;
  notes: NoteKey[];
  pre: "eatSmall" | "eatNothing" | "waitMeal" | "ok";
  post: "postNight" | "postDay";
  best: When | null;
}

export interface TrainerCtx {
  profile: FitProfile;
  phase: Phase;
  lastFeel: number | null; // 0 easy, 1 good, 2 hard (last workout)
  daysSinceLast: number | null;
  history: { when: When; feel: number }[]; // past check-ins with how the workout felt
}

/** Which time of day her workouts feel best (needs 4+ past check-ins). */
export function bestTime(history: { when: When; feel: number }[]): When | null {
  if (history.length < 4) return null;
  const by = new Map<When, number[]>();
  for (const h of history) by.set(h.when, [...(by.get(h.when) ?? []), h.feel]);
  let best: When | null = null;
  let score = -1;
  for (const [w, f] of by) {
    if (f.length < 2) continue;
    // "good" (1) is ideal; easy (0) and hard (2) are both less ideal
    const s = f.filter((x) => x === 1).length / f.length;
    if (s > score) [best, score] = [w, s];
  }
  return by.size > 1 ? best : null;
}

export function trainer(c: Check, ctx: TrainerCtx): TrainerResult {
  const notes: NoteKey[] = [];
  let score = 0;

  if (c.sleep === "bad") {
    score -= 1;
    notes.push("sleepBad");
  }
  if (c.energy === "low") {
    score -= 1;
    notes.push("energyLow");
  }
  if (c.sore === "very") {
    score -= 1;
    notes.push("verySore");
  }
  else if (c.sore === "some") notes.push("someSore");
  if (c.fuel === "none") {
    score -= 1;
    notes.push("fuelNone");
  }
  if (ctx.lastFeel === 2) {
    score -= 1;
    notes.push("lastHard");
  }
  if (ctx.daysSinceLast !== null && ctx.daysSinceLast >= 6) notes.push("comeback");

  const fresh = c.energy === "high" && c.sleep !== "bad" && c.sore === "none" && c.fuel !== "none";
  let level: Level = score <= -3 ? -2 : score <= -1 ? -1 : fresh && ctx.lastFeel !== 2 ? 1 : 0;
  if (ctx.daysSinceLast !== null && ctx.daysSinceLast >= 6 && level > 0) level = 0;
  if ((ctx.phase === "pre" || ctx.phase === "period") && level > 0) {
    level = 0;
    notes.push("phaseCap");
  }
  if (level === 1) notes.push("pushDay");
  if (level >= 0 && ctx.lastFeel === 0) notes.push("lastEasy");

  if (c.fuel === "big") notes.push("fuelBig");
  if (c.fuel === "empty") notes.push("fuelEmpty");
  if (c.fuel === "snack") notes.push("fuelSnack");
  if (c.fuel === "meal") notes.push("fuelMeal");
  notes.push(c.when);

  const best = bestTime(ctx.history);
  if (best && best !== c.when) notes.push("bestTime");

  const pre = c.fuel === "big" ? "waitMeal" : c.fuel === "none" || (c.fuel === "empty" && level >= 0) ? "eatSmall" : c.fuel === "snack" ? "eatNothing" : "ok";
  return { level, notes, pre, post: c.when === "night" ? "postNight" : "postDay", best };
}

const HIGH = (it: PlanItem) => (LIB.get(it.key)?.met ?? 0) >= 8;

/** Changes today's session to match the trainer result and the check-in. */
export function applyTrainer(day: DayPlan, r: TrainerResult, c: Check, p: FitProfile): DayPlan {
  if (day.type === "rest" || day.type === "period") return day;
  let d = day;

  if (r.level === -2) {
    // Recovery: gentle movement and stretching only.
    const g = periodDay(p);
    d = { ...d, warmup: d.warmup, main: g.main, cooldown: stretches("rest", p) };
  } else if (r.level === -1) {
    d = {
      ...d,
      main: d.main
        .filter((it, i) => !(HIGH(it) && i > 0) || d.main.length <= 3)
        .map((it) => ({ ...it, sets: Math.max(1, it.sets - 1), rest: it.rest + 15 })),
    };
  } else if (r.level === 1) {
    // A bonus set on the first two big moves.
    d = { ...d, main: d.main.map((it, i) => (i < 2 && it.sets > 1 ? { ...it, sets: Math.min(5, it.sets + 1) } : it)) };
  }

  // Heavy meal in the last hour, or late at night: no jumping first — put high-intensity moves last.
  if (c.fuel === "big" || c.when === "night") {
    const calm = d.main.filter((it) => !HIGH(it));
    const hard = d.main.filter(HIGH);
    d = { ...d, main: c.when === "night" ? [...calm, ...hard.map((it) => ({ ...it, sets: Math.max(1, it.sets - 1) }))] : [...calm, ...hard] };
  }
  // Mornings: the spine and hips are stiff after sleep — a longer warm-up.
  if (c.when === "morning" && d.warmup.length) {
    d = { ...d, warmup: d.warmup.map((it) => ({ ...it, reps: it.reps === "30-40 s" ? "45-60 s" : it.reps })) };
  }
  return d;
}
