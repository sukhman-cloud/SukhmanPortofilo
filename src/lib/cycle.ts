import { addDays, fromKey } from "./date";
import type { PeriodDay } from "./db";

// Simple, transparent period maths based only on what she logs.

export interface Period {
  start: string;
  end: string;
  length: number;
}

export function diffDays(a: string, b: string): number {
  return Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86_400_000);
}

const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Groups bleeding days (light or more) into periods; a gap of up to 2 days still counts as the same period. */
export function findPeriods(days: PeriodDay[]): Period[] {
  const bleed = days.filter((d) => d.flow >= 2).map((d) => d.day).sort();
  const out: Period[] = [];
  for (const d of bleed) {
    const last = out[out.length - 1];
    if (last && diffDays(last.end, d) <= 3) {
      last.end = d;
      last.length = diffDays(last.start, d) + 1;
    } else out.push({ start: d, end: d, length: 1 });
  }
  return out;
}

export interface CycleStats {
  periods: Period[];
  cycleLengths: (number | null)[]; // per period: days until the next one (null for the latest)
  avgCycle: number;
  avgPeriod: number;
  hasCycleData: boolean;
  irregular: boolean;
  nextStart: string | null;
  predicted: Set<string>;
  fertile: Set<string>;
}

export function cycleStats(days: PeriodDay[], today: string): CycleStats {
  const periods = findPeriods(days);
  const cycleLengths = periods.map((p, i) => (periods[i + 1] ? diffDays(p.start, periods[i + 1].start) : null));
  const recent = cycleLengths.filter((n): n is number => n !== null && n >= 15 && n <= 60).slice(-6);
  const avgCycle = recent.length ? Math.round(avg(recent)) : 28;
  // A period that may still be going on (ended today or yesterday) isn't finished, so leave it out of the average.
  const last0 = periods[periods.length - 1];
  const finished = last0 && last0.end >= addDays(today, -1) && periods.length > 1 ? periods.slice(0, -1) : periods;
  const avgPeriod = finished.length ? Math.round(avg(finished.slice(-6).map((p) => p.length))) : 5;
  const irregular = recent.length >= 2 && (Math.max(...recent) - Math.min(...recent) > 7 || recent.some((n) => n < 21 || n > 35));

  const last = periods[periods.length - 1];
  const nextStart = last ? addDays(last.start, avgCycle) : null;
  const predicted = new Set<string>();
  const fertile = new Set<string>();
  if (nextStart) {
    for (let i = 0; i < avgPeriod; i++) predicted.add(addDays(nextStart, i));
    const ovulation = addDays(nextStart, -14);
    for (let i = -5; i <= 1; i++) {
      const d = addDays(ovulation, i);
      if (d > last.end) fertile.add(d);
    }
  }
  return { periods, cycleLengths, avgCycle, avgPeriod, hasCycleData: recent.length > 0, irregular, nextStart, predicted, fertile };
}

export type CycleStatus =
  | { kind: "none" }
  | { kind: "period"; day: number }
  | { kind: "next"; days: number; date: string }
  | { kind: "late"; days: number; date: string };

export function cycleStatus(s: CycleStats, today: string): CycleStatus {
  const last = s.periods[s.periods.length - 1];
  if (!last || !s.nextStart) return { kind: "none" };
  if (today >= last.start && today <= last.end) return { kind: "period", day: diffDays(last.start, today) + 1 };
  const d = diffDays(today, s.nextStart);
  return d >= 0 ? { kind: "next", days: d, date: s.nextStart } : { kind: "late", days: -d, date: s.nextStart };
}
