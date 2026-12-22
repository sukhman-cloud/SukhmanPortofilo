// Fitness planner logic: body numbers, daily targets, weekly plan, cycle-aware changes.
// Everything is plain, explainable rules — no AI.

import { LIBRARY, type Equip, type LibEx, type Pain, type Part, type Pattern } from "./exercises";

export const exKey = (name: string) => "p:" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export const LIB = new Map<string, LibEx>(LIBRARY.map((e) => [exKey(e.name), e]));

// ---------------------------------------------------------------- profile

export type Goal = "lose" | "tone" | "strength" | "flex" | "healthy";
export type Focus = "glutes" | "legs" | "core" | "arms" | "back" | "full";
export type Activity = "sitting" | "light" | "active";

export interface FitProfile {
  age: number;
  height: number; // cm
  weight: number; // kg
  goalWeight: number | null;
  goal: Goal; // main goal (first picked)
  goals?: Goal[]; // all picked goals, main first
  level: 1 | 2 | 3;
  days: number; // workouts per week, 2-6
  minutes: number; // per session
  equip: Equip[];
  focus: Focus[];
  pain: Pain[];
  activity: Activity;
  diet: "veg" | "egg" | "nonveg";
  pcos: boolean;
  kcalAdjust?: number; // changed by the monthly check-in
}

export const DEFAULT_PROFILE: FitProfile = {
  age: 25,
  height: 160,
  weight: 58,
  goalWeight: null,
  goal: "tone",
  level: 1,
  days: 4,
  minutes: 30,
  equip: ["mat"],
  focus: ["glutes", "core"],
  pain: [],
  activity: "sitting",
  diet: "veg",
  pcos: false,
};

// ---------------------------------------------------------------- body numbers & targets

export function bmi(p: FitProfile) {
  const v = p.weight / (p.height / 100) ** 2;
  const band = v < 18.5 ? "under" : v < 23 ? "normal" : v < 25 ? "over" : "obese"; // Asian cut-offs (WHO expert consultation)
  return { value: Math.round(v * 10) / 10, band } as const;
}

/**
 * Waist-to-height ratio. The one number she can measure at home that beats BMI for
 * central fat, and the only one here with a published, self-measurement-friendly band.
 * NICE NG246 (2025): 0.4-0.49 healthy, 0.5-0.59 increased central adiposity, 0.6+ high.
 * Public message: "keep your waist to less than half your height".
 */
export function whtr(waistCm: number | null | undefined, heightCm: number) {
  if (!waistCm || !heightCm) return null;
  const v = waistCm / heightCm;
  const band = v < 0.4 ? "low" : v < 0.5 ? "healthy" : v < 0.6 ? "raised" : "high";
  return { value: Math.round(v * 100) / 100, band } as const;
}

/** Mifflin-St Jeor (women). */
export const bmr = (p: FitProfile) => Math.round(10 * p.weight + 6.25 * p.height - 5 * p.age - 161);

export function tdee(p: FitProfile) {
  const base = { sitting: 1.2, light: 1.375, active: 1.55 }[p.activity];
  return Math.round(bmr(p) * (base + Math.min(p.days, 6) * 0.025));
}

export interface Targets {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  waterMl: number;
  micros: Record<Micro, number>;
}

export const MICROS = ["iron", "calcium", "vitC", "vitA", "folate", "b12", "vitD", "magnesium", "potassium", "zinc"] as const;
export type Micro = (typeof MICROS)[number];
export const MICRO_UNIT: Record<Micro, string> = { iron: "mg", calcium: "mg", vitC: "mg", vitA: "µg", folate: "µg", b12: "µg", vitD: "µg", magnesium: "mg", potassium: "mg", zinc: "mg" };

/** Adult women, ICMR-NIN 2020 recommended daily allowances (approximate). */
const MICRO_RDA: Record<Micro, number> = { iron: 29, calcium: 1000, vitC: 65, vitA: 840, folate: 220, b12: 2.2, vitD: 15, magnesium: 370, potassium: 3500, zinc: 13 };

