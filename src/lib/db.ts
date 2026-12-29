import Dexie, { type EntityTable, type Table } from "dexie";
import type { FitTest } from "./fit/test";
import type { SleepLog } from "./fit/recovery";
import { DB_NAME } from "./demo";

// Everything is stored ONLY inside this browser on this device (IndexedDB).
// Nothing is ever sent to a server.

export interface Habit {
  id?: number;
  name: string;
  emoji: string;
  order: number;
  archived: boolean;
  createdAt: number;
  /** Days a week that count as a good week (1-7, default 7). A quantity goal, not pass/fail. */
  target?: number;
  /**
   * The if-then plan. Gollwitzer & Sheeran's meta-analysis (94 tests, 8,000+ people) found
   * naming the exact cue, time and action raises goal attainment by d = 0.65 over intention alone,
   * and a separate coping plan ("if I'm too tired, then...") carries most of the rest.
   */
  cue?: string; // index into t.habit.cues, or free text
  at?: string; // "06:30"
  cope?: string; // index into t.habit.copes, or free text
  /** Local reminder at `at`. Never fires because she missed something. */
  remind?: boolean;
}

export interface HabitLog {
  habitId: number;
  day: string; // YYYY-MM-DD (local)
}

export interface JournalEntry {
  day: string; // YYYY-MM-DD (local) — primary key
  mood: number | null; // 1..5
  tasks: string[]; // 3 morning tasks
  tasksDone: boolean[];
  night: string; // night reflection
  gratitude: string[]; // 3 thank-yous
  updatedAt: number;
}

export interface Trip {
  id?: number;
  title: string;
  place: string;
  startDate: string; // YYYY-MM-DD or ""
  endDate: string;
  notes: string;
  coverPhotoId: number | null;
  createdAt: number;
  kind?: "plan" | "memory"; // missing = memory (trips made before the planner)
  budget?: number; // savings goal
}

export type TripItemKind = "pack" | "outfit" | "place" | "pose" | "saving";

/** Everything planned for a trip: packing items, outfits, places, photo ideas, savings. */
export interface TripItem {
  id?: number;
  tripId: number;
  kind: TripItemKind;
  title: string;
  note: string;
  done: boolean; // packed / visited / clicked
  group: string; // packing group, outfit day (YYYY-MM-DD), or place id for a photo idea
  amount?: number; // savings
  day?: string; // savings date
  image?: Blob | null; // her own picture, never changed
  thumb?: Blob | null;
  createdAt: number;
}

export interface Photo {
  id?: number;
  tripId: number;
  image: Blob; // full image (never filtered; resized only if "original" is off)
  thumb: Blob; // small copy for grids
  takenAt: number | null; // from the photo itself (EXIF)
  lat: number | null; // from the photo itself, kept on-device only
  lng: number | null;
  caption: string;
  original: boolean;
  createdAt: number;
}

export interface PeriodDay {
  day: string; // YYYY-MM-DD — primary key
  flow: number; // 0 none, 1 spotting, 2 light, 3 medium, 4 heavy
  symptoms: string[];
  note: string;
  pads?: number; // pads used that day
}

export interface Pimple {
  id?: number;
  area: string; // chin, jaw, forehead, ears, cheeks, nose, other
  start: string; // YYYY-MM-DD
  end: string | null; // healed on (null = still there)
  note: string;
  createdAt: number;
}

export interface Supply {
  id?: number;
  name: string;
  count: number;
  lowAt: number;
  kind: "pads" | null; // "pads" = reduced automatically when pads are logged
  createdAt: number;
}

/** One news story from a public newspaper feed, saved by date. */
export interface NewsStory {
  id: string;
  cat: string;
  source: string;
  title: string;
  summary: string;
  link: string;
  published: number;
  day: string; // YYYY-MM-DD (local) it was published
}

/** Her own question about a story, and her own answer/notes. No AI. */
export interface NewsNote {
  id?: number;
  newsId: string;
  storyTitle: string;
  storyDay: string;
  question: string;
  answer: string;
  createdAt: number;
}

export type ExKind = "reps" | "time" | "cardio";
export type ExCat = "upper" | "lower" | "core" | "full" | "cardio" | "yoga";

