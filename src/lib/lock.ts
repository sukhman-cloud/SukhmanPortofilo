import { pbkdf2Async } from "@noble/hashes/pbkdf2.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes, randomBytes } from "@noble/hashes/utils.js";

// App lock. The password and answers are never stored — only a slow,
// salted fingerprint (PBKDF2-SHA256) of them, kept on this phone only.

const KEY = "sukhman-lock";
const FAILS = "sukhman-lock-fails";
const ITERS = 60_000;

import { DICTS } from "./strings";

/** Question ids; text comes from strings.ts in the chosen language. */
export const QUESTION_IDS = ["birthplace", "favplace", "school", "friend", "mumvillage", "food", "phone"];

/** Shows a saved question in the current language (older locks saved the Punjabi text itself). */
export function questionText(q: string, questions: Record<string, string>): string {
  if (questions[q]) return questions[q];
  const id = Object.keys(DICTS.pa.lock.questions).find((k) => DICTS.pa.lock.questions[k] === q);
  return id ? questions[id] : q;
}

interface Secret {
  salt: string;
  hash: string;
}
export interface LockConfig {
  v: 1;
  iters: number;
  password: Secret;
  questions: (Secret & { q: string })[];
}

export function normalizeAnswer(a: string) {
  return a.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
}

async function derive(secret: string, salt: string, iters: number) {
  const out = await pbkdf2Async(sha256, secret, hexToBytes(salt), { c: iters, dkLen: 32 });
  return bytesToHex(out);
}

async function makeSecret(secret: string): Promise<Secret> {
  const salt = bytesToHex(randomBytes(16));
  return { salt, hash: await derive(secret, salt, ITERS) };
}

export function getLock(): LockConfig | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LockConfig) : null;
  } catch {
    return null;
  }
}

/** Used when restoring a backup made on another device: same password works here. */
export function setLockConfig(c: LockConfig) {
  localStorage.setItem(KEY, JSON.stringify(c));
}

export async function createLock(password: string, qa: { q: string; a: string }[]) {
  const config: LockConfig = {
    v: 1,
    iters: ITERS,
    password: await makeSecret(password),
    questions: await Promise.all(qa.map(async ({ q, a }) => ({ q, ...(await makeSecret(normalizeAnswer(a))) }))),
  };
  localStorage.setItem(KEY, JSON.stringify(config));
}

export async function verifyPassword(c: LockConfig, password: string) {
  return (await derive(password, c.password.salt, c.iters)) === c.password.hash;
}

export async function checkPassword(password: string) {
  const c = getLock();
  return c ? verifyPassword(c, password) : false;
}

export async function checkAnswers(answers: string[]) {
  const c = getLock();
  if (!c) return false;
  const results = await Promise.all(c.questions.map(async (q, i) => (await derive(normalizeAnswer(answers[i] ?? ""), q.salt, c.iters)) === q.hash));
  return results.every(Boolean);
}

export async function changePassword(password: string) {
  const c = getLock();
  if (!c) return;
  c.password = await makeSecret(password);
  c.iters = ITERS;
  localStorage.setItem(KEY, JSON.stringify(c));
}

/** Milliseconds to wait before another try (after 5 wrong tries: 30s, 1m, 2m...). */
export function waitMs(): number {
  const f = JSON.parse(localStorage.getItem(FAILS) ?? '{"n":0,"until":0}');
  return Math.max(0, f.until - Date.now());
}
export function recordFail() {
  const f = JSON.parse(localStorage.getItem(FAILS) ?? '{"n":0,"until":0}');
  f.n += 1;
  f.until = f.n >= 5 ? Date.now() + 30_000 * 2 ** Math.min(f.n - 5, 6) : 0;
  localStorage.setItem(FAILS, JSON.stringify(f));
}
export function clearFails() {
  localStorage.removeItem(FAILS);
}

/** Ask the app to lock right now (used by the Settings button). */
export function lockNow() {
  window.dispatchEvent(new Event("sukhman-lock"));
}
