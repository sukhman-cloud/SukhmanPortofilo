// The client consultation — what a dietitian and a trainer ask before they write anything.
//
// Three jobs:
//   1. Screen for anything that needs a doctor first (a PAR-Q+ style screen).
//   2. Collect the history a plan actually depends on: conditions, medicines, digestion,
//      sleep, food likes and dislikes, meal timings, budget, training experience.
//   3. Turn all of that into plain, rule-based advice and safe limits. No AI, no diagnosis.
//
// Boundary, stated here and shown on screen: this works out nutrition and training.
// Diagnosing, prescribing and changing medicine is a doctor's job, never this app's.

import type { FitProfile } from "./plan";

export type Condition =
  | "thyroid" | "pcos" | "diabetes" | "bp" | "anaemia" | "cholesterol" | "fattyLiver" | "ibs" | "backKnee";
export type Digest = "constipation" | "acidity" | "bloating" | "fine";
export type Challenge = "cravings" | "emotional" | "lateNight" | "skipMeals" | "outside" | "noTime";
export type Experience = "none" | "some" | "regular";
export type Budget = "low" | "medium" | "open";

/** The PAR-Q+ style screen. Any "yes" means: talk to a doctor before pushing hard. */
export const SAFETY_KEYS = ["heart", "chestPain", "dizzy", "jointWorse", "chronicMeds", "toldCareful", "pregnant"] as const;
export type SafetyKey = (typeof SAFETY_KEYS)[number];

export interface Intake {
  done: boolean;
  step: number; // so she can stop half-way and come back
  safety: SafetyKey[]; // the ones she answered yes to
  cleared: boolean; // "a doctor has said exercise is fine for me"
  conditions: Condition[];
  meds: string;
  family: Condition[];
  sleepHours: number; // 4-10
  digestion: Digest[];
  waterGlasses: number;
  challenges: Challenge[];
  allergies: string;
  dislikes: string;
  meals: { breakfast: string; lunch: string; dinner: string };
  budget: Budget;
  experience: Experience;
  injuries: string;
  updatedAt: number;
}

export const EMPTY_INTAKE: Intake = {
  done: false,
  step: 0,
  safety: [],
  cleared: false,
  conditions: [],
  meds: "",
  family: [],
  sleepHours: 7,
  digestion: [],
  waterGlasses: 6,
  challenges: [],
  allergies: "",
  dislikes: "",
  meals: { breakfast: "08:30", lunch: "13:30", dinner: "20:30" },
  budget: "medium",
  experience: "none",
  injuries: "",
  updatedAt: 0,
};

/** True when something in the screen says: get cleared before training hard. */
export const needsDoctor = (i: Intake) => i.safety.length > 0 && !i.cleared;

/** Training limits the consultation imposes, whatever the plan would otherwise say. */
export interface Limits {
  maxLevel: 1 | 2 | 3;
  gentleOnly: boolean;
  reasons: string[]; // keys into the strings file
}

export function limitsOf(i: Intake, p: FitProfile): Limits {
  const reasons: string[] = [];
  let maxLevel: 1 | 2 | 3 = 3;
  let gentleOnly = false;

  if (needsDoctor(i)) {
    gentleOnly = true;
    maxLevel = 1;
    reasons.push("doctorFirst");
  }
  if (i.safety.includes("pregnant") && !i.cleared) reasons.push("pregnant");
  if (i.safety.includes("jointWorse") || i.injuries.trim()) {
    maxLevel = Math.min(maxLevel, 2) as 1 | 2 | 3;
    reasons.push("joints");
  }
  if (i.experience === "none") {
    maxLevel = Math.min(maxLevel, 2) as 1 | 2 | 3;
    reasons.push("beginner");
  }
  if (i.sleepHours < 6) reasons.push("sleepShort");
  if (p.pain.length >= 3) reasons.push("manyPains");
  return { maxLevel, gentleOnly, reasons };
}

export interface Note {
  key: string; // which string to show
  tone: "care" | "food" | "train";
}

/**
 * The consultation's own advice. Every line is a rule a dietitian or trainer would apply,
 * and every one of them is about food, routine or training load — never about medicine.
 */
