import { db, type ExCat, type ExKind, type Exercise, type WorkSet, type Workout } from "./db";
import { addDays, dayKey, fromKey } from "./date";
import { LIBRARY, type Part } from "./fit/exercises";
import { exKey } from "./fit/plan";

// Workout tracker helpers. Plain rules only, no AI.

export interface ExInfo {
  key: string;
  name: string;
  cat: ExCat;
  kind: ExKind;
}

const CAT: Record<Part, ExCat> = {
  glutes: "lower",
  legs: "lower",
  thighs: "lower",
  calves: "lower",
  core: "core",
  obliques: "core",
  back: "upper",
  chest: "upper",
  shoulders: "upper",
  arms: "upper",
  full: "full",
  cardio: "cardio",
  mobility: "yoga",
};

// Only home workouts — the full library lives in fit/exercises.ts.
export const PRESETS: ExInfo[] = LIBRARY.map((e) => ({ key: exKey(e.name), name: e.name, cat: CAT[e.part], kind: e.kind }));

const key = (name: string) => exKey(name);

export const STARTER_ROUTINES = [
  { name: "Full body at home", exs: ["Squats", "Push-ups", "Glute bridges", "Plank", "Jumping jacks"].map(key) },
  { name: "Legs & glutes", exs: ["Squats", "Lunges", "Hip thrusts", "Romanian deadlift", "Side leg raises"].map(key) },
  { name: "Home cardio (15 min)", exs: ["Jumping jacks", "Spot jogging", "High knees", "Mountain climbers", "Dance workout"].map(key) },
  { name: "Core", exs: ["Plank", "Crunches", "Leg raises", "Russian twists", "Bicycle crunches"].map(key) },
  { name: "Yoga & stretch", exs: ["Surya namaskar", "Cat-cow", "Downward dog", "Cobra stretch", "Child's pose"].map(key) },
];

export function exerciseMap(custom: Exercise[]): Map<string, ExInfo> {
  const m = new Map(PRESETS.map((p) => [p.key, p]));
  for (const c of custom) m.set(`c:${c.id}`, { key: `c:${c.id}`, name: c.name, cat: c.cat, kind: c.kind });
  return m;
}

export const UNKNOWN: ExInfo = { key: "?", name: "Exercise", cat: "full", kind: "reps" };

export function blankSet(kind: ExKind): WorkSet {
  return kind === "reps" ? { kg: null, reps: null, done: false } : kind === "time" ? { sec: null, done: false } : { min: null, km: null, done: false };
}

const n = (x: number | null | undefined) => (x ? +x.toFixed(2) : 0);
export const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;

export function setText(kind: ExKind, s: WorkSet): string {
  if (kind === "time") return s.sec ? clock(s.sec) : "—";
  if (kind === "cardio") return [s.min ? `${n(s.min)} min` : "", s.km ? `${n(s.km)} km` : ""].filter(Boolean).join(" · ") || "—";
  if (!s.reps) return "—";
  return s.kg ? `${s.reps} × ${n(s.kg)} kg` : `${s.reps} reps`;
}

/** "3 × 12 @ 10 kg" when all sets match, otherwise each set listed. */
export function entryText(kind: ExKind, sets: WorkSet[]): string {
  const used = sets.filter((s) => (kind === "reps" ? s.reps : kind === "time" ? s.sec : s.min || s.km));
  if (!used.length) return "—";
  const texts = used.map((s) => setText(kind, s));
  if (kind === "reps" && texts.every((x) => x === texts[0]) && used.length > 1)
    return used[0].kg ? `${used.length} × ${used[0].reps} @ ${n(used[0].kg)} kg` : `${used.length} × ${used[0].reps}`;
  return texts.join(", ");
}

/** The most recent sets logged for an exercise (before this workout). */
export function lastSets(workouts: Workout[], ex: string, skipId?: number): WorkSet[] | null {
  const sorted = [...workouts].filter((w) => w.id !== skipId).sort((a, b) => b.day.localeCompare(a.day) || b.createdAt - a.createdAt);
  for (const w of sorted) {
    const e = w.entries.find((x) => x.ex === ex);
    if (e && e.sets.length) return e.sets;
  }
  return null;
}

/** Start a workout, optionally from a routine (pre-filled with last time's numbers). */
export async function startWorkout(day: string, title: string, exs: string[], map: Map<string, ExInfo>): Promise<number> {
  const all = await db.workouts.toArray();
  const entries = exs.map((ex) => {
    const kind = (map.get(ex) ?? UNKNOWN).kind;
    const last = lastSets(all, ex);
    const sets = last ? last.map((s) => ({ ...s, done: false })) : Array.from({ length: kind === "reps" ? 3 : 1 }, () => blankSet(kind));
    return { ex, sets };
  });
  return (await db.workouts.add({ day, title, entries, minutes: null, feel: null, note: "", createdAt: Date.now() })) as number;
}

/** Start today's planned workout: sets ready, last weights filled in, targets shown. */
export async function startPlanned(day: string, title: string, items: { key: string; sets: number; reps: string; rest: number }[], map: Map<string, ExInfo>): Promise<number> {
  const all = await db.workouts.toArray();
  const entries = items.map((it) => {
    const kind = (map.get(it.key) ?? UNKNOWN).kind;
    const last = lastSets(all, it.key);
    const sets = Array.from({ length: it.sets }, (_, i) => {
      const prev = last?.[Math.min(i, (last?.length ?? 1) - 1)];
      return { ...blankSet(kind), ...(kind === "reps" && prev?.kg ? { kg: prev.kg } : {}) };
    });
    return { ex: it.key, sets, target: `${it.sets} × ${it.reps}`, rest: it.rest };
  });
  return (await db.workouts.add({ day, title, entries, minutes: null, feel: null, note: "", createdAt: Date.now() })) as number;
}

export function weekStart(day: string): string {
  const d = fromKey(day);
  return addDays(day, -((d.getDay() + 6) % 7));
}

export function weekDays(day: string): string[] {
  const s = weekStart(day);
  return Array.from({ length: 7 }, (_, i) => addDays(s, i));
}

export type HistoryKind = "strength" | "cardio" | "yoga";
export function workoutKinds(w: Workout, map: Map<string, ExInfo>): Set<HistoryKind> {
  const out = new Set<HistoryKind>();
  for (const e of w.entries) {
    const c = (map.get(e.ex) ?? UNKNOWN).cat;
    out.add(c === "cardio" ? "cardio" : c === "yoga" ? "yoga" : "strength");
  }
  return out;
}

/** One number per session for an exercise, used for its progress bars. */
export function sessionValue(kind: ExKind, sets: WorkSet[]): number {
  if (kind === "reps") {
    const kg = Math.max(0, ...sets.map((s) => s.kg ?? 0));
    return kg || Math.max(0, ...sets.map((s) => s.reps ?? 0));
  }
  if (kind === "time") return Math.max(0, ...sets.map((s) => s.sec ?? 0));
  return Math.max(0, ...sets.map((s) => s.km ?? 0)) || Math.max(0, ...sets.map((s) => s.min ?? 0));
}

export function valueText(kind: ExKind, v: number, sets: WorkSet[]): string {
  if (kind === "time") return clock(v);
  if (kind === "cardio") return sets.some((s) => s.km) ? `${n(v)} km` : `${n(v)} min`;
  return sets.some((s) => s.kg) ? `${n(v)} kg` : `${v} reps`;
}

export function today(): string {
  return dayKey();
}
