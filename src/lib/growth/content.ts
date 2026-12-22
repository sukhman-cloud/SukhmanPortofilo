// One place the Personal Development pages read content from.
import { GROWTH_MODULES } from "./modules";
import { LESSONS_A } from "./partA";
import { LESSONS_B } from "./partB";
import { LESSONS_C } from "./partC";
import type { GrowthLesson } from "./types";

export { GROWTH_MODULES, moduleOf } from "./modules";
export type { GrowthLesson, GrowthModule, Ground, Point } from "./types";

/** Every lesson, ordered by the module order Sukhman gave. */
export const GROWTH_LESSONS: GrowthLesson[] = (() => {
  const all = [...LESSONS_A, ...LESSONS_B, ...LESSONS_C];
  const order = new Map(GROWTH_MODULES.map((m, i) => [m.id, i]));
  return all
    .map((l, i) => ({ l, i }))
    .sort((a, b) => (order.get(a.l.module) ?? 99) - (order.get(b.l.module) ?? 99) || a.i - b.i)
    .map((x) => x.l);
})();

export const lessonsOf = (moduleId: string) => GROWTH_LESSONS.filter((l) => l.module === moduleId);
export const growthLesson = (id: string) => GROWTH_LESSONS.find((l) => l.id === id);
