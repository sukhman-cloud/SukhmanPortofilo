// One place the English pages read from.
import { ASSESS, CRITERIA } from "./assess";
import { EN_MODULES, moduleOf } from "./modules";
import { RESOURCES } from "./resources";
import { BLOCKS, ROUTINE, jobFor } from "./routine";
import { PACKS, SCRIPTS, packOf, scriptById, scriptsOf } from "./situations";
import { SOUND } from "./sound";
import { LESSONS } from "./stages";
import type { Lesson } from "./types";

export { ASSESS, BLOCKS, CRITERIA, EN_MODULES, PACKS, RESOURCES, SCRIPTS, jobFor, moduleOf, packOf, scriptById, scriptsOf };
export type * from "./types";

/** Every lesson, in module order. */
export const EN_LESSONS: Lesson[] = (() => {
  const all = [...LESSONS, ...SOUND, ...ROUTINE, ...ASSESS];
  const order = new Map(EN_MODULES.map((m, i) => [m.id, i]));
  return all
    .map((l, i) => ({ l, i }))
    .sort((a, b) => (order.get(a.l.module) ?? 99) - (order.get(b.l.module) ?? 99) || a.i - b.i)
    .map((x) => x.l);
})();

export const lessonsOf = (moduleId: string) => EN_LESSONS.filter((l) => l.module === moduleId);
export const englishLesson = (id: string) => EN_LESSONS.find((l) => l.id === id);
