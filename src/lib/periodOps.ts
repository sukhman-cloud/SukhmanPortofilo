import { db, type PeriodDay } from "./db";
import { addDays } from "./date";
import { diffDays, type Period } from "./cycle";

export const emptyDay = (day: string): PeriodDay => ({ day, flow: 0, symptoms: [], note: "" });

/** Saves one day; removes it when nothing is logged. Keeps the "Pads" kit count in step with pads logged. */
export async function saveDay(entry: PeriodDay) {
  await db.transaction("rw", db.periodDays, db.supplies, async () => {
    const before = (await db.periodDays.get(entry.day))?.pads ?? 0;
    const delta = (entry.pads ?? 0) - before;
    if (delta !== 0) {
      const pads = await db.supplies.filter((s) => s.kind === "pads").first();
      if (pads) await db.supplies.update(pads.id!, { count: Math.max(0, pads.count - delta) });
    }
    if (entry.flow === 0 && entry.symptoms.length === 0 && !entry.note.trim() && !entry.pads) await db.periodDays.delete(entry.day);
    else await db.periodDays.put(entry);
  });
}

function range(start: string, end: string): string[] {
  const n = diffDays(start, end);
  return Array.from({ length: n + 1 }, (_, i) => addDays(start, i));
}

/**
 * Marks start..end as period days (medium flow unless a flow is already logged).
 * When editing, days of the old period outside the new range lose their flow
 * (symptoms, notes and pads stay).
 */
export async function savePeriodRange(start: string, end: string, old?: Period) {
  const next = new Set(range(start, end));
  await db.transaction("rw", db.periodDays, async () => {
    if (old) {
      for (const d of range(old.start, old.end)) {
        if (next.has(d)) continue;
        const e = await db.periodDays.get(d);
        if (!e) continue;
        const cleared = { ...e, flow: 0 };
        if (!cleared.symptoms.length && !cleared.note.trim() && !cleared.pads) await db.periodDays.delete(d);
        else await db.periodDays.put(cleared);
      }
    }
    for (const d of next) {
      const e = (await db.periodDays.get(d)) ?? emptyDay(d);
      if (e.flow < 2) await db.periodDays.put({ ...e, flow: 3 });
    }
  });
}

export function deletePeriod(p: Period) {
  return db.transaction("rw", db.periodDays, async () => {
    for (const d of range(p.start, p.end)) {
      const e = await db.periodDays.get(d);
      if (!e) continue;
      if (!e.symptoms.length && !e.note.trim() && !e.pads) await db.periodDays.delete(d);
      else await db.periodDays.put({ ...e, flow: 0 });
    }
  });
}
