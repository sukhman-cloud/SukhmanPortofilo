"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { addDays, prettyDay, shortDay } from "@/lib/date";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { NEWS_CATS, byCategory, syncNews, timeOf, type Cluster, type NewsCat } from "@/lib/news";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { Filter, TabBar } from "@/components/trip/ui";

type Tab = "stories" | "questions";

export default function NewsPage() {
  const { t } = useT();
  const N = t.news;
  const today = useToday();
  const [tab, setTab] = useState<Tab>("stories");
  const [day, setDay] = useState<string | null>(null);
  const [cat, setCat] = useState<NewsCat>("top");
  const [limit, setLimit] = useState(10);
  const [status, setStatus] = useState<"idle" | "loading" | "offline">("idle");
  const synced = useLiveQuery(async () => ((await db.meta.get("newsFetchedAt"))?.value as number | undefined) ?? null);
  const shownDay = day ?? today;
  const stories = useLiveQuery(() => (shownDay ? db.news.where("day").equals(shownDay).toArray() : []), [shownDay]);
  const noteCount = useLiveQuery(() => db.newsNotes.count()) ?? 0;

  useEffect(() => {
    const saved = sessionStorage.getItem("sukhman-news");
    if (saved) {
      const s = JSON.parse(saved);
      if (s.tab) setTab(s.tab);
      if (s.cat) setCat(s.cat);
      if (s.day) setDay(s.day);
    }
    refresh(false);
  }, []);
  useEffect(() => {
    sessionStorage.setItem("sukhman-news", JSON.stringify({ tab, cat, day }));
  }, [tab, cat, day]);

  async function refresh(force: boolean) {
    setStatus("loading");
    const r = await syncNews(force);
    setStatus(r === "offline" ? "offline" : "idle");
  }

  if (!today || !shownDay) return null;
  const list = stories ? byCategory(stories, cat) : [];

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={N.eyebrow}
        title={N.title}
        subtitle={N.subtitle}
        action={
          <button onClick={() => refresh(true)} disabled={status === "loading"} className="btn btn-secondary h-9! shrink-0 px-3!" aria-label={N.refresh}>
            <Icon name="refresh" size={16} className={status === "loading" ? "animate-spin" : ""} />
          </button>
        }
      />

      <TabBar
        value={tab}
        onChange={setTab}
        tabs={[
          ["stories", N.tabs.stories],
          ["questions", noteCount ? `${N.tabs.questions} (${noteCount})` : N.tabs.questions],
        ]}
      />

      {tab === "stories" ? (
        <>
          <div className="card flex items-center gap-2 p-2!">
            <button onClick={() => { setDay(addDays(shownDay, -1)); setLimit(10); }} className="grid h-9 w-9 place-items-center rounded-lg text-muted" aria-label="Previous day">
              <Icon name="chevron-left" size={18} />
            </button>
            <label className="relative flex-1 text-center">
              <span className="block text-sm font-semibold">{prettyDay(shownDay, t.weekdays)}</span>
              <span className="block text-[11px] text-muted">{shownDay === today ? t.cycle.todayLabel : t.cycle.changeDate}</span>
              <input
                type="date"
                aria-label={t.cycle.changeDate}
                className="absolute inset-0 opacity-0"
                value={shownDay}
                max={today}
                onChange={(e) => e.target.value && e.target.value <= today && setDay(e.target.value)}
              />
            </label>
            <button
              onClick={() => setDay(addDays(shownDay, 1))}
              disabled={shownDay >= today}
              className="grid h-9 w-9 place-items-center rounded-lg text-muted disabled:opacity-30"
              aria-label="Next day"
            >
              <Icon name="chevron-right" size={18} />
            </button>
          </div>

          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4">
            {NEWS_CATS.map((c) => (
              <button
                key={c}
                onClick={() => { setCat(c); setLimit(10); }}
                aria-pressed={cat === c}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium ${cat === c ? "border-ink bg-ink text-white" : "border-line bg-surface text-muted"}`}
              >
                {N.cats[c]}
              </button>
            ))}
          </div>

          <p className="px-1 text-xs text-muted">
            {status === "loading" ? N.loading : status === "offline" ? N.offline : synced ? N.updated(timeOf(synced)) : ""}
          </p>

          {stories && list.length === 0 && status !== "loading" && (
            <div className="card flex flex-col items-center gap-2 py-8 text-center">
              <span className="icon-tile"><Icon name="news" size={20} /></span>
              <p className="font-medium">{N.none}</p>
              <p className="max-w-64 text-sm text-muted">{N.noneHint}</p>
            </div>
          )}

          {list.length > 0 && (
            <div className="card divide-y divide-line p-0!">
              {list.slice(0, limit).map((c, i) => (
                <StoryRow key={c.lead.id} cluster={c} rank={cat === "top" ? i + 1 : null} />
              ))}
            </div>
          )}
          {list.length > limit && (
            <button className="btn btn-secondary w-full" onClick={() => setLimit(limit + 10)}>
              {N.more(list.length - limit)}
            </button>
          )}

          <p className="px-1 text-[11px] leading-relaxed text-faint">{N.sourceNote}</p>
        </>
      ) : (
        <Questions />
      )}
    </div>
  );
}

function StoryRow({ cluster, rank }: { cluster: Cluster; rank: number | null }) {
  const { t } = useT();
  const { lead, items } = cluster;
  const papers = new Set(items.map((i) => i.source)).size;
  return (
    <Link href={`/news/story?id=${lead.id}`} className="flex gap-3 px-4 py-3.5">
      {rank !== null && <span className="w-5 shrink-0 pt-0.5 font-serif text-lg leading-none text-faint">{rank}</span>}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-muted uppercase">
          {lead.source} · {timeOf(lead.published)}
          {papers > 1 && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] text-accent normal-case">{t.news.sources(papers)}</span>}
        </span>
        <span className="mt-1 block text-[15px] font-semibold leading-snug">{lead.title}</span>
        {lead.summary && <span className="mt-1 line-clamp-2 text-sm text-muted">{lead.summary}</span>}
      </span>
    </Link>
  );
}

function Questions() {
  const { t } = useT();
  const N = t.news;
  const [show, setShow] = useState<"open" | "answered" | "all">("open");
  const notes = useLiveQuery(() => db.newsNotes.orderBy("createdAt").reverse().toArray()) ?? [];
  const answered = notes.filter((n) => n.answer.trim()).length;
  const list = notes.filter((n) => (show === "all" ? true : show === "answered" ? n.answer.trim() : !n.answer.trim()));
  return (
    <div className="space-y-4">
      <Filter
        value={show}
        onChange={setShow}
        options={[
          ["open", `${N.open} ${notes.length - answered}`],
          ["answered", `${N.answered} ${answered}`],
          ["all", `${N.all} ${notes.length}`],
        ]}
      />
      {list.length === 0 && <p className="card text-center text-sm text-muted">{N.noQuestions}</p>}
      <div className="space-y-2.5">
        {list.map((n) => (
          <Link key={n.id} href={`/news/story?id=${n.newsId}`} className="card block space-y-1.5 p-3.5!">
            <p className="eyebrow truncate">{shortDay(n.storyDay)} · {n.storyTitle}</p>
            <p className="flex gap-2 text-sm font-medium"><Icon name="question" size={16} className="mt-0.5 shrink-0 text-accent" />{n.question}</p>
            {n.answer.trim() ? (
              <p className="line-clamp-3 pl-6 text-sm text-muted">{n.answer}</p>
            ) : (
              <span className="ml-6 inline-block rounded-full bg-bg px-2.5 py-0.5 text-[11px] text-muted">{N.open}</span>
            )}
          </Link>
        ))}
      </div>
      <p className="px-1 text-[11px] text-faint">{N.noAi}</p>
    </div>
  );
}
