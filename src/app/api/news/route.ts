// Daily news from public RSS feeds of newspapers.
// The phone only talks to this app; this server route reads the public feeds.
// Nothing about the user is sent anywhere. No AI is used.

export const dynamic = "force-dynamic";

type Cat = "top" | "india" | "punjab" | "world" | "business" | "tech" | "health" | "sports" | "entertainment";

const FEEDS: { cat: Cat; source: string; url: string; only?: RegExp }[] = [
  { cat: "top", source: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms" },
  { cat: "top", source: "NDTV", url: "https://feeds.feedburner.com/ndtvnews-top-stories" },
  { cat: "india", source: "The Hindu", url: "https://www.thehindu.com/news/national/feeder/default.rss" },
  { cat: "india", source: "Hindustan Times", url: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml" },
  { cat: "india", source: "BBC", url: "https://feeds.bbci.co.uk/news/world/asia/india/rss.xml" },
  { cat: "punjab", source: "Hindustan Times", url: "https://www.hindustantimes.com/feeds/rss/cities/chandigarh-news/rssfeed.xml" },
  {
    cat: "punjab",
    source: "The Hindu",
    url: "https://www.thehindu.com/news/national/other-states/feeder/default.rss",
    only: /punjab|chandigarh|amritsar|ludhiana|jalandhar|patiala|mohali|bathinda/i,
  },
  { cat: "world", source: "BBC", url: "https://feeds.bbci.co.uk/news/world/rss.xml" },
  { cat: "world", source: "The Hindu", url: "https://www.thehindu.com/news/international/feeder/default.rss" },
  { cat: "business", source: "The Hindu", url: "https://www.thehindu.com/business/feeder/default.rss" },
  { cat: "business", source: "BBC", url: "https://feeds.bbci.co.uk/news/business/rss.xml" },
  { cat: "tech", source: "The Hindu", url: "https://www.thehindu.com/sci-tech/technology/feeder/default.rss" },
  { cat: "tech", source: "BBC", url: "https://feeds.bbci.co.uk/news/technology/rss.xml" },
  { cat: "health", source: "The Hindu", url: "https://www.thehindu.com/sci-tech/health/feeder/default.rss" },
  { cat: "health", source: "BBC", url: "https://feeds.bbci.co.uk/news/health/rss.xml" },
  { cat: "sports", source: "The Hindu", url: "https://www.thehindu.com/sport/feeder/default.rss" },
  { cat: "entertainment", source: "The Hindu", url: "https://www.thehindu.com/entertainment/feeder/default.rss" },
];

const PER_FEED = 25;

export interface FeedStory {
  id: string;
  cat: Cat;
  source: string;
  title: string;
  summary: string;
  link: string;
  published: number;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function clean(s: string): string {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

function tag(item: string, name: string): string {
  const m = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return m ? clean(m[1]) : "";
}

function hash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

async function readFeed(f: (typeof FEEDS)[number]): Promise<FeedStory[]> {
  try {
    const res = await fetch(f.url, {
      headers: { "User-Agent": "Mozilla/5.0 (personal news reader)" },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
    const out: FeedStory[] = [];
    for (const item of items) {
      const title = tag(item, "title");
      const link = tag(item, "link").replace(/[?#]at_medium=RSS.*$/, "").replace(/#publisher=.*$/, "");
      if (!title || !/^https:\/\//.test(link)) continue;
      const summary = tag(item, "description");
      if (f.only && !f.only.test(`${title} ${summary} ${tag(item, "category")}`)) continue;
      const published = Date.parse(tag(item, "pubDate")) || Date.now();
      out.push({ id: hash(link), cat: f.cat, source: f.source, title, summary: summary === title ? "" : summary, link, published });
      if (out.length >= PER_FEED) break;
    }
    return out;
  } catch {
    return [];
  }
}

export async function GET() {
  const lists = await Promise.all(FEEDS.map(readFeed));
  const seen = new Set<string>();
  const stories = lists.flat().filter((s) => !seen.has(s.id) && seen.add(s.id));
  return Response.json(
    { fetchedAt: Date.now(), stories },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
