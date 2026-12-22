// Fitness Test Day — the assessment a trainer does before writing a plan, and again
// every few weeks to see whether the plan is working.
//
// Honesty rule for this file: a band (excellent / low / etc.) is only attached to an
// item where a real published reference exists for a woman her age. Everything else is
// recorded and compared to HER OWN last test — which is what the framework calls
// progress monitoring, and is the only fair comparison anyway.
//
// References actually used here:
//  - Springer BA, Marin R, Cyhan T, Roberts H, Gill NW. "Normative Values for the
//    Unipedal Stance Test with Eyes Open and Closed." J Geriatr Phys Ther 2007;30(1):8-15.
//    Protocol: barefoot, arms crossed over the chest, best of 3 trials, stopped at 45 s.
//    Women 18-39, best of 3: eyes open 45.1 s (SD 0.1) — everyone hits the cap, so the
//    eyes-open version tells a young woman nothing. Eyes closed: 13.1 s (SD 12.3).
//  - American Heart Association: a normal resting heart rate for an adult is 60-100 bpm;
//    a well-trained person can sit below 60.
//  - NICE NG246 (2025) waist-to-height bands — already implemented in plan.ts as whtr().
//
// No band is given for the chair stand, the knee push-up or the plank. The widely
// copied push-up tables (Golding vs McArdle) disagree by a factor of two and none of
// them traces to a document we could check, and the 30-second chair stand norms
// (Rikli & Jones, Senior Fitness Test) are published for ages 60-94 only. Inventing a
// band from those would be dressing a guess up as a standard.

export type TestUnit = "reps" | "sec" | "bpm";

export type TestKey = "chair" | "push" | "plank" | "balance" | "hr";

export interface TestItem {
  key: TestKey;
  unit: TestUnit;
  /** Higher number = better? (false for resting heart rate.) */
  up: boolean;
  max: number;
  /** True when a published reference band exists for her — see bandOf(). */
  hasBand: boolean;
}

export const TEST_ITEMS: TestItem[] = [
  { key: "chair", unit: "reps", up: true, max: 60, hasBand: false },
  { key: "push", unit: "reps", up: true, max: 100, hasBand: false },
  { key: "plank", unit: "sec", up: true, max: 600, hasBand: false },
  { key: "balance", unit: "sec", up: true, max: 45, hasBand: true },
  { key: "hr", unit: "bpm", up: false, max: 200, hasBand: true },
];

/** One test day. Stored by day so two tests can never collide. */
export interface FitTest {
  day: string;
  chair: number | null;
  push: number | null;
  plank: number | null;
  balance: number | null;
  hr: number | null;
  note?: string;
  createdAt: number;
}

export function emptyTest(day: string): FitTest {
  return { day, chair: null, push: null, plank: null, balance: null, hr: null, createdAt: Date.now() };
}

export function testValue(t: FitTest, k: TestKey): number | null {
  return t[k];
}

export function filledCount(t: FitTest): number {
  return TEST_ITEMS.filter((i) => testValue(t, i.key) !== null).length;
}

export type Band = "low" | "typical" | "strong";

/**
 * A band ONLY where a published reference exists.
 *  - balance: Springer 2007, women 18-39, eyes closed, best of 3 = 13.1 s (SD 12.3).
 *    Below about one SD under the mean is "low"; at or past the mean is "strong".
 *  - hr: AHA 60-100 bpm normal; under 60 is common in trained people, over 100 is not normal.
 */
export function bandOf(k: TestKey, v: number, age: number): Band | null {
  if (k === "balance") {
    if (age >= 40) return null; // Springer's 18-39 row no longer applies
    if (v < 5) return "low";
    if (v < 13) return "typical";
    return "strong";
  }
  if (k === "hr") {
    // Inverted: a LOWER resting heart rate is the better end here.
    if (v > 100) return "low"; // not normal at rest — the label says to show a doctor
    if (v >= 60) return "typical"; // AHA normal range
    return "strong"; // common in trained people
  }
  return null;
}

/** How many weeks between test days. The app's own schedule, matched to a 12-week block. */
export const TEST_WEEKS = 6;

export interface TestDue {
  /** null when she has never tested. */
  lastDay: string | null;
  daysSince: number | null;
  due: boolean;
}

export function testDue(tests: FitTest[], today: string): TestDue {
  const done = tests.filter((t) => filledCount(t) > 0).sort((a, b) => b.day.localeCompare(a.day));
  const last = done[0];
  if (!last) return { lastDay: null, daysSince: null, due: true };
  const ms = new Date(today + "T00:00:00").getTime() - new Date(last.day + "T00:00:00").getTime();
  const daysSince = Math.max(0, Math.round(ms / 86400000));
  return { lastDay: last.day, daysSince, due: daysSince >= TEST_WEEKS * 7 };
}

export interface TestChange {
  key: TestKey;
  from: number;
  to: number;
  /** Better than last time? Accounts for resting heart rate going the other way. */
  better: boolean;
  same: boolean;
  /** Percent change, signed in the direction of the raw number. */
  pct: number;
}

/** Compare the newest test against the one before it. */
export function testChanges(tests: FitTest[]): { cur: FitTest; prev: FitTest; changes: TestChange[] } | null {
  const done = tests.filter((t) => filledCount(t) > 0).sort((a, b) => b.day.localeCompare(a.day));
  if (done.length < 2) return null;
  const [cur, prev] = done;
  const changes: TestChange[] = [];
  for (const item of TEST_ITEMS) {
    const a = testValue(prev, item.key);
    const b = testValue(cur, item.key);
    if (a === null || b === null || a === 0) continue;
    const same = a === b;
    changes.push({
      key: item.key,
      from: a,
      to: b,
      same,
      better: same ? false : item.up ? b > a : b < a,
      pct: Math.round(((b - a) / a) * 100),
    });
  }
  return { cur, prev, changes };
}

export const TEST_SOURCES = [
  "Springer 2007 (unipedal stance norms)",
  "American Heart Association (resting heart rate)",
  "NICE NG246 2025 (waist-to-height)",
];
