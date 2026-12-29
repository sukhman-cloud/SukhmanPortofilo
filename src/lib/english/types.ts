// English fluency: content types.
//
// Honesty first, because this is the one section where faking would be easy and useless.
// The brief asked for a live coach: ask her questions, listen to her speak, score her out of
// 100, remember her mistakes across sessions. Three of those four need a listener, and this
// app has no AI in it — by her own rule, and there is no API key anywhere in the codebase.
//
// So the split is drawn in the open, not papered over:
//   - Everything writable by hand lives here: lessons, two-sided scripts, pronunciation
//     rules, the daily routine, expressions with real usage notes.
//   - The mistake log is hers to fill. The app does not catch her mistakes; it brings back
//     the ones she wrote down.
//   - Self-assessment is labelled self-assessment. It is a ruler, not an exam result.
//   - Where a drill needs ears, the page says so and names what to use instead.
//
// Explanations are Roman Punjabi; the English being taught is real English, modern and
// spoken, with the textbook version shown beside it so she can see the difference.

import type { Source } from "../biz/types";
export type { Source };

/** Her five stages, kept exactly as she wrote them, plus the three support modules. */
export type Stage = 1 | 2 | 3 | 4 | 5;

/** How sure we are that a phrasing really is the natural one. */
export type Usage =
  | "standard" // normal in every variety of English
  | "british" // more common in British English
  | "american" // more common in American English
  | "casual" // friends, not a manager or a guest
  | "formal"; // work, guests, interviews

/** One expression taught the way she asked: in context, with both registers. */
export interface Expression {
  /** The English, as it is actually said. */
  en: string;
  /** What it means, in Punjabi. */
  pa: string;
  /** When to reach for it. */
  when: string;
  casual?: string;
  formal?: string;
  /** Near neighbours, so she can vary instead of repeating one phrase. */
  near?: string[];
  /** The mistake Indian speakers most often make with this one. */
  careful?: string;
  usage?: Usage;
}

/** Textbook English vs what people actually say — her rule 6, on every lesson. */
export interface Pair {
  book: string;
  real: string;
  /** Why the second one sounds natural. This is the whole point of the pair. */
  why: string;
}

/** One line of a roleplay, marked with who says it. */
export interface Line {
  who: "you" | "them";
  en: string;
  /** Only where the line hides something worth noticing. */
  note?: string;
}

/** A full two-sided conversation she can read aloud — both parts are written. */
export interface Script {
  id: string;
  packId: string;
  title: string;
  /** Where this happens and what she wants out of it. */
  setting: string;
  lines: Line[];
  /** The five expressions that do the real work in this conversation. */
  keys: Expression[];
  /** What sounds rude or odd here, and why. */
  avoid: { wrong: string; better: string; why: string }[];
  /** The harder version: the complaint, the misunderstanding, the demanding guest. */
  twist?: { setup: string; lines: Line[] };
}

/** One of the four situation packs. */
export interface Pack {
  id: string;
  title: string;
  sub: string;
  icon: string;
}

export interface Lesson {
  id: string;
  module: string;
  stage?: Stage;
  title: string;
  minutes: number;
  /** What she can do after this, in one line. Not "what we covered". */
  after: string;
  /** Short, plain Punjabi explanation of the idea. */
  idea: string[];
  pairs?: Pair[];
  expressions?: Expression[];
  /** Something to say out loud right now, alone, with no listener needed. */
  outLoud?: { title: string; steps: string[] };
  /** The gate: what she must be able to do before moving on. She decides, not a day count. */
  before?: string[];
  sources?: Source[];
}

export interface Module {
  id: string;
  n: number;
  title: string;
  sub: string;
  icon: string;
  /** Which of her five stages this is, where it is one of them. */
  stage?: Stage;
}

/** One free resource, with what it actually trains. */
export interface Resource {
  name: string;
  /** Shown as text. The app opens nothing — she types it into her browser herself. */
  url: string;
  trains: string[];
  how: string;
  /** What it is not good for, so she does not waste the hour. */
  not?: string;
}

/** The ten things she asked to be judged on. Scored by her, about herself. */
export interface Criterion {
  id: string;
  title: string;
  /** What a weak, an okay and a strong answer looks like — so a number means something. */
  bands: [string, string, string];
}
