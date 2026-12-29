"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { cycleStats, cycleStatus, diffDays } from "@/lib/cycle";
import { addDays } from "@/lib/date";
import { cyclePhase, targets, type FitProfile, type Phase } from "@/lib/fit/plan";
import type { Vec } from "@/lib/fit/nutrition";
import { totalsOf } from "@/components/fit/food";
import { readHealth, type HealthRead } from "@/lib/health/engine";

/**
 * Reads what she already recorded and hands it to the rule engine.
 *
 * Nothing here writes, and nothing new is tracked: weight comes from bodyLogs, water and
 * pain from fitDays, sleep from sleepLogs, flow from periodDays, food from foodLogs, and
 * only the "how did I feel" row comes from bodyNotes — the one thing nothing else stored.
 */
export function useHealth(today: string | null): { ready: false } | { ready: true; read: HealthRead; profile: FitProfile | null } {
  const from = today ? addDays(today, -59) : "";

  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? null);
  const bodyLogs = useLiveQuery(async () => (today ? db.bodyLogs.where("day").between(from, today, true, true).toArray() : []), [today, from]);
  const bodyNotes = useLiveQuery(async () => (today ? db.bodyNotes.where("day").between(from, today, true, true).toArray() : []), [today, from]);
  const foodLogs = useLiveQuery(async () => (today ? db.foodLogs.where("day").between(from, today, true, true).toArray() : []), [today, from]);
  const customFoods = useLiveQuery(() => db.customFoods.toArray());
  const fitDays = useLiveQuery(async () => (today ? db.fitDays.where("day").between(from, today, true, true).toArray() : []), [today, from]);
  const sleepLogs = useLiveQuery(async () => (today ? db.sleepLogs.where("day").between(from, today, true, true).toArray() : []), [today, from]);
  const workouts = useLiveQuery(() => db.workouts.toArray());
  const periodDays = useLiveQuery(() => db.periodDays.toArray());

  const ready =
    !!today &&
    profile !== undefined &&
    !!bodyLogs &&
    !!bodyNotes &&
    !!foodLogs &&
    !!customFoods &&
    !!fitDays &&
    !!sleepLogs &&
    !!workouts &&
    !!periodDays;
  if (!ready) return { ready: false as const };

  // The cycle phase is worked out exactly the way the workout section does it, from the same
  // period records — not re-tracked here.
  const stats = cycleStats(periodDays, today);
  const status = cycleStatus(stats, today);
  const last = stats.periods[stats.periods.length - 1];
  const sinceEnd = last && last.end < today ? diffDays(last.end, today) : null;
  const phase: Phase = cyclePhase(status as { kind: string; days?: number; day?: number }, sinceEnd);

  // Totals per day, using the food section's own resolver so there is one copy of that logic.
  const foodVec = new Map<string, Vec>();
  for (const day of new Set(foodLogs.map((l) => l.day))) {
    foodVec.set(
      day,
      totalsOf(
        foodLogs.filter((l) => l.day === day),
        customFoods,
      ),
    );
  }

  const workoutToday = workouts.some((w) => w.day === today);
  const read = readHealth({
    today,
    profile,
    targets: profile ? targets(profile, workoutToday) : null,
    phase,
    bodyLogs,
    bodyNotes,
    foodLogs,
    fitDays,
    sleepLogs,
    workouts,
    periodDays,
    foodVec,
  });

  return { ready: true as const, read, profile };
}
