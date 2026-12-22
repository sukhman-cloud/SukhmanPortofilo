"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { fromKey, greetingKey, prettyDay } from "@/lib/date";
import { tipForDay } from "@/lib/tips";
import { syncNews, topStories } from "@/lib/news";
import { cycleStats, cycleStatus } from "@/lib/cycle";
import { computeInsights } from "@/lib/insights";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import BounceBack from "@/components/BounceBack";
import HabitRow from "@/components/HabitRow";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";

export default function Today() {
  const { t, lang } = useT();
  const today = useToday();
  const habits = useLiveQuery(() => db.habits.orderBy("order").filter((h) => !h.archived).toArray());
  const journal = useLiveQuery(() => (today ? db.journal.get(today) : undefined), [today]);
  const periodDays = useLiveQuery(() => db.periodDays.toArray());
  const activePimples = useLiveQuery(() => db.pimples.filter((p) => !p.end).count());
  const doneToday = useLiveQuery(() => (today ? db.habitLogs.where("day").equals(today).count() : 0), [today]);

  if (!today) return null;
  const tip = tipForDay(fromKey(today), lang);
  const total = habits?.length ?? 0;
  const done = Math.min(doneToday ?? 0, total);
  const gratitude = journal?.gratitude.filter((g) => g.trim()).length ?? 0;
  const mood = journal?.mood ? t.journal.moods[journal.mood - 1] : "—";
  const cstats = cycleStats(periodDays ?? [], today);
  const status = cycleStatus(cstats, today);
  const toCheck = computeInsights(periodDays ?? [], cstats, status, today, t.insights).filter((x) => x.kind === "doctor").length;
  const soon = status.kind === "period" || status.kind === "late" || (status.kind === "next" && status.days <= 3);
  const cycleLine =
    status.kind === "period" ? t.cycle.periodDay(status.day)
    : status.kind === "next" ? t.cycle.nextIn(status.days)
    : status.kind === "late" ? t.cycle.late(status.days)
    : t.cycle.track;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={prettyDay(today, t.weekdays)} title={`${t.greet[greetingKey()]}, Sukhman`} />

      <section className="card grid grid-cols-3 divide-x divide-line p-0!">
        <Stat label={t.today.habits} value={total ? `${done}/${total}` : "—"} bar={total ? done / total : 0} />
        <Stat label={t.today.mood} value={mood} />
        <Stat label={t.today.gratitude} value={`${gratitude}/3`} bar={gratitude / 3} />
      </section>

      <BounceBack today={today} />

      <Link href="/cycle" className={`card flex items-center gap-3 p-3.5! ${soon ? "border-period/40 bg-period-soft/40" : ""}`}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-period-soft text-period"><Icon name="cycle" size={18} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium">{cycleLine}</span>
          <span className="block text-xs text-muted">
            {t.cycle.title}
            {activePimples ? ` · ${t.pimples.title}: ${activePimples}` : ""}
            {toCheck ? <span className="text-period"> · {t.insights.toCheck(toCheck)}</span> : null}
          </span>
        </span>
        <Icon name="chevron-right" size={18} className="text-faint" />
      </Link>

      <section>
        <SectionTitle meta={<Link href="/habits" className="text-accent">{t.today.seeAll}</Link>}>{t.today.todaysHabits}</SectionTitle>
        {habits && habits.length === 0 && (
          <Link href="/habits" className="card flex items-center gap-3 text-sm text-muted">
            <span className="icon-tile"><Icon name="plus" size={18} /></span>
            {t.today.firstHabit}
          </Link>
        )}
        <div className="space-y-2">
          {habits?.map((h) => (
            <HabitRow key={h.id} habit={h} today={today} />
          ))}
        </div>
      </section>

      <TodayNews today={today} />

      <section className="card border-l-2 border-l-accent">
        <p className="eyebrow">{t.today.tip} · {t.tipTopics[tip.topic]}</p>
        <p className="mt-2 leading-relaxed">{tip.text}</p>
      </section>

      <section className="grid grid-cols-2 gap-2">
        <QuickLink href="/journal" icon="journal" title={t.nav.journal} sub={journal?.mood ? t.today.written : t.today.write} />
        <QuickLink href="/travel" icon="camera" title={t.nav.travel} sub={t.today.addPhotos} />
        <QuickLink href="/workout" icon="dumbbell" title={t.workout.title} sub={t.workout.eyebrow} />
        <QuickLink href="/news" icon="news" title={t.news.title} sub={t.news.eyebrow} />
      </section>
    </div>
  );
}

function Stat({ label, value, bar }: { label: string; value: string; bar?: number }) {
  return (
    <div className="min-w-0 px-3.5 py-3.5">
      <p className="eyebrow text-[10px]">{label}</p>
      <p className="mt-1 truncate text-lg font-semibold">{value}</p>
      {bar !== undefined && (
        <div className="mt-2 h-1 rounded-full bg-line">
          <div className="h-1 rounded-full bg-accent transition-all" style={{ width: `${Math.round(bar * 100)}%` }} />
        </div>
      )}
    </div>
  );
}

function QuickLink({ href, icon, title, sub }: { href: string; icon: string; title: string; sub: string }) {
  return (
    <Link href={href} className="card flex items-center gap-3 p-3.5!">
      <span className="icon-tile"><Icon name={icon} size={18} /></span>
      <span>
        <span className="block text-sm font-medium">{title}</span>
        <span className="block text-xs text-muted">{sub}</span>
      </span>
    </Link>
  );
}

function TodayNews({ today }: { today: string }) {
  const { t } = useT();
  const stories = useLiveQuery(() => db.news.where("day").equals(today).toArray(), [today]);
  useEffect(() => {
    syncNews(false);
  }, []);
  const top = stories ? topStories(stories, 3) : [];
  if (!top.length) return null;
  return (
    <section>
      <SectionTitle meta={<Link href="/news" className="text-accent">{t.news.seeAll}</Link>}>{t.news.todayCard}</SectionTitle>
      <div className="card divide-y divide-line p-0!">
        {top.map((c) => (
          <Link key={c.lead.id} href={`/news/story?id=${c.lead.id}`} className="block px-4 py-3">
            <span className="block text-[11px] font-medium tracking-wide text-muted uppercase">{c.lead.source}</span>
            <span className="mt-0.5 block text-sm font-medium leading-snug">{c.lead.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
