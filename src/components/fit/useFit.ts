"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db, type FitDay } from "@/lib/db";
import { cycleStats, cycleStatus, diffDays } from "@/lib/cycle";
import { fromKey } from "@/lib/date";
import {
  LIB,
  adjustForPhase,
  allowed,
  buildDay,
  cyclePhase,
  dose,
  exKey,
  targets,
  type DayPlan,
  type FitProfile,
  type Phase,
  type PlanItem,
  type WeekPlan,
} from "@/lib/fit/plan";
import { LIBRARY, type Pain } from "@/lib/fit/exercises";
import { applyTrainer, trainer, type TrainerResult, type When } from "@/lib/fit/trainer";
import { EMPTY_INTAKE, applyLimits, limitsOf, type Intake } from "@/lib/fit/intake";

export const emptyFitDay = (day: string): FitDay => ({ day, water: 0, supps: [], pain: [], extra: [] });

export async function patchFitDay(day: string, patch: Partial<FitDay>) {
  const cur = (await db.fitDays.get(day)) ?? emptyFitDay(day);
  await db.fitDays.put({ ...cur, ...patch });
}

/** Swap exercises that strain today's pain areas for a safe one of the same kind. */
function swapForPain(d: DayPlan, pain: Pain[], p: FitProfile): DayPlan {
  if (!pain.length) return d;
  const prof = { ...p, pain: [...new Set([...p.pain, ...pain])] };
  const used = new Set(d.main.map((i) => i.key));
  const fix = (it: PlanItem): PlanItem | null => {
    const e = LIB.get(it.key);
    if (!e || !e.avoid.some((x) => pain.includes(x))) return it;
    const alt = LIBRARY.find((x) => x.pattern === e.pattern && allowed(x, prof) && !used.has(exKey(x.name)));
    if (!alt) return null;
    used.add(exKey(alt.name));
    return { key: exKey(alt.name), ...dose(alt, prof) };
  };
  return {
    ...d,
    warmup: d.warmup.map(fix).filter((x): x is PlanItem => !!x),
    main: d.main.map(fix).filter((x): x is PlanItem => !!x),
    cooldown: d.cooldown.map(fix).filter((x): x is PlanItem => !!x),
  };
}

export function useFit(today: string | null) {
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? null);
  const plan = useLiveQuery(async () => ((await db.meta.get("fitPlan"))?.value as WeekPlan | undefined) ?? null);
  const periodDays = useLiveQuery(() => db.periodDays.toArray());
  const fitDay = useLiveQuery(async () => (today ? ((await db.fitDays.get(today)) ?? emptyFitDay(today)) : null), [today]);
  const workouts = useLiveQuery(() => db.workouts.toArray());
  const checks = useLiveQuery(() => db.fitDays.filter((d) => !!d.check).toArray());
  const intake = useLiveQuery(async () => ((await db.meta.get("fitIntake"))?.value as Intake | undefined) ?? EMPTY_INTAKE);

  const ready = intake !== undefined && profile !== undefined && plan !== undefined && periodDays !== undefined && !!fitDay && fitDay.day === today && !!today && !!workouts && !!checks;
  if (!ready) return { ready: false as const };

  const stats = cycleStats(periodDays, today);
  const status = cycleStatus(stats, today);
  const last = stats.periods[stats.periods.length - 1];
  const sinceEnd = last && last.end < today ? diffDays(last.end, today) : null;
  const phase: Phase = cyclePhase(status as { kind: string; days?: number; day?: number }, sinceEnd);

  const weekday = (fromKey(today).getDay() + 6) % 7;
  let todayPlan: DayPlan | null = null;
  if (profile && plan) {
    const base = plan.days[weekday] ?? buildDay("rest", profile, 1);
    todayPlan = swapForPain(fitDay?.phaseNormal ? base : adjustForPhase(base, phase, profile), (fitDay?.pain ?? []) as Pain[], profile);
    // The consultation's safety limits are applied to the real session, not just shown as text.
    if (intake && profile) {
      const lim = limitsOf(intake, profile);
      todayPlan = applyLimits(todayPlan, buildDay("yoga", profile, weekday), lim, profile.level);
    }
    for (const k of fitDay?.extra ?? []) {
      const e = LIB.get(k);
      if (e && !todayPlan.main.some((i) => i.key === k)) todayPlan = { ...todayPlan, main: [...todayPlan.main, { key: k, ...dose(e, profile) }] };
    }
  }

  // Trainer check-in: change today's session from how she feels.
  const past = workouts.filter((w) => w.day < today).sort((a, b) => a.day.localeCompare(b.day) || a.createdAt - b.createdAt);
  const lastW = past[past.length - 1];
  const feelOn = new Map(workouts.filter((w) => w.feel !== null).map((w) => [w.day, w.feel as number]));
  const history = checks
    .filter((d) => d.day < today && feelOn.has(d.day))
    .map((d) => ({ when: d.check!.when as When, feel: feelOn.get(d.day)! }));
  let coach: TrainerResult | null = null;
  const check = fitDay?.check ?? null;
  if (profile && check && todayPlan) {
    coach = trainer(check, { profile, phase, lastFeel: lastW?.feel ?? null, daysSinceLast: lastW ? diffDays(lastW.day, today) : null, history });
    todayPlan = applyTrainer(todayPlan, coach, check, profile);
  }
  const isWorkoutDay = !!todayPlan && todayPlan.type !== "rest";
  return {
    ready: true as const,
    profile,
    plan,
    phase,
    weekday,
    todayPlan,
    check,
    coach,
    fitDay: fitDay!,
    targets: profile ? targets(profile, isWorkoutDay) : null,
  };
}