export function intakeNotes(i: Intake, p: FitProfile): Note[] {
  const out: Note[] = [];
  const has = (c: Condition) => i.conditions.includes(c);

  if (needsDoctor(i)) out.push({ key: "doctorFirst", tone: "care" });
  if (i.safety.includes("pregnant")) out.push({ key: "pregnant", tone: "care" });

  // --- conditions: food and routine only ---
  if (has("thyroid")) out.push({ key: "thyroid", tone: "care" });
  if (has("anaemia") || i.family.includes("anaemia")) out.push({ key: "anaemia", tone: "food" });
  if (has("diabetes")) out.push({ key: "diabetes", tone: "care" });
  if (has("bp")) out.push({ key: "bp", tone: "food" });
  if (has("cholesterol")) out.push({ key: "cholesterol", tone: "food" });
  if (has("fattyLiver")) out.push({ key: "fattyLiver", tone: "food" });
  if (has("ibs")) out.push({ key: "ibs", tone: "food" });
  if (p.pcos || has("pcos")) out.push({ key: "pcos", tone: "food" });

  // --- family history: a reason to get tested, not a diagnosis ---
  const fam = i.family.filter((c) => c !== "backKnee");
  if (fam.length && !fam.every((c) => i.conditions.includes(c))) out.push({ key: "family", tone: "care" });

  // --- digestion ---
  if (i.digestion.includes("constipation")) out.push({ key: "constipation", tone: "food" });
  if (i.digestion.includes("acidity")) out.push({ key: "acidity", tone: "food" });
  if (i.digestion.includes("bloating")) out.push({ key: "bloating", tone: "food" });

  // --- sleep ---
  if (i.sleepHours < 6) out.push({ key: "sleepShort", tone: "care" });
  if (i.sleepHours >= 6 && i.sleepHours < 7) out.push({ key: "sleepOk", tone: "care" });

  // --- water ---
  if (i.waterGlasses < 6) out.push({ key: "waterLow", tone: "food" });

  // --- eating habits ---
  if (i.challenges.includes("skipMeals")) out.push({ key: "skipMeals", tone: "food" });
  if (i.challenges.includes("lateNight")) out.push({ key: "lateNight", tone: "food" });
  if (i.challenges.includes("cravings")) out.push({ key: "cravings", tone: "food" });
  if (i.challenges.includes("emotional")) out.push({ key: "emotional", tone: "care" });
  if (i.challenges.includes("outside")) out.push({ key: "outside", tone: "food" });
  if (i.challenges.includes("noTime")) out.push({ key: "noTime", tone: "train" });

  // --- budget ---
  if (i.budget === "low") out.push({ key: "budgetLow", tone: "food" });

  // --- diet ---
  if (p.diet === "veg") out.push({ key: "vegProtein", tone: "food" });

  // --- training ---
  if (i.experience === "none") out.push({ key: "beginner", tone: "train" });
  if (i.experience === "regular") out.push({ key: "experienced", tone: "train" });
  if (i.injuries.trim()) out.push({ key: "injuries", tone: "train" });

  return out;
}

/**
 * Make the limits real, not just words on a card.
 *
 * `gentleOnly` means something in the safety screen is unresolved, so the day becomes the
 * period-style gentle session (the one already tuned for low-strain days) rather than
 * strength work. Otherwise we hold the level cap by trimming a set and lengthening rest.
 */
export function applyLimits<T extends { type: string; main: { sets: number; rest: number }[] }>(
  day: T,
  gentleDay: T,
  lim: Limits,
  level: 1 | 2 | 3,
): T {
  if (day.type === "rest") return day;
  if (lim.gentleOnly) return gentleDay;
  if (level <= lim.maxLevel) return day;
  return { ...day, main: day.main.map((i) => ({ ...i, sets: Math.max(1, i.sets - 1), rest: i.rest + 15 })) };
}

/** Meal timing advice straight from the clock she gave us. */
export function mealGaps(i: Intake): { longest: number; bedGap: number } {
  const mins = (s: string) => {
    const [h, m] = s.split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  };
  const b = mins(i.meals.breakfast), l = mins(i.meals.lunch), d = mins(i.meals.dinner);
  return { longest: Math.max(l - b, d - l) / 60, bedGap: (24 * 60 - d) / 60 };
}
