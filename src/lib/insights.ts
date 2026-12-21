import type { PeriodDay } from "./db";
import { addDays } from "./date";
import { diffDays, type CycleStats, type CycleStatus } from "./cycle";
import type { Dict } from "./strings";

// Rule-based observations from her own logs. Shown only when a rule actually applies,
// at most 3 at a time, and each can be dismissed until the next period.

export interface Insight {
  id: string;
  kind: "doctor" | "food" | "care";
  text: string;
}

const DISMISS_KEY = "sukhman-dismissed-insights";

export function computeInsights(days: PeriodDay[], s: CycleStats, status: CycleStatus, today: string, I: Dict["insights"]): Insight[] {
  const out: Insight[] = [];
  const periods = s.periods;
  const last = periods[periods.length - 1];
  if (!last) return out;
  const byDay = new Map(days.map((d) => [d.day, d]));
  const inRange = (a: string, b: string) => days.filter((d) => d.day >= a && d.day <= b);

  const sinceStart = diffDays(last.start, today);
  if (sinceStart >= 60 && today > last.end) out.push({ id: "missed", kind: "doctor", text: I.missed(sinceStart) });
  else if (status.kind === "late" && status.days >= 7) out.push({ id: "late", kind: "doctor", text: I.late7(status.days) });

  const finished = periods.filter((p) => p.end < addDays(today, -1));
  const lastDone = finished[finished.length - 1];
  if (lastDone && lastDone.length > 7) out.push({ id: "longPeriod", kind: "doctor", text: I.longPeriod(lastDone.length) });

  const lastDays = inRange(last.start, last.end);
  if (lastDays.filter((d) => d.flow >= 4).length >= 3 || lastDays.some((d) => (d.pads ?? 0) >= 7)) out.push({ id: "heavy", kind: "doctor", text: I.heavy });

  const lastCycle = s.cycleLengths.length >= 2 ? s.cycleLengths[s.cycleLengths.length - 2] : null;
  if (lastCycle !== null && lastCycle < 21) out.push({ id: "shortCycle", kind: "doctor", text: I.shortCycle(lastCycle) });
  else if (lastCycle !== null && lastCycle > 35) out.push({ id: "longCycle", kind: "doctor", text: I.longCycle(lastCycle) });
  else if (s.irregular) out.push({ id: "irregular", kind: "doctor", text: I.irregular });

  const lastTwo = finished.slice(-2);
  if (lastTwo.length === 2 && lastTwo.every((p) => p.length <= 2 && inRange(p.start, p.end).every((d) => d.flow <= 2))) out.push({ id: "light", kind: "doctor", text: I.light });

  const spotting = days.some(
    (d) => d.flow === 1 && d.day >= addDays(today, -60) && periods.every((p) => Math.abs(diffDays(p.start, d.day)) > 3 && Math.abs(diffDays(p.end, d.day)) > 3),
  );
  if (spotting) out.push({ id: "spotting", kind: "doctor", text: I.spotting });

  if (lastDays.filter((d) => d.symptoms.includes("cramps")).length >= 3) out.push({ id: "pain", kind: "care", text: I.pain });

  const tiredDays = days.filter((d) => d.day >= addDays(today, -30) && d.symptoms.includes("tired")).length;
  if (tiredDays >= 3) out.push({ id: "tired", kind: "care", text: I.tired });

  if (status.kind === "period" && (byDay.get(today)?.flow ?? 3) >= 2) out.push({ id: "food", kind: "food", text: I.food });

  const dismissed = readDismissed(last.start);
  return out.filter((x) => !dismissed.has(x.id)).slice(0, 3);
}

function readDismissed(anchor: string): Set<string> {
  try {
    const all = JSON.parse(localStorage.getItem(DISMISS_KEY) ?? "{}") as Record<string, string[]>;
    return new Set(all[anchor] ?? []);
  } catch {
    return new Set();
  }
}

/** Hides an insight until the next period starts. */
export function dismissInsight(anchor: string, id: string) {
  const all = JSON.parse(localStorage.getItem(DISMISS_KEY) ?? "{}") as Record<string, string[]>;
  all[anchor] = [...new Set([...(all[anchor] ?? []), id])];
  localStorage.setItem(DISMISS_KEY, JSON.stringify(all));
}
