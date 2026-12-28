// Content types for the Career section — Aviation, Airport & Hospitality.
//
// Same bar as the business school and the growth modules: every role is written by hand
// from retrieved research, every figure carries a source, and anything that is an estimate
// says so on the card. No AI in the app.
//
// Why the honesty label matters more here than anywhere else in the app: no airline and no
// hotel publishes a pay scale. Every salary number in circulation is a third-party guess,
// and they contradict each other badly — the same job gets quoted at figures many times
// apart. So salary renders as a range that *looks* like an estimate, never as a fact.

import type { Source } from "../biz/types";
export type { Source };

/** How solid a claim or a figure is. Always shown, so she knows what she is reading. */
export type Claim =
  | "verified" // an official or primary source says it
  | "estimate" // third-party figures, and they disagree
  | "opinion"; // my reading of the evidence, labelled as mine

/**
 * Where a role sits in a company. This exists so operational, skilled, supervisory,
 * management and corporate work stay visibly distinct *without the prose ever ranking
 * people*. The chip does that job; the writing does not have to.
 */
export type Level = "entry" | "skilled" | "supervisory" | "management" | "corporate";

/** Where the person physically is. The single biggest difference in day-to-day life. */
export type Where =
  | "air" // on the aircraft
  | "airport" // at the airport, on shift
  | "hotel" // inside a hotel
  | "office"; // a desk, usually head office, usually office hours

/** Is a degree actually required, or only preferred? Job postings disagree, so three states. */
export type DegreeNeed = "must" | "usually" | "no";

export interface Money {
  start: string; // fresher / first job
  mid: string; // about 3-5 years in
  senior: string; // about 8-10 years in
  note?: string; // the caveat that makes the numbers honest
  claim: Claim;
}

export interface Role {
  id: string; // kebab-case, unique
  module: string; // CareerModule id
  name: string;
  also?: string; // other names the same job is advertised under
  sector: string; // Sector id
  level: Level;
  white: boolean; // is this a white-collar professional role?
  where: Where;
  gate: string; // the ONE hard requirement that decides eligibility
  rare?: boolean; // a role people generally do not know exists
  what: string; // what exactly this job is
  day: string[]; // what the person actually does, hour to hour
  owns: string[]; // what they are responsible for
  qual: string; // qualifications required, in plain words
  degree: DegreeNeed;
  skills: string[];
  fits: string; // who this suits — temperament, not flattery
  money: Money;
  growth: string[]; // where this leads, with realistic years
  hours: string;
  offs: string; // weekly offs, and whether weekends are working days
  load: string; // physical and mental workload, honestly
  dress: string; // dress code and grooming expectations
  pros: string[];
  cons: string[];
  abroad: string; // international opportunities, and what they really require
  sources: Source[];
}

export interface Sector {
  id: string;
  n: number;
  name: string;
  oneLine: string;
  what: string[]; // a few short paragraphs: what this part of the industry is
  money: string; // how money actually flows here — this explains why the roles exist
  confusedWith?: string[]; // sector ids people mix this up with
  diff?: string; // how it differs from those
  sources: Source[];
}

export interface CareerModule {
  id: string;
  n: number;
  title: string; // Roman Punjabi
  sub: string; // one line
  icon: string; // Icon name
}

/** One row of the side-by-side comparison. Scores are 1-5 and are my reading, not data. */
export interface CompareRow {
  id: string;
  label: string;
  entryEase: number; // 5 = easiest to get into
  qualNeed: number; // 5 = least education needed
  pay: number; // 5 = best pay for the effort
  growth: number; // 5 = best long-term growth
  pro: number; // 5 = most professional/corporate environment
  balance: number; // 5 = best work-life balance
  abroad: number; // 5 = best international options
  toMgmt: number; // 5 = clearest road to a management job
  note: string; // the one sentence that matters about this option
}

export interface RoadStep {
  month: number; // 1-6
  title: string;
  why: string;
  does: string[]; // what to actually do this month
  free: { label: string; where: string }[]; // free resources — shown as text, never as links
  check: string; // what she should be able to do by the end of the month
}

export const LEVEL_ORDER: Level[] = ["entry", "skilled", "supervisory", "management", "corporate"];