export function targets(p: FitProfile, workoutDay: boolean): Targets {
  const t = tdee(p);
  const adj = { lose: -400, tone: -200, strength: 150, flex: 0, healthy: 0 }[p.goal];
  const kcal = Math.max(1300, Math.round((t + adj + (p.kcalAdjust ?? 0)) / 10) * 10); // never a crash diet
  const perKg = { lose: 1.6, tone: 1.5, strength: 1.7, flex: 1.1, healthy: 1.2 }[p.goal];
  const refKg = p.goalWeight && p.goalWeight < p.weight ? (p.weight + p.goalWeight) / 2 : p.weight;
  const protein = Math.round(refKg * perKg);
  const fat = Math.round((kcal * 0.27) / 9);
  const carbs = Math.max(100, Math.round((kcal - protein * 4 - fat * 9) / 4));
  const waterMl = Math.round((p.weight * 35 + (workoutDay ? 500 : 0)) / 250) * 250;
  return { kcal, protein, carbs, fat, fiber: Math.max(25, Math.round((kcal / 1000) * 20)), waterMl, micros: { ...MICRO_RDA } };
}

// ---------------------------------------------------------------- cycle phase

export type Phase = "none" | "period" | "pre" | "post" | "mid";

/** From the period tracker: period now, the week before, the week after, or in between. */
export function cyclePhase(s: { kind: string; days?: number; day?: number }, daysSinceLastEnd: number | null): Phase {
  if (s.kind === "period") return "period";
  if (s.kind === "late" || (s.kind === "next" && (s.days ?? 99) <= 7)) return "pre";
  if (daysSinceLastEnd !== null && daysSinceLastEnd >= 0 && daysSinceLastEnd <= 8) return "post";
  if (s.kind === "next") return "mid";
  return "none";
}

// ---------------------------------------------------------------- weekly plan

export type DayType = "lower" | "glutes" | "upper" | "full" | "cardio" | "yoga" | "rest" | "period";

export interface PlanItem {
  key: string;
  sets: number;
  reps: string;
  rest: number; // seconds
}

export interface DayPlan {
  type: DayType;
  warmup: PlanItem[];
  main: PlanItem[];
  cooldown: PlanItem[];
}

export interface WeekPlan {
  createdAt: number;
  seed: number;
  days: DayPlan[]; // Monday..Sunday
}

const SLOTS: Record<Exclude<DayType, "rest" | "period">, Pattern[]> = {
  lower: ["squat", "hinge", "lunge", "bridge", "abduct", "calf", "core"],
  glutes: ["bridge", "hinge", "abduct", "lunge", "squat", "bridge", "core"],
  upper: ["push", "pull", "press", "pull", "biceps", "triceps", "core"],
  full: ["squat", "push", "hinge", "pull", "lunge", "core", "cardio"],
  cardio: ["cardio", "cardio", "core", "cardio", "rotate", "cardio", "core"],
  yoga: ["yoga", "stretch", "yoga", "stretch", "yoga", "stretch", "stretch"],
};

const SCHEDULE: Record<number, { at: number[]; types: DayType[] }> = {
  2: { at: [0, 3], types: ["full", "full"] },
  3: { at: [0, 2, 4], types: ["lower", "upper", "full"] },
  4: { at: [0, 1, 3, 5], types: ["lower", "upper", "glutes", "cardio"] },
  5: { at: [0, 1, 2, 4, 5], types: ["lower", "upper", "cardio", "glutes", "full"] },
  6: { at: [0, 1, 2, 3, 4, 5], types: ["lower", "upper", "cardio", "glutes", "full", "yoga"] },
};

/** Main exercises for a session length (any number of minutes). */
export function exerciseCount(min: number) {
  if (min <= 15) return 3;
  if (min <= 20) return 4;
  if (min <= 35) return 5;
  if (min <= 50) return 6;
  if (min <= 70) return 7;
  return 8;
}

/** All of her goals, main goal first. */
export function goalsOf(p: FitProfile): Goal[] {
  const g = p.goals?.length ? p.goals : [p.goal];
  return g.includes(p.goal) ? [p.goal, ...g.filter((x) => x !== p.goal)] : g;
}

/** Can she do this exercise with her equipment, level and pain areas? */
export function allowed(e: LibEx, p: Pick<FitProfile, "equip" | "level" | "pain">): boolean {
  return e.level <= p.level && e.equip.every((q) => p.equip.includes(q)) && !e.avoid.some((x) => p.pain.includes(x));
}

function pick(pattern: Pattern, p: FitProfile, used: Set<string>, seed: number, prefer?: Part[]): string | null {
  const pool = LIBRARY.filter((e) => e.pattern === pattern && allowed(e, p) && !used.has(exKey(e.name)));
  if (!pool.length) return null;
  // closest to her level first, then her focus areas, then rotate by seed for variety
  const score = (e: LibEx) => (p.level - e.level) * 2 - (prefer?.includes(e.part) ? 1 : 0);
  pool.sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name));
  const best = pool.filter((e) => score(e) === score(pool[0]));
  const choice = best[seed % best.length];
  return exKey(choice.name);
}

