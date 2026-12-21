import type { Trip } from "./db";
import { addDays } from "./date";
import { diffDays } from "./cycle";
import { getKeepOriginal, makeThumb, resizeImage } from "./photos";

export type TripStage = "upcoming" | "now" | "past";

/** Where a trip is in time. Trips made before the planner, or marked "already went", are memories. */
export function tripStage(trip: Trip, today: string): TripStage {
  const start = trip.startDate;
  const end = trip.endDate || trip.startDate;
  if (end && end < today) return "past";
  if (start && start <= today) return "now";
  if (trip.kind === "plan") return "upcoming";
  return start ? "upcoming" : "past";
}

export function daysUntil(trip: Trip, today: string): number | null {
  return trip.startDate ? diffDays(today, trip.startDate) : null;
}

export function money(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

/** Every date of the trip (max 30) — used to plan outfits per day. */
export function tripDays(trip: Trip): string[] {
  if (!trip.startDate) return [];
  const end = trip.endDate && trip.endDate >= trip.startDate ? trip.endDate : trip.startDate;
  const out: string[] = [];
  for (let d = trip.startDate; d <= end && out.length < 30; d = addDays(d, 1)) out.push(d);
  return out;
}

/** Her own picture: kept as it is (only made smaller if "original" is off) plus a small preview. */
export async function prepareImage(file: File): Promise<{ image: Blob; thumb: Blob }> {
  const image = getKeepOriginal() ? file : await resizeImage(file).catch(() => file);
  const thumb = await makeThumb(file).catch(() => file);
  return { image, thumb };
}
