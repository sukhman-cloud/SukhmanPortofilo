// The dummy data that fills demo mode.
//
// Three rules this file follows:
//
// 1. It only ever writes to whatever database `db` is currently pointing at, and it refuses
//    to run unless demo mode is on. In demo mode that is `sukhman-life-demo`. It therefore
//    cannot touch her own data — see src/lib/demo.ts.
// 2. The person in this data is invented. Nothing here is Sukhman's: not the name, not the
//    body numbers, not the journal lines, not the money. Anyone shown the demo sees a
//    made-up life, so there is nothing real to leak.
// 3. It is deterministic. The same reset produces the same demo, so a reset is predictable
//    rather than a surprise.

import { db } from "./db";
import { isDemo } from "./demo";
import { addDays, dayKey } from "./date";
import { buildWeek, exKey, type FitProfile } from "./fit/plan";
import { foodKey } from "./fit/nutrition";

/** Deterministic pseudo-random, so every reset rebuilds the same demo. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const DEMO_PROFILE: FitProfile = {
  age: 29,
  height: 163,
  weight: 61,
  goalWeight: 57,
  goal: "tone",
  goals: ["tone", "strength"],
  level: 2,
  days: 4,
  minutes: 40,
  equip: ["mat", "band", "chair"],
  focus: ["glutes", "core"],
  pain: [],
  activity: "light",
  diet: "veg",
  pcos: false,
};

const HABITS = [
  { name: "Morning walk", emoji: "activity", target: 5, at: "07:00" },
  { name: "Water — 8 glasses", emoji: "drop", target: 7 },
  { name: "Read 10 pages", emoji: "book-open", target: 5, at: "21:30" },
  { name: "Sunscreen", emoji: "bottle", target: 7, at: "08:30" },
  { name: "No phone after 11", emoji: "phone", target: 6 },
];

const JOURNAL = [
  {
    mood: 4,
    tasks: ["Finish the Thursday report", "Call the bank about the card", "Iron clothes for tomorrow"],
    night: "Long day but the report is off my desk. I keep underestimating how much lighter I feel once a thing is actually finished.",
    gratitude: ["Mummy's tea at 6am", "A seat on the bus", "The report being done"],
  },
  {
    mood: 3,
    tasks: ["Grocery list", "Reply to Simran", "Stretch for 10 minutes"],
    night: "Slow day. Did not get to the stretching. Not going to make it a big deal — I walked instead.",
    gratitude: ["Rain in the evening", "Simran's long voice note", "Clean kitchen"],
  },
  {
    mood: 5,
    tasks: ["Submit the form", "Book the train", "Wash hair"],
    night: "Train is booked. I had been putting that off for two weeks for no reason at all.",
    gratitude: ["Train tickets confirmed", "Papa laughing at my joke", "Hot water"],
  },
  {
    mood: 2,
    tasks: ["Pay the electricity bill", "Pack lunch", "Sleep by 11"],
    night: "Felt low most of the day and I am not sure why. Ate properly and went to bed early, which is probably the right answer.",
    gratitude: ["Nobody needed anything from me today", "Quiet morning", "My own bed"],
  },
  {
    mood: 4,
    tasks: ["Plan next week", "Clean the almirah", "Write to Nani"],
    night: "The almirah took three hours and I enjoyed every minute. Found the earrings I thought I lost in March.",
    gratitude: ["Finding the earrings", "An unhurried Sunday", "Nani's reply"],
  },
];

const MEALS: { meal: "breakfast" | "lunch" | "snacks" | "dinner"; food: string; servings: number }[] = [
  { meal: "breakfast", food: "Poha", servings: 1 },
  { meal: "breakfast", food: "Curd / dahi (toned)", servings: 1 },
  { meal: "lunch", food: "Roti (wheat, plain)", servings: 2 },
  { meal: "lunch", food: "Dal tadka (toor)", servings: 1 },
  { meal: "snacks", food: "Tea (milk + sugar)", servings: 1 },
  { meal: "dinner", food: "Phulka", servings: 2 },
  { meal: "dinner", food: "Palak paneer", servings: 1 },
];

const WORKOUT_DAYS = [
  { back: 1, title: "Glutes & core", exs: ["Glute bridges", "Squats", "Curtsy lunge", "Plank"], feel: 1, minutes: 38 },
  { back: 3, title: "Upper body", exs: ["Knee push-ups", "Dumbbell row", "Shoulder press", "Plank"], feel: 2, minutes: 42 },
  { back: 5, title: "Lower body", exs: ["Squats", "Romanian deadlift", "Lunges", "Calf raises"], feel: 1, minutes: 40 },
  { back: 8, title: "Glutes & core", exs: ["Hip thrusts", "Donkey kicks", "Fire hydrants", "Plank"], feel: 0, minutes: 35 },
  { back: 10, title: "Full body", exs: ["Squats", "Knee push-ups", "Romanian deadlift", "Plank"], feel: 1, minutes: 45 },
];

/** True if the demo database has already been filled. */
async function alreadySeeded() {
  return (await db.habits.count()) > 0;
}

