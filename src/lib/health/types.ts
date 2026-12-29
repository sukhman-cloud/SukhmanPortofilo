// The Health & Body system: types.
//
// This is not a course. There are no chapters, no lessons, no completion bars. It is one
// engine that reads what she already recorded, says what it can honestly say about it, and
// explains why — nothing more.
//
// Two labels run through everything, because the brief asked for them and because the app
// would otherwise be guessing out loud:
//
//   certainty — how much the DATA supports this statement about her.
//   strength  — how solid the GENERAL claim behind the advice is.
//
// Both are shown on screen. A rule-based result is never called AI, and there is no AI in
// this app at all: every line below was written by hand from the sources listed with it.

import type { Source } from "../biz/types";
export type { Source };

/** How well her own records support a statement. */
export type Certainty =
  | "recorded" // straight off her own records: "you logged 4 workouts"
  | "pattern" // repeated across enough days to be worth noticing, not proof
  | "unclear"; // too little recorded, or too many explanations — say so

/** How solid the general health claim behind a suggestion is. */
export type Strength =
  | "evidence" // published research or a national guideline supports it
  | "guideline" // a standard clinical/nutrition recommendation (e.g. ICMR RDA)
  | "practice"; // sensible, widely used, not a studied claim

/** Where a card's numbers came from, so nothing on the dashboard looks invented. */
export type Area =
  | "weight"
  | "food"
  | "water"
  | "sleep"
  | "activity"
  | "cycle"
  | "body" // energy, mood, stress, digestion
  | "skin"
  | "labs";

/** One thing the dashboard says about her, right now. */
export interface Signal {
  id: string;
  area: Area;
  /** The headline, in her own language. */
  text: string;
  /** The number or state behind it, if there is one. */
  value?: string;
  certainty: Certainty;
  /** "Understand why" — expandable, never forced open. */
  why?: string;
  /** Nothing recorded yet for this area: the card asks instead of guessing. */
  empty?: boolean;
}

/** One practical thing to do, with its reasoning attached. */
export interface Guidance {
  id: string;
  area: Area;
  /** What to do. One line, actionable today. */
  action: string;
  /** Why it was suggested to HER — points at her own data. */
  because: string;
  /** What this does inside the body, and what it cannot do. The "Understand why" text. */
  why: string;
  strength: Strength;
  /** Concrete, cheap, vegetarian, Punjabi-kitchen things. */
  how?: string[];
  /** The honest limit of this suggestion. Rendered, always. */
  limit?: string;
  sources: Source[];
}

/** A warning sign that belongs with a doctor, not with this app. */
export interface RedFlag {
  id: string;
  text: string;
  /** What she recorded that raised it. */
  because: string;
  /** "see a doctor" vs "mention it at the next visit" — never softer than the sign deserves. */
  urgency: "now" | "soon" | "mention";
}

/** Everything the dashboard needs, worked out once. */
export interface HealthRead {
  today: string;
  signals: Signal[];
  guidance: Guidance[];
  flags: RedFlag[];
  /** How much of today she has actually recorded, so empty states read as empty, not as zero. */
  logged: { food: boolean; water: boolean; sleep: boolean; body: boolean; weight: boolean };
}
