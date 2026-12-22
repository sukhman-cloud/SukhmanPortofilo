// Sleep & recovery — the half of training that happens when she is NOT training.
// Plain rules and real published numbers, no AI.
//
// What each claim rests on, so it can be checked:
//
//  • 7+ hours a night. American Academy of Sleep Medicine and Sleep Research
//    Society joint consensus (2015): adults 18-60 should sleep 7 or more hours
//    regularly. There is no upper "must", but regularly over 9 is worth a mention
//    to a doctor. This is a strong, well-agreed recommendation.
//
//  • 48 hours before training the same muscle again. ACSM position stand on
//    resistance training (2009) and the muscle-protein-synthesis work behind it
//    (Phillips 1997, MacDougall 1995): synthesis stays raised for roughly 24-48 h
//    after a session. So the SAME muscle gets 48 h; a different muscle can be
//    trained the next day. That is the whole basis of the board here.
//
//  • Soreness peaking 24-72 h after unfamiliar work is delayed onset muscle
//    soreness (DOMS). It is normal, it is not damage, and it fades. Sharp pain
//    during a movement is a different thing and is not DOMS.
//
//  • Too little sleep and injury. Milewski 2014 found young athletes sleeping
//    under 8 h had about 1.7 times the injury rate. That study is in adolescent
//    athletes, not adult women, so it is a signal rather than proof for her.
//
//  • Caffeine. Drake 2013: 400 mg of caffeine taken even 6 hours before bed cut
//    measured sleep by over an hour, and the people taking it did not notice.
//    That is why the cut-off here is the afternoon.
//
//  • Screens before bed. Widely repeated, much weaker evidence than people think.
//    Said so plainly below rather than presented as settled.

import { LIB } from "./plan";
import type { Part } from "./exercises";
import type { Workout } from "../db";
import { diffDays } from "../cycle";

export interface SleepLog {
  day: string;      // the morning she woke up
  bed: string;      // "23:30"
  wake: string;     // "07:00"
  hours: number;    // worked out from the two, or typed
  quality: 1 | 2 | 3 | 4 | 5;
  note?: string;
}

/** Hours between a bed time and a wake time, crossing midnight. */
export function hoursBetween(bed: string, wake: string): number | null {
  const m = (s: string) => {
    const [h, mi] = s.split(":").map(Number);
    return Number.isFinite(h) && Number.isFinite(mi) ? h * 60 + mi : null;
  };
  const b = m(bed), w = m(wake);
  if (b === null || w === null) return null;
  const mins = (w - b + 1440) % 1440;
  return Math.round((mins / 60) * 10) / 10;
}

export type SleepBand = "short" | "ok" | "good" | "long";

/** AASM/SRS 2015: 7+ hours for adults. Under 6 is where the evidence of harm is clearest. */
export function sleepBand(h: number): SleepBand {
  if (h < 6) return "short";
  if (h < 7) return "ok";
  if (h <= 9) return "good";
  return "long";
}

export interface SleepStats {
  nights: number;      // logged in the last 7 days
  avg: number | null;
  band: SleepBand | null;
  enough: number;      // nights of 7 h or more
  avgQuality: number | null;
  last: SleepLog | null;
}

export function sleepStats(logs: SleepLog[], today: string): SleepStats {
  const week = logs.filter((l) => diffDays(l.day, today) >= 0 && diffDays(l.day, today) < 7);
  const sorted = [...logs].sort((a, b) => a.day.localeCompare(b.day));
  if (!week.length) return { nights: 0, avg: null, band: null, enough: 0, avgQuality: null, last: sorted[sorted.length - 1] ?? null };
  const avg = Math.round((week.reduce((a, l) => a + l.hours, 0) / week.length) * 10) / 10;
  return {
    nights: week.length,
    avg,
    band: sleepBand(avg),
    enough: week.filter((l) => l.hours >= 7).length,
    avgQuality: Math.round((week.reduce((a, l) => a + l.quality, 0) / week.length) * 10) / 10,
    last: sorted[sorted.length - 1] ?? null,
  };
}

// ---------------------------------------------------------------- muscle board

