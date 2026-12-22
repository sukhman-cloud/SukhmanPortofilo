// The weekly verdict — the thing a remote coach actually sends you every Monday.
//
// Planned versus done, minutes, which exercises moved, and one line about next week.
// It is all arithmetic over workouts she has already logged; nothing is guessed.
//
// Why this and not a dashboard: Michie et al. (Health Psychology 28(6):690-701, 2009)
// found self-monitoring works best combined with other control-theory techniques —
// goal setting, feedback and review of goals. This card is the feedback-and-review half.

import type { Workout } from "../db";
import { addDays, dayKey } from "../date";

export interface ExMove {
  key: string;
  from: string;
  to: string;
  up: boolean;
}

export interface WeekVerdict {
  start: string;
  end: string;
  planned: number;
  done: number;
  minutes: number;
  prevDone: number;
  moved: ExMove[];
  held: number;
  feel: number | null; // average 0..2
}

/** Monday of the week containing `day`. */
export function weekStart(day: string): string {
  const d = new Date(day + "T00:00:00");
  return addDays(dayKey(d), -((d.getDay() + 6) % 7));
}

/** Best effort for one exercise in a set of workouts: top weight, else total reps, else seconds. */
function best(ws: Workout[], key: string): { n: number; text: string } | null {
  let kg = 0, reps = 0, sec = 0, found = false;
  for (const w of ws) {
    for (const e of w.entries) {
      if (e.ex !== key) continue;
      found = true;
      for (const s of e.sets) {
        if (!s.done) continue;
        kg = Math.max(kg, s.kg ?? 0);
        reps = Math.max(reps, s.reps ?? 0);
        sec = Math.max(sec, s.sec ?? 0);
      }
    }
  }
  if (!found) return null;
  if (kg > 0) return { n: kg * 1000 + reps, text: `${kg} kg × ${reps}` };
  if (reps > 0) return { n: reps, text: `${reps}` };
  if (sec > 0) return { n: sec, text: `${sec}s` };
  return null;
}

export function weekVerdict(workouts: Workout[], today: string, planned: number): WeekVerdict {
  const start = weekStart(today);
  const end = addDays(start, 6);
  const prevStart = addDays(start, -7);

  const inRange = (a: string, b: string) => workouts.filter((w) => w.day >= a && w.day <= b);
  const cur = inRange(start, end);
  const prev = inRange(prevStart, addDays(prevStart, 6));

  const keys = new Set<string>();
  for (const w of cur) for (const e of w.entries) keys.add(e.ex);

  const moved: ExMove[] = [];
  let held = 0;
  for (const k of keys) {
    const a = best(prev, k);
    const b = best(cur, k);
    if (!a || !b) continue;
    if (b.n > a.n) moved.push({ key: k, from: a.text, to: b.text, up: true });
    else if (b.n < a.n) moved.push({ key: k, from: a.text, to: b.text, up: false });
    else held++;
  }
  moved.sort((x, y) => Number(y.up) - Number(x.up));

  const feels = cur.map((w) => w.feel).filter((f): f is number => f !== null);
  return {
    start,
    end,
    planned,
    done: new Set(cur.map((w) => w.day)).size,
    minutes: cur.reduce((a, w) => a + (w.minutes ?? 0), 0),
    prevDone: new Set(prev.map((w) => w.day)).size,
    moved,
    held,
    feel: feels.length ? feels.reduce((a, b) => a + b, 0) / feels.length : null,
  };
}

/** Which single line to lead with. Never a scolding — the plan is what changes, not her. */
export type VerdictTone = "ahead" | "onTrack" | "behind" | "start";

export function verdictTone(v: WeekVerdict): VerdictTone {
  if (v.done === 0) return v.prevDone > 0 ? "behind" : "start";
  if (v.done >= v.planned) return "ahead";
  if (v.done >= Math.ceil(v.planned * 0.6)) return "onTrack";
  return "behind";
}