/** An exercise she created herself (built-in ones live in code). */
export interface Exercise {
  id?: number;
  name: string;
  cat: ExCat;
  kind: ExKind;
  createdAt: number;
}

export interface WorkSet {
  kg?: number | null;
  reps?: number | null;
  sec?: number | null; // time exercises (plank, yoga)
  min?: number | null; // cardio
  km?: number | null;
  done: boolean;
  /**
   * Reps in reserve: how many more she could have done on this set.
   * This is what makes progression work without weights — with bodyweight there is no
   * kg to add, so "could you have done 3 more?" is the signal that it is time to move up.
   */
  rir?: number | null;
}

export interface Workout {
  id?: number;
  day: string; // YYYY-MM-DD
  title: string;
  entries: { ex: string; sets: WorkSet[]; target?: string; rest?: number }[]; // ex = "p:squats" (built-in) or "c:12" (her own); target = planned "3 × 10-12"
  minutes: number | null;
  feel: number | null; // 0 easy, 1 good, 2 hard
  note: string;
  createdAt: number;
}

export interface Routine {
  id?: number;
  name: string;
  exs: string[];
  createdAt: number;
}

export interface BodyLog {
  day: string;
  weight: number | null;
  waist: number | null;
  hips?: number | null;
  chest?: number | null;
  arm?: number | null;
  thigh?: number | null;
}

export interface FoodLog {
  id?: number;
  day: string;
  meal: "breakfast" | "lunch" | "snacks" | "dinner";
  food: string; // "f:roti..." (table) or "c:12" (her own)
  servings: number;
  photo?: Blob; // her plate (small copy, stays on the phone)
  note?: string; // how much she ate, in her words
  createdAt: number;
}

/** A food she added from a packet label (same 15 numbers as the food table). */
export interface CustomFood {
  id?: number;
  name: string;
  serving: string;
  n: number[];
  createdAt: number;
}

/** One row per day: water glasses, supplements taken, pain areas today. */
export interface FitDay {
  day: string;
  water: number;
  supps: string[];
  pain: string[];
  extra: string[]; // exercises added to today's planned workout
  phaseNormal?: boolean; // "I feel fine" — normal plan on period / pre-period days
  check?: import("./fit/trainer").Check; // trainer check-in before training
}

/**
 * One row a day for the things no existing tracker held: how she felt, not what she did.
 *
 * Deliberately NOT a second copy of anything. Weight is in bodyLogs, water and pain in
 * fitDays, sleep in sleepLogs, flow and cramps in periodDays, pimples in pimples. This
 * holds only what was genuinely missing: energy, mood, stress, digestion, skin, hair, nails.
 * Every field is optional — a blank day is a real answer, not missing data.
 */
export interface BodyNote {
  day: string; // YYYY-MM-DD — primary key
  energy?: 1 | 2 | 3 | 4 | 5;
  mood?: 1 | 2 | 3 | 4 | 5;
  stress?: 1 | 2 | 3 | 4 | 5;
  digestion?: "fine" | "bloated" | "acidity" | "constipated" | "loose";
  skin?: string[]; // dry, oily, itchy, pigmentation, breakout
  hair?: string[]; // fall, breakage, dandruff, oily-scalp, dry-scalp, washed
  nails?: string[]; // brittle, ridges, white-spots, fine
  discomfort?: string[]; // body parts that ached, in her words
  note?: string;
}

/**
 * Her English mistake log and her own self-assessment scores.
 *
 * The brief asked the coach to remember her mistakes across sessions. That needs a listener,
 * and this app has no AI — so the promise is honestly downgraded: SHE writes the mistake
 * down, and the app brings it back. A weaker promise kept beats a strong one faked.
 */
export interface EngNote {
  id?: number;
  day: string;
  kind: "mistake" | "score";
  /** For a mistake: what she said. */
  said?: string;
  /** For a mistake: the natural version she was given or found. */
  better?: string;
  /** Where it happened — a script id, a call, an interview. */
  where?: string;
  /** For a score: her 1-10 per criterion, keyed by Criterion id. */
  scores?: Record<string, number>;
  note?: string;
  /** She has gone back and used the corrected version since. Her call, not the app's. */
  fixed?: boolean;
  createdAt: number;
}

