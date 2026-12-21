// Content types for the Business section ("business school", market radar, platform guides).
// All content is written by hand from research (sources listed on every item). No AI in the app.
// Text is Roman Punjabi (English business words kept as they are: profit, margin, niche...).

export interface Source {
  label: string; // short, e.g. "YouTube Help: YPP eligibility (2026)"
  url: string;
}

export interface Lesson {
  id: string; // kebab-case, unique
  module: string; // Module id
  title: string;
  minutes: number; // reading time
  why: string; // 1-2 lines: why this matters for her income
  sections: { h: string; body: string[] }[]; // headed sections, each a few short paragraphs
  example: { title: string; story: string }; // a real case (prefer Indian); what happened and the lesson
  numbers?: { label: string; value: string }[]; // key facts/figures worth remembering
  mistakes: string[]; // common beginner mistakes
  doToday: string; // one small action she can do today (15-60 min)
  check: { q: string; options: string[]; answer: number; why: string }[]; // 2-3 questions that test understanding, not memory
  sources: Source[];
}

export interface Module {
  id: string;
  title: string;
  sub: string; // one line
}

export type IdeaKind = "content" | "digital-product" | "service" | "product" | "skill" | "local";
export type Trend = "rising" | "steady" | "crowded";

export interface Idea {
  id: string;
  name: string;
  kind: IdeaKind;
  rare: boolean; // true = few people know/do this
  what: string; // what the business is, 2-3 lines
  money: string; // exactly how money comes in
  startCost: string; // e.g. "₹0-2,000"
  firstIncome: string; // e.g. "1-3 mahine"
  hoursWeek: string; // e.g. "5-10"
  skills: string[];
  risk: "low" | "medium" | "high";
  trend: Trend;
  whyNow: string; // why this works in 2026 (with facts)
  firstSteps: string[]; // 4-6 concrete steps for the first 30 days
  example: string; // a real person/brand doing it (name if public), with numbers if known
  pitfalls: string[];
  platforms: string[]; // where it is done/sold
  sources: Source[];
}

export interface Platform {
  id: string;
  name: string;
  oneLine: string;
  howPays: string[]; // every way the platform/its audience pays you
  rules: { label: string; value: string }[]; // eligibility & key rules with numbers (as of the research date)
  works: string[]; // what is working now
  avoid: string[]; // what not to do
  plan30: string[]; // a 30-day start plan, one line per step/week
  goodFor: string[]; // which kinds of business fit
  sources: Source[];
}
