import { db, type NewsStory } from "./db";
import { addDays, dayKey } from "./date";

// News comes from public newspaper feeds through this app's own server.
// Stories are saved on the phone by date, so older days stay readable.
// "Related" and "Earlier on this story" are found by matching words in the
// headlines — simple rules, no AI.

export const NEWS_CATS = ["top", "india", "punjab", "world", "business", "tech", "health", "sports", "entertainment"] as const;
export type NewsCat = (typeof NEWS_CATS)[number];

const FRESH_MS = 30 * 60 * 1000;
const KEEP_DAYS = 180;

export type SyncResult = "fresh" | "updated" | "offline";

export async function syncNews(force = false): Promise<SyncResult> {
  const last = ((await db.meta.get("newsFetchedAt"))?.value as number | undefined) ?? 0;
  if (!force && Date.now() - last < FRESH_MS) return "fresh";
  let data: { stories: Omit<NewsStory, "day">[] };
  try {
    const res = await fetch("/api/news", { cache: "no-store" });
    if (!res.ok) throw new Error();
    data = await res.json();
  } catch {
    return "offline";
  }
  const incoming = data.stories.map((s) => ({ ...s, day: dayKey(new Date(s.published)) }));
  const existing = await db.news.bulkGet(incoming.map((s) => s.id));
  const fresh = incoming.filter((_, i) => !existing[i]); // keep the date a story was first saved with
  const cutoff = addDays(dayKey(), -KEEP_DAYS);
  const keep = new Set((await db.newsNotes.toArray()).map((n) => n.newsId));
  await db.transaction("rw", db.news, db.meta, async () => {
    if (fresh.length) await db.news.bulkPut(fresh);
    const old = await db.news.where("day").below(cutoff).primaryKeys();
    await db.news.bulkDelete(old.filter((id) => !keep.has(id)));
    await db.meta.put({ key: "newsFetchedAt", value: Date.now() });
  });
  return "updated";
}

export async function lastSynced(): Promise<number | null> {
  return ((await db.meta.get("newsFetchedAt"))?.value as number | undefined) ?? null;
}

const STOP = new Set(
  (
    "about after again against amid also among another around because been before being below between both came cannot come could " +
    "does doing down during each even every first from further gets give given goes going have having here into just know last like " +
    "live made make many more most much must near next only other over said says should since some still such take takes than that " +
    "their them then there these they this those three through under until updates very video want watch week were what when where " +
    "which while will with would year years your news today india indian india's state government people time back calls call " +
    "january february march april june july august september october november december monday tuesday wednesday thursday friday " +
    "saturday sunday latest report reports check full details know"
  ).split(" "),
);

export function tokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/['’]s\b/g, "")
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4 && !STOP.has(w) && !/^\d+$/.test(w)),
  );
}

/** How alike two headlines are (0..1). */
export function likeness(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  if (shared < 2) return 0;
  return shared / Math.min(a.size, b.size);
}

const SAME_STORY = 0.5;
const RELATED = 0.34;

export interface Cluster {
  lead: NewsStory;
  items: NewsStory[];
}

/** Groups stories of one day that are about the same event (different newspapers). */
export function clusters(stories: NewsStory[]): Cluster[] {
  const toks = stories.map((s) => tokens(s.title));
  const parent = stories.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (let i = 0; i < stories.length; i++)
    for (let j = i + 1; j < stories.length; j++)
      if (likeness(toks[i], toks[j]) >= SAME_STORY) parent[find(i)] = find(j);
  const groups = new Map<number, NewsStory[]>();
  stories.forEach((s, i) => {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r)!.push(s);
  });
  return [...groups.values()].map((items) => {
    items.sort((a, b) => b.summary.length - a.summary.length || b.published - a.published);
    return { lead: items[0], items };
  });
}

/** Top stories: covered by the most newspapers first, then the newest. */
export function topStories(stories: NewsStory[], limit = 20): Cluster[] {
  const score = (c: Cluster) => new Set(c.items.map((i) => i.source)).size * 2 + (c.items.some((i) => i.cat === "top") ? 1 : 0);
  return clusters(stories)
    .sort((a, b) => score(b) - score(a) || Math.max(...b.items.map((i) => i.published)) - Math.max(...a.items.map((i) => i.published)))
    .slice(0, limit);
}

export function byCategory(stories: NewsStory[], cat: NewsCat): Cluster[] {
  if (cat === "top") return topStories(stories);
  return clusters(stories.filter((s) => s.cat === cat)).sort((a, b) => b.lead.published - a.lead.published);
}

/** Same-event coverage, related stories the same day, and the story's history on earlier days. */
export function storyContext(story: NewsStory, all: NewsStory[]) {
  const t = tokens(story.title);
  const scored = all
    .filter((s) => s.id !== story.id)
    .map((s) => ({ s, k: likeness(t, tokens(s.title)) }))
    .filter((x) => x.k >= RELATED);
  const sameDay = scored.filter((x) => x.s.day === story.day);
  return {
    coverage: [story, ...sameDay.filter((x) => x.k >= SAME_STORY).map((x) => x.s)],
    related: sameDay.filter((x) => x.k < SAME_STORY).sort((a, b) => b.k - a.k).slice(0, 6).map((x) => x.s),
    earlier: scored
      .filter((x) => x.s.day < story.day)
      .sort((a, b) => b.s.published - a.s.published)
      .slice(0, 10)
      .map((x) => x.s),
  };
}

export function timeOf(ms: number): string {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