export interface BizTask {
  id?: number;
  text: string;
  done: boolean;
  createdAt: number;
}

/** Money in or out of her business. */
export interface BizMoney {
  id?: number;
  day: string;
  kind: "in" | "out";
  amount: number; // ₹
  note: string;
  createdAt: number;
}

// In demo mode this is a different IndexedDB database entirely, so demo data and her own
// data are never in the same store. See src/lib/demo.ts for why it is decided at import.
export const db = new Dexie(DB_NAME) as Dexie & {
  habits: EntityTable<Habit, "id">;
  habitLogs: Table<HabitLog, [number, string]>;
  journal: EntityTable<JournalEntry, "day">;
  trips: EntityTable<Trip, "id">;
  photos: EntityTable<Photo, "id">;
  periodDays: EntityTable<PeriodDay, "day">;
  pimples: EntityTable<Pimple, "id">;
  supplies: EntityTable<Supply, "id">;
  tripItems: EntityTable<TripItem, "id">;
  news: EntityTable<NewsStory, "id">;
  newsNotes: EntityTable<NewsNote, "id">;
  exercises: EntityTable<Exercise, "id">;
  workouts: EntityTable<Workout, "id">;
  routines: EntityTable<Routine, "id">;
  bodyLogs: EntityTable<BodyLog, "day">;
  foodLogs: EntityTable<FoodLog, "id">;
  customFoods: EntityTable<CustomFood, "id">;
  fitDays: EntityTable<FitDay, "day">;
  meta: EntityTable<{ key: string; value: unknown }, "key">;
  bizTasks: EntityTable<BizTask, "id">;
  bizMoney: EntityTable<BizMoney, "id">;
  fitTests: EntityTable<FitTest, "day">;
  sleepLogs: EntityTable<SleepLog, "day">;
  bodyNotes: EntityTable<BodyNote, "day">;
  engNotes: EntityTable<EngNote, "id">;
};

db.version(1).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
});

db.version(2).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
});

db.version(3).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
});

db.version(4).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
  supplies: "++id",
});

// meta: small settings the offline reminder (service worker) also needs to read.
db.version(5).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
  supplies: "++id",
  meta: "key",
});

db.version(6).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
  supplies: "++id",
  meta: "key",
  tripItems: "++id, tripId",
});

db.version(7).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
  supplies: "++id",
  meta: "key",
  tripItems: "++id, tripId",
  news: "id, day",
  newsNotes: "++id, newsId, createdAt",
});

db.version(8).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
  supplies: "++id",
  meta: "key",
  tripItems: "++id, tripId",
  news: "id, day",
  newsNotes: "++id, newsId, createdAt",
  exercises: "++id",
  workouts: "++id, day",
  routines: "++id",
  bodyLogs: "day",
});

db.version(9).stores({
  habits: "++id, order",
  habitLogs: "[habitId+day], habitId, day",
  journal: "day",
  trips: "++id, startDate, createdAt",
  photos: "++id, tripId, takenAt",
  periodDays: "day",
  pimples: "++id, start",
  supplies: "++id",
  meta: "key",
  tripItems: "++id, tripId",
  news: "id, day",
  newsNotes: "++id, newsId, createdAt",
  exercises: "++id",
  workouts: "++id, day",
  routines: "++id",
  bodyLogs: "day",
  foodLogs: "++id, day",
  customFoods: "++id",
  fitDays: "day",
});

db.version(10).stores({
  bizTasks: "++id, done",
  bizMoney: "++id, day",
});

// Fitness Test Day — the trainer's assessment battery, one row per test day.
db.version(11).stores({
  fitTests: "day",
});

// Sleep & recovery — one row per morning she wakes up.
db.version(12).stores({
  sleepLogs: "day",
});

// v13: the body journal — how she felt, which nothing else stored.
db.version(13).stores({
  bodyNotes: "day",
});

// v14: her English mistake log and self-assessment scores.
db.version(14).stores({
  engNotes: "++id, day, kind",
});

export type { FitTest, SleepLog };

export function emptyJournal(day: string): JournalEntry {
  return {
    day,
    mood: null,
    tasks: ["", "", ""],
    tasksDone: [false, false, false],
    night: "",
    gratitude: ["", "", ""],
    updatedAt: Date.now(),
  };
}
