// One place the Career pages read content from.
import { CAREER_MODULES } from "./modules";
import { FAMILIES, SECTORS, SECTOR_MAP } from "./sectors";

export { CAREER_MODULES, careerModule } from "./modules";
export { SECTORS, SECTOR_MAP, sectorOf, FAMILIES } from "./sectors";
export type { Role, Sector, CareerModule, Claim, Level, Where, Money, CompareRow, RoadStep, Source } from "./types";
export { LEVEL_ORDER } from "./types";

/** Roles arrive module by module as each one is written. */
export const CAREER_ROLES: import("./types").Role[] = [];

export const rolesOf = (moduleId: string) => CAREER_ROLES.filter((r) => r.module === moduleId);
export const careerRole = (id: string) => CAREER_ROLES.find((r) => r.id === id);

/** How many readable things a module currently holds (sectors for module 1, roles elsewhere). */
export function moduleCount(moduleId: string): number {
  if (moduleId === "map") return SECTORS.length;
  return rolesOf(moduleId).length;
}

export const TOTAL_PIECES = SECTORS.length + CAREER_ROLES.length;

export const familyOf = (sectorId: string) => FAMILIES.find((f) => f.ids.includes(sectorId));
export const sectorsOfFamily = (familyId: string) =>
  (FAMILIES.find((f) => f.id === familyId)?.ids ?? []).map((id) => SECTOR_MAP.get(id)!).filter(Boolean);

export { CAREER_MODULES as MODULES };