/** The groups shown on the board. "full", "cardio" and "mobility" are not muscles to rest. */
export const BOARD_PARTS: Part[] = ["glutes", "legs", "thighs", "calves", "core", "obliques", "back", "chest", "shoulders", "arms"];

export type MuscleState = "ready" | "recovering" | "fresh";

export interface MuscleRow {
  part: Part;
  lastDay: string | null;
  daysAgo: number | null;
  state: MuscleState;
}

/**
 * When each muscle group was last worked, from what she actually logged.
 * "recovering" = under 48 h since the last session for that group (ACSM 2009).
 * "fresh" = not trained in the last week at all — that is a gap, not a rest.
 */
export function muscleBoard(workouts: Workout[], today: string): MuscleRow[] {
  const last = new Map<Part, string>();
  for (const w of workouts) {
    if (diffDays(w.day, today) < 0) continue;
    for (const e of w.entries) {
      // only count a set she actually did, not one that was only planned
      if (!e.sets.some((s) => (s.reps ?? 0) > 0 || (s.sec ?? 0) > 0)) continue;
      const ex = LIB.get(e.ex);
      if (!ex) continue;
      const parts: Part[] = ex.part === "full" ? ["glutes", "legs", "core", "back", "chest", "shoulders", "arms"] : [ex.part];
      for (const p of parts) {
        const cur = last.get(p);
        if (!cur || w.day > cur) last.set(p, w.day);
      }
    }
  }
  return BOARD_PARTS.map((part) => {
    const lastDay = last.get(part) ?? null;
    const daysAgo = lastDay ? diffDays(lastDay, today) : null;
    const state: MuscleState = daysAgo === null || daysAgo >= 7 ? "fresh" : daysAgo < 2 ? "recovering" : "ready";
    return { part, lastDay, daysAgo, state };
  });
}

// ---------------------------------------------------------------- deload

export interface Deload {
  due: boolean;
  weeks: number;
  reason: "streak" | "stall" | null;
}

/**
 * When to take an easy week. Two honest triggers, both from her own log:
 *   • six or more straight weeks of training with no easy week, or
 *   • three sessions in a row she marked "hard" with no progress in between.
 * The six-week figure is common coaching practice, not a published law — the
 * evidence for planned deloads is thin, which is why it is offered, not forced.
 */
export function deloadDue(workouts: Workout[], today: string): Deload {
  const done = workouts.filter((w) => diffDays(w.day, today) >= 0 && w.entries.some((e) => e.sets.some((s) => (s.reps ?? 0) > 0 || (s.sec ?? 0) > 0)));
  if (done.length < 6) return { due: false, weeks: 0, reason: null };
  const sorted = [...done].sort((a, b) => a.day.localeCompare(b.day));

  // straight weeks with at least two sessions, counting back from this week
  let weeks = 0;
  for (let w = 0; w < 16; w++) {
    const from = w * 7, to = from + 7;
    const n = sorted.filter((x) => { const d = diffDays(x.day, today); return d >= from && d < to; }).length;
    if (n >= 2) weeks++;
    else break;
  }
  if (weeks >= 6) return { due: true, weeks, reason: "streak" };

  const lastThree = sorted.slice(-3);
  if (lastThree.length === 3 && lastThree.every((w) => w.feel === 2)) return { due: true, weeks, reason: "stall" };
  return { due: false, weeks, reason: null };
}

// ---------------------------------------------------------------- the rules

export type Strength = "strong" | "mixed" | "weak";

export interface RecRule {
  key: string;
  title: string;
  body: string;
  strength: Strength;
  source: string;
}

