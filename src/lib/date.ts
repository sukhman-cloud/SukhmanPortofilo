// All dates use the phone's local time zone.

export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function fromKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, n: number): string {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export function prettyDay(key: string, weekdays: string[]): string {
  const d = fromKey(key);
  return `${weekdays[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function shortDay(key: string): string {
  const d = fromKey(key);
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
}

export function monthName(month: number): string {
  return MONTHS[month];
}

export type GreetKey = "late" | "morning" | "afternoon" | "evening" | "night";

export function greetingKey(d: Date = new Date()): GreetKey {
  const h = d.getHours();
  if (h < 5) return "late";
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  if (h < 21) return "evening";
  return "night";
}

/** Count consecutive days ending today (or yesterday if today isn't ticked yet). */
export function streak(days: Set<string>, today: string = dayKey()): number {
  let cursor = days.has(today) ? today : addDays(today, -1);
  let count = 0;
  while (days.has(cursor)) {
    count++;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export interface Chain {
  /** Days actually done in the current run. Never shown as 0 while the run is alive. */
  count: number;
  /** Single days missed inside the run — the chain survived them. */
  grace: number;
  /** Two or more missed days in a row: the run has ended, but nothing is lost. */
  paused: boolean;
  /** Missed days in a row, counting back from yesterday. */
  missed: number;
  /** Every day ever ticked. This is the number we show instead of a zero. */
  lifetime: number;
  /** The grace day keys, so the week strip can draw them hollow instead of empty. */
  graceDays: string[];
}

/**
 * A forgiving chain. One missed day does NOT end it.
 *
 * Why: Gardner, Lally & Wardle (BJGP 2012) found that "missing the occasional opportunity to
 * perform the behaviour did not seriously impair the habit formation process" — it is sustained
 * inconsistency that stops a habit forming. And Silverman & Barasch (J Consumer Research 2023)
 * found a visibly broken streak lowers what people do next, worse when they blame themselves,
 * and less when the streak can be repaired. So: two missed days in a row pause the run, a single
 * miss is carried, and we never print a zero.
 */
export function habitChain(days: Set<string>, today: string = dayKey()): Chain {
  const lifetime = days.size;
  let missed = 0;
  // Only meaningful once she has ticked at least once; a brand-new habit has missed nothing.
  if (lifetime > 0) for (let d = addDays(today, -1); !days.has(d) && missed < 400; d = addDays(d, -1)) missed++;

  let cursor = days.has(today) ? today : addDays(today, -1);
  let count = 0;
  let grace = 0;
  const graceDays: string[] = [];
  for (let guard = 0; guard < 4000; guard++) {
    if (days.has(cursor)) {
      count++;
    } else if (days.has(addDays(cursor, -1))) {
      grace++; // a single miss between two done days: carry it
      graceDays.push(cursor);
    } else {
      break;
    }
    cursor = addDays(cursor, -1);
  }
  return { count, grace, paused: count === 0, missed, lifetime, graceDays };
}