/** Sets, reps and rest from her goal and level. */
export function dose(e: LibEx, p: FitProfile): Omit<PlanItem, "key"> {
  const lvl = p.level;
  if (e.pattern === "warmup") return { sets: 1, reps: "30-40 s", rest: 0 };
  if (e.pattern === "stretch" || e.pattern === "yoga") return { sets: 1, reps: e.kind === "time" && !e.reps.includes("min") ? "30-45 s" : e.reps, rest: 0 };
  if (e.kind === "time") {
    const reps = e.pattern === "cardio" ? ["30 s", "40 s", "45 s"][lvl - 1] : ["20-30 s", "30-45 s", "45-60 s"][lvl - 1];
    return { sets: lvl === 1 ? 2 : 3, reps: e.perSide ? `${reps} each side` : reps, rest: e.pattern === "cardio" ? 20 : 30 };
  }
  const table: Record<Goal, [string, number]> = {
    lose: ["12-15", 40],
    tone: ["10-12", 50],
    strength: ["6-10", 120],
    flex: ["10-12", 45],
    healthy: ["10-12", 45],
  };
  const [reps, rest] = table[p.goal];
  const sets = Math.min(4, (lvl === 1 ? 2 : 3) + (p.goal === "strength" && lvl > 1 ? 1 : 0));
  return { sets, reps: e.perSide ? `${reps} each side` : reps, rest };
}

const item = (key: string, p: FitProfile): PlanItem => ({ key, ...dose(LIB.get(key)!, p) });

const WARMUP = ["March in place", "Arm circles", "Hip circles", "Torso twists", "Leg swings"].map(exKey);
const COOLDOWN: Record<DayType, string[]> = {
  lower: ["Hamstring stretch", "Quad stretch", "Figure-4 glute stretch", "Child's pose"],
  glutes: ["Figure-4 glute stretch", "Hip flexor stretch", "Butterfly stretch", "Child's pose"],
  upper: ["Chest opener", "Thread the needle", "Child's pose", "Cat-cow"],
  full: ["Hamstring stretch", "Chest opener", "Hip flexor stretch", "Child's pose"],
  cardio: ["Quad stretch", "Hamstring stretch", "Cobra stretch", "Child's pose"],
  yoga: ["Child's pose"],
  rest: ["Cat-cow", "Child's pose", "Butterfly stretch"],
  period: ["Child's pose", "Butterfly stretch"],
};

export function stretches(type: DayType, p: FitProfile): PlanItem[] {
  return COOLDOWN[type].map(exKey).filter((k) => LIB.has(k) && allowed(LIB.get(k)!, { ...p, level: 3 })).map((k) => item(k, p));
}

export function buildDay(type: DayType, p: FitProfile, seed: number): DayPlan {
  const warmup = WARMUP.filter((k) => LIB.has(k)).slice(0, type === "yoga" ? 2 : 4).map((k) => item(k, p));
  if (type === "rest") return { type, warmup: [], main: [], cooldown: stretches("rest", p) };
  if (type === "period") return periodDay(p);
  const slots = SLOTS[type];
  const n = exerciseCount(p.minutes);
  const prefer: Part[] = p.focus.flatMap((f) => (f === "legs" ? ["legs", "thighs"] : f === "full" ? [] : [f])) as Part[];
  const used = new Set<string>();
  const main: PlanItem[] = [];
  for (let i = 0; i < slots.length && main.length < n; i++) {
    const k = pick(slots[i], p, used, seed + i, prefer);
    if (k) {
      used.add(k);
      main.push(item(k, p));
    }
  }
  // focus extras: a core finisher on every strength day, arms on full days
  if (p.focus.includes("core") && type !== "cardio" && type !== "yoga" && main.length < n + 1) {
    const k = pick("core", p, used, seed + 7) ?? pick("rotate", p, used, seed + 7);
    if (k) main.push(item(k, p));
  }
  if (p.focus.includes("arms") && type === "full") {
    const k = pick("triceps", p, used, seed + 3);
    if (k) main.push(item(k, p));
  }
  return { type, warmup, main, cooldown: stretches(type, p) };
}

