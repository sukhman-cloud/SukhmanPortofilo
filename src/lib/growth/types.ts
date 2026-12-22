// Content types for "Personal Development & Personality Mastery".
//
// Same bar as the business school: every lesson is written by hand from retrieved research,
// every claim carries a source, and anything that is custom rather than evidence says so.
// No AI in the app. Text is Roman Punjabi; English terms kept where they are the normal word.

import type { Source } from "../biz/types";
export type { Source };

/** How solid a teaching point is. We show this, so she always knows what she is being told. */
export type Ground =
  | "evidence" // published research supports it
  | "convention" // cultural/professional norm, not a research finding
  | "practice"; // practitioner craft: sensible, but not a studied claim

export interface Point {
  text: string;
  ground: Ground;
}

export interface GrowthLesson {
  id: string; // kebab-case, unique
  module: string; // GrowthModule id
  title: string; // Roman Punjabi
  minutes: number;
  after: string; // "what she can do after this", one line
  why: string; // 1-2 lines: why this matters for her
  sections: { h: string; body: string[] }[];
  points: Point[]; // the teachable techniques, each labelled by how well grounded it is
  example: { title: string; story: string };
  myths?: string[]; // popular beliefs this lesson kills, with the reason
  mistakes: string[];
  practice: { title: string; minutes: number; steps: string[] }; // a 20-min solo exercise
  check: { q: string; options: string[]; answer: number; why: string }[];
  sources: Source[];
}

export interface GrowthModule {
  id: string;
  n: number; // 1..13, the order the user gave
  title: string; // Roman Punjabi
  sub: string; // one line
  icon: string; // Icon name
}
