// Demo mode.
//
// What this is for: showing the app, or trying a feature out, without touching her own
// data. Nothing here is an account or a login — this app has neither, and it has no server
// to keep one on.
//
// How the separation works, and why it is done this way:
//
// Demo data does NOT live in her database behind a flag or a tag. It lives in a *different
// IndexedDB database* — a separate store in the browser with its own name. Her real data is
// not filtered out in demo mode; it is simply not open. Nothing in demo mode can read it,
// write to it, or delete it, because the code is not connected to it at all.
//
// That is why `DB_NAME` is read once, at module load, and why switching mode reloads the
// page: the Dexie instance in db.ts is created at import time, and the only honest way to
// point it somewhere else is to start again. The upside is that all 36 files that import
// `db` need no change whatsoever, and none of them can get it wrong.
//
// Resetting the demo deletes that whole database. It cannot delete hers — it does not know
// the name of hers at that point in the code path, and `resetDemo` refuses to run unless
// demo mode is on.

import Dexie from "dexie";

const FLAG = "sukhman-demo";

export const REAL_DB = "sukhman-life";
export const DEMO_DB = "sukhman-life-demo";

/** Read the flag safely — this also runs during the server build, where there is no window. */
export function isDemo(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(FLAG) === "1";
  } catch {
    return false; // private-mode browsers can throw here; the safe answer is "her own data"
  }
}

/** Decided once, when db.ts is first imported. Changing mode reloads the page. */
export const DB_NAME = isDemo() ? DEMO_DB : REAL_DB;

export function enterDemo() {
  localStorage.setItem(FLAG, "1");
  location.reload();
}

export function exitDemo() {
  localStorage.removeItem(FLAG);
  location.reload();
}

/**
 * Wipe the demo database and start it fresh.
 * Guarded twice: it refuses outside demo mode, and it can only ever name the demo database.
 */
export async function resetDemo() {
  if (!isDemo()) throw new Error("resetDemo called outside demo mode");
  await Dexie.delete(DEMO_DB);
  location.reload();
}