export function buildWeek(p: FitProfile, seed = Date.now() % 997): WeekPlan {
  const sched = SCHEDULE[Math.min(6, Math.max(2, p.days))];
  const types = [...sched.types];
  const gs = goalsOf(p);
  const last = types.length - 1;
  if (gs.includes("lose") && !types.includes("cardio")) types[last] = "cardio";
  if (gs.includes("flex") && !types.includes("yoga")) {
    const i = types[last] === "cardio" && gs.includes("lose") ? last - 1 : last;
    if (i >= 1 || types.length <= 2) types[Math.max(0, i)] = "yoga";
  }
  if (gs.includes("strength") && p.goal !== "strength" && types.length >= 4 && types.filter((x) => x === "full").length === 0) types[1] = "full";
  if (p.focus.includes("glutes") && !types.includes("glutes") && types.includes("lower")) types[types.indexOf("lower")] = "glutes";
  const days: DayPlan[] = Array.from({ length: 7 }, (_, d) => {
    const at = sched.at.indexOf(d);
    return buildDay(at >= 0 ? types[at] : "rest", p, seed + d * 13);
  });
  return { createdAt: Date.now(), seed, days };
}

// ---------------------------------------------------------------- period-aware changes

const GENTLE = ["Walk at home", "Cat-cow", "Child's pose", "Butterfly stretch", "Glute bridges", "Cobra stretch", "Figure-4 glute stretch", "Hip circles"].map(exKey);
const INVERSIONS = new Set(["Downward dog", "Leg raises", "Shoulder stand", "Plough pose"].map(exKey));

/** Day 1-5 of the period: gentle movement only. */
export function periodDay(p: FitProfile): DayPlan {
  const main = GENTLE.filter((k) => LIB.has(k) && allowed(LIB.get(k)!, { ...p, level: 3 }))
    .slice(0, 5)
    .map((k) => {
      const e = LIB.get(k)!;
      return { key: k, sets: 1, reps: e.pattern === "cardio" ? "10-15 min" : e.kind === "time" ? "45-60 s" : "10-12", rest: 30 };
    });
  return { type: "period", warmup: [], main, cooldown: [] };
}

/** Returns today's plan changed for the cycle phase. */
export function adjustForPhase(day: DayPlan, phase: Phase, p: FitProfile): DayPlan {
  if (day.type === "rest") return day;
  if (phase === "period") return periodDay(p);
  if (phase === "pre") {
    // Before the period: same plan, lighter — 1 set less, more rest, no jumping or upside-down moves.
    const swap = (it: PlanItem): PlanItem | null => {
      const e = LIB.get(it.key)!;
      if (INVERSIONS.has(it.key)) return null;
      if (e.met >= 8) {
        const k = exKey("Walk at home");
        return LIB.has(k) ? { key: k, sets: 1, reps: "8-10 min", rest: 0 } : null;
      }
      return { ...it, sets: Math.max(1, it.sets - 1), rest: it.rest + 15 };
    };
    const seen = new Set<string>();
    const main = day.main.map(swap).filter((x): x is PlanItem => !!x && !seen.has(x.key) && !!seen.add(x.key));
    return { ...day, main, cooldown: day.cooldown.length ? day.cooldown : stretches("rest", p) };
  }
  return day;
}

/** Exercises that suit each phase, for the "Cycle-smart" guide. */
export function phaseExercises(phase: "period" | "pre" | "post", p: FitProfile): string[] {
  const ok = LIBRARY.filter((e) => e.equip.every((q) => p.equip.includes(q)) && !e.avoid.some((x) => p.pain.includes(x)));
  if (phase === "period") return GENTLE.filter((k) => LIB.has(k));
  if (phase === "pre")
    return ok.filter((e) => (e.pattern === "stretch" || e.pattern === "yoga" || (e.met < 6 && e.level <= 2)) && !INVERSIONS.has(exKey(e.name))).slice(0, 12).map((e) => exKey(e.name));
  return ok.filter((e) => e.level >= Math.min(2, p.level) && ["squat", "hinge", "lunge", "push", "pull", "press", "cardio"].includes(e.pattern)).slice(0, 12).map((e) => exKey(e.name));
}

/** Estimated calories burned: MET × kg × hours. */
export function burned(met: number, kg: number, minutes: number) {
  return Math.round(met * kg * (minutes / 60));
}

export function planMinutes(d: DayPlan): number {
  const secs = (it: PlanItem) => {
    const m = it.reps.match(/(\d+)(?:-(\d+))?\s*(s|min)/);
    if (m) {
      const v = Number(m[2] ?? m[1]);
      return (m[3] === "min" ? v * 60 : v) * it.sets * (it.reps.includes("each side") ? 2 : 1) + it.rest * it.sets;
    }
    return it.sets * (40 + it.rest) * (it.reps.includes("each side") ? 1.6 : 1);
  };
  return Math.round([...d.warmup, ...d.main, ...d.cooldown].reduce((a, x) => a + secs(x), 0) / 60);
}