/** Shown as a short, honest list — each one labelled by how good the evidence is. */
export const SLEEP_RULES: RecRule[] = [
  {
    key: "seven",
    title: "Seven hours is the floor, not the goal",
    body: "Adults 18-60 are advised 7 or more hours a night, regularly. Under 6 is where the harm shows clearly: worse blood sugar handling, more hunger the next day, slower reactions, lower mood. One short night is nothing. A month of them is a real problem.",
    strength: "strong",
    source: "AASM & Sleep Research Society consensus, 2015",
  },
  {
    key: "same-time",
    title: "The same wake-up time matters more than the same bedtime",
    body: "The body clock is set mainly by when light hits your eyes in the morning. Waking at roughly the same time every day, weekends included, steadies sleep far more than trying to force an early bedtime.",
    strength: "strong",
    source: "Circadian rhythm research (light as the main time cue)",
  },
  {
    key: "caffeine",
    title: "Afternoon chai is the quiet thief",
    body: "In one trial, caffeine taken 6 hours before bed cut measured sleep by more than an hour — and the people taking it did not feel it had. If sleep is poor, make the last tea or coffee an afternoon one, not an evening one.",
    strength: "strong",
    source: "Drake 2013, Journal of Clinical Sleep Medicine",
  },
  {
    key: "injury",
    title: "Short sleep and getting hurt",
    body: "In young athletes, sleeping under 8 hours went with around 1.7 times the injury rate. That study was on teenage athletes, not adult women training at home, so treat it as a signal rather than a number that applies to you exactly.",
    strength: "mixed",
    source: "Milewski 2014",
  },
  {
    key: "exercise-sleep",
    title: "Evening workouts do not wreck sleep",
    body: "The common advice not to train in the evening does not hold up. A review of controlled studies found evening exercise, finishing at least an hour before bed, did not harm sleep and often helped it. Very hard training right up to bedtime is the exception.",
    strength: "mixed",
    source: "Stutz 2019 review",
  },
  {
    key: "screens",
    title: "Screens before bed — weaker than you have been told",
    body: "The blue-light story is repeated everywhere, but the measured effect of an evening phone on sleep is small in most studies. What keeps people up is usually what they are doing on it — scrolling, arguing, being pulled on — not the colour of the light.",
    strength: "weak",
    source: "Mixed findings across trials",
  },
];

export const RECOVERY_RULES: RecRule[] = [
  {
    key: "48h",
    title: "48 hours before the same muscle again",
    body: "After a session, muscle keeps rebuilding for roughly a day or two. Give the same muscle group about 48 hours. A different group can be trained the very next day — which is exactly why the weekly plan alternates lower, upper and cardio.",
    strength: "strong",
    source: "ACSM resistance training position stand, 2009",
  },
  {
    key: "doms",
    title: "Soreness 1-3 days later is normal",
    body: "Stiff, tender muscles that peak a day or two after new work are delayed onset muscle soreness. It is not damage and it is not a sign the workout was good. Gentle movement, walking and warmth ease it; complete rest usually makes it feel worse for longer.",
    strength: "strong",
    source: "DOMS research, long established",
  },
  {
    key: "sharp",
    title: "Sharp pain is not soreness",
    body: "Soreness is dull, both-sided and spread over a muscle. Pain that is sharp, in a joint, on one side only, or that gets worse as you move, is a different thing. Stop that movement and, if it does not settle in a few days, see a doctor.",
    strength: "strong",
    source: "Standard clinical distinction",
  },
  {
    key: "protein",
    title: "Recovery is built from protein and food, not from supplements",
    body: "Muscle is rebuilt from what you eat. Around 1.4-2.0 g of protein per kg of body weight a day, spread across meals, covers it. Eating far too little overall is the fastest way to stop recovering, whatever else you take.",
    strength: "strong",
    source: "ISSN protein position stand, 2017",
  },
  {
    key: "stretch",
    title: "Stretching does not prevent soreness",
    body: "Stretching before or after exercise has been tested repeatedly and makes almost no difference to soreness. Stretch because it feels good and keeps you mobile — not as a cure for being sore.",
    strength: "strong",
    source: "Cochrane review on stretching and soreness",
  },
  {
    key: "deload",
    title: "An easy week every month or two",
    body: "Taking a lighter week — same sessions, fewer sets, easier rungs — is standard coaching practice when training has been steady for six or more weeks, or when everything suddenly feels hard. The evidence for planned easy weeks is thinner than coaches imply, so this app offers one rather than forcing it.",
    strength: "weak",
    source: "Coaching convention; limited trial evidence",
  },
  {
    key: "stress",
    title: "Life stress shows up in training",
    body: "High stress and poor sleep both slow recovery, and they usually arrive together. On a week like that, the useful move is to keep showing up but lower the dose, not to skip entirely and lose the habit.",
    strength: "mixed",
    source: "Stress and recovery research; effect sizes vary",
  },
];
