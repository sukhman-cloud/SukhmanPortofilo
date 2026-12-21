"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { AVOID, IDEAS, LESSONS, MODULES, PLATFORMS } from "@/lib/biz/content";
import type { IdeaKind } from "@/lib/biz/types";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import Icon from "@/components/Icon";
import { Progress, TabBar } from "@/components/trip/ui";
import Planner from "@/components/biz/Planner";
import { useBizList } from "@/components/biz/ui";

type Tab = "school" | "ideas" | "platforms" | "planner";
const TABS: Tab[] = ["school", "ideas", "platforms", "planner"];

export default function BusinessPage() {
  const { t } = useT();
  const B = t.biz;
  const [tab, setTabState] = useState<Tab>("school");
  useEffect(() => {
    const s = sessionStorage.getItem("sukhman-biz-tab") as Tab | null;
    if (s && TABS.includes(s)) setTabState(s);
  }, []);
  const setTab = (x: Tab) => {
    setTabState(x);
    sessionStorage.setItem("sukhman-biz-tab", x);
  };
  return (
    <div className="space-y-5">
      <PageHeader eyebrow={B.eyebrow} title={B.title} subtitle={B.subtitle} />
      <TabBar value={tab} onChange={setTab} tabs={TABS.map((x) => [x, B.tabs[x]] as [Tab, string])} />
      {tab === "school" && <School />}
      {tab === "ideas" && <Ideas />}
      {tab === "platforms" && <Platforms />}
      {tab === "planner" && <Planner />}
    </div>
  );
}

function School() {
  const { t } = useT();
  const B = t.biz;
  const done = useBizList("bizLessons");
  const next = LESSONS.find((l) => !done.includes(l.id));
  return (
    <div className="space-y-5">
      <section className="card space-y-3">
        <p className="text-sm font-medium">{B.lessonsDone(done.filter((d) => LESSONS.some((l) => l.id === d)).length, LESSONS.length)}</p>
        <Progress value={done.length} total={Math.max(1, LESSONS.length)} label="" />
        {next && (
          <Link href={`/business/lesson?id=${next.id}`} className="btn w-full">
            <Icon name="book-open" size={16} /> {B.continue}: {next.title}
          </Link>
        )}
      </section>
      {MODULES.map((m, mi) => {
        const ls = LESSONS.filter((l) => l.module === m.id);
        return (
          <section key={m.id}>
            <SectionTitle meta={`${ls.filter((l) => done.includes(l.id)).length}/${ls.length}`}>
              {mi + 1}. {m.title}
            </SectionTitle>
            <p className="-mt-1 mb-2 px-1 text-xs text-muted">{m.sub}</p>
            <div className="card divide-y divide-line p-0!">
              {ls.map((l) => (
                <Link key={l.id} href={`/business/lesson?id=${l.id}`} className="flex items-center gap-3 px-4 py-3">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] ${done.includes(l.id) ? "bg-fertile text-white" : "border border-line text-muted"}`}>
                    {done.includes(l.id) ? <Icon name="check" size={13} strokeWidth={2.6} /> : LESSONS.indexOf(l) + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{l.title}</span>
                    <span className="block text-xs text-muted">{B.min(l.minutes)}</span>
                  </span>
                  <Icon name="chevron-right" size={16} className="text-faint" />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

const KINDS: IdeaKind[] = ["content", "digital-product", "service", "product", "skill", "local"];

function Ideas() {
  const { t } = useT();
  const B = t.biz;
  const saved = useBizList("bizSaved");
  const [f, setF] = useState<"all" | "rare" | "saved" | IdeaKind>("all");
  const list = IDEAS.filter((i) => f === "all" || (f === "rare" ? i.rare : f === "saved" ? saved.includes(i.id) : i.kind === f));
  const chips: [typeof f, string][] = [["all", B.all], ["rare", B.rare], ["saved", B.saved], ...KINDS.map((k) => [k, B.kinds[k]] as [IdeaKind, string])];
  const trendTone = { rising: "bg-fertile-soft text-fertile", steady: "bg-accent-soft text-accent", crowded: "bg-period-soft text-period" };
  return (
    <div className="space-y-4">
      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4">
        {chips.map(([k, label]) => (
          <button key={k} onClick={() => setF(k)} className={`shrink-0 rounded-full border px-3 py-1.5 text-xs ${f === k ? "border-ink bg-ink text-white" : "border-line bg-surface text-muted"}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="space-y-2.5">
        {list.map((i) => (
          <Link key={i.id} href={`/business/idea?id=${i.id}`} className="card block space-y-1.5 p-3.5!">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold">{i.name}</p>
              {saved.includes(i.id) && <Icon name="star" size={14} className="mt-0.5 shrink-0 text-accent" />}
            </div>
            <p className="line-clamp-2 text-xs text-muted">{i.what}</p>
            <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px]">
              {i.rare && <span className="rounded-full bg-ink px-2 py-0.5 text-white">{B.rareTag}</span>}
              <span className={`rounded-full px-2 py-0.5 ${trendTone[i.trend]}`}>{B.trend[i.trend]}</span>
              <span className="rounded-full bg-bg px-2 py-0.5 text-muted">{i.startCost}</span>
              <span className="rounded-full bg-bg px-2 py-0.5 text-muted">{B.risk[i.risk]}</span>
            </div>
          </Link>
        ))}
        {f === "saved" && !list.length && <p className="card text-center text-sm text-muted">{B.noShortlist}</p>}
      </div>
      {(f === "all" || f === "rare") && AVOID.length > 0 && (
        <section>
          <SectionTitle>{B.avoid}</SectionTitle>
          <div className="space-y-2.5">
            {AVOID.map((a) => (
              <details key={a.name} className="card border-period/30 p-3.5!">
                <summary className="cursor-pointer text-sm font-semibold text-period">{a.name}</summary>
                <p className="mt-2 text-sm leading-relaxed">{a.why}</p>
                <p className="mt-2 text-xs font-medium">{B.signs}</p>
                <ul className="mt-1 space-y-1 text-xs text-muted">
                  {a.signs.map((s) => <li key={s}>• {s}</li>)}
                </ul>
                <p className="mt-2 text-[10px] text-faint">{B.sources}: {a.sources.map((s) => s.label).join(" · ")}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Platforms() {
  return (
    <div className="card divide-y divide-line p-0!">
      {PLATFORMS.map((p) => (
        <Link key={p.id} href={`/business/platform?id=${p.id}`} className="flex items-center gap-3 px-4 py-3">
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium">{p.name}</span>
            <span className="block text-xs text-muted">{p.oneLine}</span>
          </span>
          <Icon name="chevron-right" size={16} className="text-faint" />
        </Link>
      ))}
    </div>
  );
}
