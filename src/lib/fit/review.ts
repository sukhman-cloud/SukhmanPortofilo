// Monthly check-in: compares the last 30 days with her goal and the month before,
// then suggests concrete plan changes. Plain rules, no AI.

import type { BodyLog, Workout } from "../db";
import { addDays } from "../date";
import type { FitProfile, Targets } from "./plan";
import { LIB } from "./plan";
import { sessionValue } from "../workout";

export interface Finding {
  tone: "good" | "watch" | "tip";
  area: "consistency" | "weight" | "waist" | "strength" | "food" | "pain";
  text: string;
}

export interface Action {
  id: string;
  text: string;
  patch: Partial<FitProfile>;
}

export interface Review {
  date: string;
  from: string;
  workouts: number;
  planned: number;
  weight: [number, number] | null;
  waist: [number, number] | null;
  findings: Finding[];
  actions: Action[];
}

const fmt = (x: number) => (x > 0 ? "+" : "") + x.toFixed(1);

export function monthlyReview(input: {
  today: string;
  profile: FitProfile;
  targets: Targets;
  body: BodyLog[];
  workouts: Workout[];
  foodDays: { day: string; protein: number; kcal: number; iron: number; calcium: number; fiber: number }[];
  painDays: number;
}): Review {
  const { today, profile: p, targets: t } = input;
  const from = addDays(today, -30);
  const findings: Finding[] = [];
  const actions: Action[] = [];

  // 1. consistency
  const ws = input.workouts.filter((w) => w.day > from && w.day <= today);
  const days = new Set(ws.map((w) => w.day)).size;
  const planned = Math.round(p.days * 4.3);
  const ratio = planned ? days / planned : 0;
  if (ratio >= 0.8) findings.push({ tone: "good", area: "consistency", text: `Very consistent: ${days} of ${planned} planned workouts.` });
  else if (ratio >= 0.5) findings.push({ tone: "tip", area: "consistency", text: `${days} of ${planned} planned workouts. Fixing a time of day for workouts helps.` });
  else {
    findings.push({ tone: "watch", area: "consistency", text: `Only ${days} of ${planned} planned workouts. A smaller plan you can keep is better than a big one you skip.` });
    if (p.days > 2) actions.push({ id: "days-down", text: `Plan ${p.days - 1} days a week instead of ${p.days}`, patch: { days: p.days - 1 } });
  }

  // 2. weight & waist (first and last entry in the window)
  const inWin = input.body.filter((b) => b.day > from && b.day <= today).sort((a, b) => a.day.localeCompare(b.day));
  const weights = inWin.filter((b) => b.weight);
  let weight: [number, number] | null = null;
  if (weights.length >= 2) {
    const a = weights[0].weight!;
    const b = weights[weights.length - 1].weight!;
    weight = [a, b];
    const d = b - a;
    if (p.goal === "lose") {
      if (d <= -4) {
        findings.push({ tone: "watch", area: "weight", text: `Lost ${Math.abs(d).toFixed(1)} kg this month — faster than the safe pace of about 0.5-1 kg a week. Eat a bit more so you keep muscle.` });
        actions.push({ id: "kcal-up", text: "Raise the calorie target by 150 kcal", patch: { kcalAdjust: (p.kcalAdjust ?? 0) + 150 } });
      } else if (d <= -0.5) findings.push({ tone: "good", area: "weight", text: `Weight ${fmt(d)} kg this month — a healthy, steady pace.` });
      else {
        findings.push({ tone: "watch", area: "weight", text: `Weight ${fmt(d)} kg this month — not moving down yet.` });
        actions.push({ id: "kcal-down", text: "Lower the calorie target by 100 kcal", patch: { kcalAdjust: (p.kcalAdjust ?? 0) - 100 } });
        if (p.days < 6 && ratio >= 0.7) actions.push({ id: "cardio-day", text: "Add one more workout day (cardio)", patch: { days: p.days + 1 } });
      }
    } else if (p.goal === "strength" && d < -1) {
      findings.push({ tone: "watch", area: "weight", text: `Weight ${fmt(d)} kg — when building strength, losing weight can mean you're under-eating.` });
      actions.push({ id: "kcal-up", text: "Raise the calorie target by 150 kcal", patch: { kcalAdjust: (p.kcalAdjust ?? 0) + 150 } });
    } else findings.push({ tone: "good", area: "weight", text: `Weight ${fmt(d)} kg this month.` });
  } else findings.push({ tone: "tip", area: "weight", text: "Log your weight at least once a week (same time, morning, before eating) to see a real trend." });

  const waists = inWin.filter((b) => b.waist);
  let waist: [number, number] | null = null;
  if (waists.length >= 2) {
    const a = waists[0].waist!;
    const b = waists[waists.length - 1].waist!;
    waist = [a, b];
    findings.push({
      tone: b < a ? "good" : "tip",
      area: "waist",
      text: b < a ? `Waist ${fmt(b - a)} cm — fat loss is showing, even when the scale is slow.` : `Waist ${fmt(b - a)} cm. Keep up core work and protein; measure at the navel each time.`,
    });
  }

  // 3. strength: compare first and last session of each exercise this month
  const series = new Map<string, number[]>();
  for (const w of [...ws].sort((a, b) => a.day.localeCompare(b.day)))
    for (const e of w.entries) {
      const lib = LIB.get(e.ex);
      if (!lib || lib.pattern === "stretch" || lib.pattern === "yoga" || lib.pattern === "warmup") continue;
      const v = sessionValue(lib.kind, e.sets);
      if (v > 0) series.set(e.ex, [...(series.get(e.ex) ?? []), v]);
    }
  const tracked = [...series.entries()].filter(([, v]) => v.length >= 2);
  const improved = tracked.filter(([, v]) => v[v.length - 1] > v[0]);
  if (tracked.length) {
    const names = improved.slice(0, 3).map(([k]) => LIB.get(k)!.name).join(", ");
    if (improved.length / tracked.length >= 0.5) {
      findings.push({ tone: "good", area: "strength", text: `Stronger in ${improved.length} of ${tracked.length} exercises${names ? ` (${names})` : ""}.` });
      if (p.level < 3 && ratio >= 0.75)
        actions.push({ id: "level-up", text: `Move up to ${p.level === 1 ? "Intermediate" : "Advanced"} exercises`, patch: { level: (p.level + 1) as 2 | 3 } });
    } else
      findings.push({
        tone: "tip",
        area: "strength",
        text: "Strength didn't go up much. Each week add 1-2 reps or a little weight, and rest 1-2 minutes between hard sets.",
      });
  }

  // 4. food (only days she actually logged)
  const fd = input.foodDays.filter((d) => d.day > from && d.day <= today && d.kcal > 300);
  if (fd.length >= 5) {
    const avg = (k: "protein" | "kcal" | "iron" | "calcium" | "fiber") => fd.reduce((a, d) => a + d[k], 0) / fd.length;
    const prot = avg("protein");
    if (prot < t.protein * 0.8)
      findings.push({ tone: "watch", area: "food", text: `Protein averaged ${Math.round(prot)} g a day (target ${t.protein} g). Add dal, paneer, curd, eggs, soy or sprouts to every meal.` });
    else findings.push({ tone: "good", area: "food", text: `Protein averaged ${Math.round(prot)} g a day — on target.` });
    if (avg("iron") < t.micros.iron * 0.7)
      findings.push({ tone: "watch", area: "food", text: "Iron is regularly low. Eat greens, chana, rajma, til with lemon/amla, and keep tea away from meals. If you feel tired a lot, ask a doctor for a blood test." });
    if (avg("calcium") < t.micros.calcium * 0.7) findings.push({ tone: "tip", area: "food", text: "Calcium is low most days: add curd, paneer, milk, til or ragi." });
    if (avg("fiber") < 18) findings.push({ tone: "tip", area: "food", text: "Fiber is low: more sabzi, salad, fruit, dals and whole grains." });
    const kcal = avg("kcal");
    if (p.goal === "lose" && kcal > t.kcal * 1.1) findings.push({ tone: "watch", area: "food", text: `Calories averaged ${Math.round(kcal)} a day, above your ${t.kcal} target.` });
  } else findings.push({ tone: "tip", area: "food", text: "Log food on at least 5 days a month so the check-in can see protein, iron and calcium." });

  // 5. pain
  if (input.painDays >= 4)
    findings.push({ tone: "watch", area: "pain", text: `You marked pain on ${input.painDays} days. Your plan avoids those moves, but if it continues please see a doctor or physiotherapist.` });

  return { date: today, from, workouts: days, planned, weight, waist, findings, actions };
}