/**
 * Fill the demo database. Safe to call on every load — it does nothing if already seeded,
 * and it throws rather than run outside demo mode.
 */
export async function ensureDemoSeed() {
  if (!isDemo()) throw new Error("ensureDemoSeed called outside demo mode");
  if (await alreadySeeded()) return;

  const today = dayKey();
  const rand = rng(20261228);

  // ---------- habits, with a believable (not perfect) streak history ----------
  const habitIds: number[] = [];
  for (let i = 0; i < HABITS.length; i++) {
    const h = HABITS[i];
    const id = await db.habits.add({
      name: h.name,
      emoji: h.emoji,
      order: i,
      archived: false,
      createdAt: Date.now() - 60 * 864e5,
      target: h.target,
      at: h.at,
      remind: false,
    });
    habitIds.push(id as number);
  }
  const logs: { habitId: number; day: string }[] = [];
  for (const id of habitIds) {
    for (let d = 44; d >= 0; d--) {
      if (rand() < 0.72) logs.push({ habitId: id, day: addDays(today, -d) });
    }
  }
  await db.habitLogs.bulkPut(logs);

  // ---------- journal ----------
  await db.journal.bulkPut(
    JOURNAL.map((j, i) => ({
      day: addDays(today, -(i * 2 + 1)),
      mood: j.mood,
      tasks: j.tasks,
      tasksDone: [true, i % 2 === 0, false],
      night: j.night,
      gratitude: j.gratitude,
      updatedAt: Date.now() - i * 864e5,
    })),
  );

  // ---------- cycle ----------
  await db.periodDays.bulkPut([
    { day: addDays(today, -23), flow: 2, symptoms: ["cramps"], note: "", pads: 3 },
    { day: addDays(today, -22), flow: 4, symptoms: ["cramps", "tired"], note: "Heavy day, stayed in.", pads: 5 },
    { day: addDays(today, -21), flow: 3, symptoms: ["tired"], note: "", pads: 4 },
    { day: addDays(today, -20), flow: 2, symptoms: [], note: "", pads: 3 },
    { day: addDays(today, -19), flow: 1, symptoms: [], note: "", pads: 1 },
  ]);
  await db.supplies.bulkPut([{ name: "Pads", count: 11, lowAt: 5, kind: "pads", createdAt: Date.now() }]);

  // ---------- body measurements, drifting slowly and not in a straight line ----------
  const body = [];
  for (let w = 8; w >= 0; w--) {
    body.push({
      day: addDays(today, -w * 7),
      weight: Math.round((62.4 - (8 - w) * 0.18 + (rand() - 0.5) * 0.6) * 10) / 10,
      waist: Math.round((79 - (8 - w) * 0.25 + (rand() - 0.5) * 0.8) * 10) / 10,
      hips: 97,
      thigh: 56,
      arm: 28,
      chest: null,
    });
  }
  await db.bodyLogs.bulkPut(body);

  // ---------- food, for the last five days ----------
  const foodLogs = [];
  for (let d = 4; d >= 0; d--) {
    for (const m of MEALS) {
      if (rand() < 0.85) {
        foodLogs.push({
          day: addDays(today, -d),
          meal: m.meal,
          food: foodKey({ name: m.food }),
          servings: m.servings,
          createdAt: Date.now() - d * 864e5,
        });
      }
    }
  }
  await db.foodLogs.bulkAdd(foodLogs);

  // ---------- workouts ----------
  await db.workouts.bulkAdd(
    WORKOUT_DAYS.map((w) => ({
      day: addDays(today, -w.back),
      title: w.title,
      entries: w.exs.map((name) => ({
        ex: exKey(name),
        sets: [
          { reps: 12, kg: null, sec: null, done: true },
          { reps: 11, kg: null, sec: null, done: true },
          { reps: 10, kg: null, sec: null, done: true },
        ],
        target: "3 × 10-12",
      })),
      minutes: w.minutes,
      feel: w.feel,
      note: "",
      createdAt: Date.now() - w.back * 864e5,
    })),
  );

  // ---------- water, supplements and sleep ----------
  const fitDays = [];
  for (let d = 6; d >= 0; d--) {
    fitDays.push({
      day: addDays(today, -d),
      water: 5 + Math.floor(rand() * 4),
      supps: d % 2 === 0 ? ["vitd"] : [],
      pain: [],
      extra: [],
    });
  }
  await db.fitDays.bulkPut(fitDays);
  await db.sleepLogs.bulkPut([
    { day: addDays(today, -1), bed: "23:20", wake: "06:50", hours: 7.5, quality: 4, note: "" },
    { day: addDays(today, -2), bed: "00:10", wake: "07:00", hours: 6.8, quality: 3, note: "Slept late reading." },
    { day: addDays(today, -3), bed: "22:50", wake: "06:30", hours: 7.7, quality: 4, note: "" },
    { day: addDays(today, -4), bed: "23:40", wake: "06:40", hours: 7, quality: 3, note: "" },
    { day: addDays(today, -5), bed: "23:05", wake: "07:10", hours: 8.1, quality: 5, note: "Best sleep in a while." },
  ]);

  // ---------- fitness profile and this week's plan ----------
  await db.meta.put({ key: "fitProfile", value: DEMO_PROFILE });
  await db.meta.put({ key: "fitPlan", value: buildWeek(DEMO_PROFILE, 42) });
  await db.meta.put({ key: "supplements", value: ["vitd"] });
  await db.meta.put({ key: "workoutGoal", value: "tone" });

  // ---------- trips ----------
  const tripId = (await db.trips.add({
    title: "Manali, October",
    place: "Manali, Himachal Pradesh",
    startDate: addDays(today, -74),
    endDate: addDays(today, -69),
    notes: "Five days. Cold mornings, Old Manali for coffee, one very bad bus ride back.",
    coverPhotoId: null,
    createdAt: Date.now() - 80 * 864e5,
    kind: "memory",
  })) as number;
  const planId = (await db.trips.add({
    title: "Amritsar with Mummy",
    place: "Amritsar, Punjab",
    startDate: addDays(today, 40),
    endDate: addDays(today, 43),
    notes: "Darbar Sahib early morning, Jallianwala Bagh, and the Hall Bazaar shopping Mummy keeps talking about.",
    coverPhotoId: null,
    createdAt: Date.now() - 10 * 864e5,
    kind: "plan",
    budget: 14000,
  })) as number;
  await db.tripItems.bulkAdd([
    { tripId: planId, kind: "pack", title: "Dupattas for the Darbar Sahib", note: "", done: true, group: "clothes", createdAt: Date.now() },
    { tripId: planId, kind: "pack", title: "Comfortable walking shoes", note: "", done: false, group: "clothes", createdAt: Date.now() },
    { tripId: planId, kind: "saving", title: "Saved in November", note: "", done: false, group: "", amount: 5000, day: addDays(today, -30), createdAt: Date.now() },
    { tripId: planId, kind: "saving", title: "Saved in December", note: "", done: false, group: "", amount: 4000, day: addDays(today, -2), createdAt: Date.now() },
    { tripId, kind: "pack", title: "Thermals", note: "Needed them every single morning.", done: true, group: "clothes", createdAt: Date.now() },
  ]);

  // ---------- business ----------
  await db.bizTasks.bulkAdd([
    { text: "Photograph the six new dupattas in daylight", done: true, createdAt: Date.now() - 9 * 864e5 },
    { text: "Write the WhatsApp catalogue descriptions", done: true, createdAt: Date.now() - 7 * 864e5 },
    { text: "Ask Simran's cousin about the Ludhiana supplier", done: false, createdAt: Date.now() - 3 * 864e5 },
    { text: "Decide the courier for outside-Punjab orders", done: false, createdAt: Date.now() - 1 * 864e5 },
  ]);
  await db.bizMoney.bulkAdd([
    { day: addDays(today, -26), kind: "out", amount: 4200, note: "First six dupattas", createdAt: Date.now() },
    { day: addDays(today, -18), kind: "in", amount: 1600, note: "Two sold — Simran's office", createdAt: Date.now() },
    { day: addDays(today, -11), kind: "in", amount: 2400, note: "Three sold", createdAt: Date.now() },
    { day: addDays(today, -9), kind: "out", amount: 350, note: "Courier", createdAt: Date.now() },
    { day: addDays(today, -4), kind: "in", amount: 800, note: "One sold", createdAt: Date.now() },
  ]);

  // ---------- a few lessons marked read, so progress bars are not all at zero ----------
  await db.meta.put({ key: "bizLessons", value: ["value-to-paisa", "opportunity-cost"] });
  await db.meta.put({ key: "growthLessons", value: ["discipline-willpower-nahi-system"] });
}
