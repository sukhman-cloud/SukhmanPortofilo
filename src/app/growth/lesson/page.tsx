"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { GROWTH_LESSONS, moduleOf } from "@/lib/growth/content";
import type { Ground } from "@/lib/growth/types";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { BackLink, Bullets, SourceList, toggleBizList, useBizList } from "@/components/biz/ui";

export default function Wrapper() {
  return (
    <Suspense>
      <LessonPage />
    </Suspense>
  );
}

/** Same shuffle every time for a given question, so the right answer is not always in one place. */
function shuffle(options: string[], answer: number, q: string) {
  let h = 0;
  for (let i = 0; i < q.length; i++) h = (h * 31 + q.charCodeAt(i)) >>> 0;
  const idx = options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return { options: idx.map((i) => options[i]), answer: idx.indexOf(answer) };
}

function Quiz({ q, options: rawOptions, answer: rawAnswer, why }: { q: string; options: string[]; answer: number; why: string }) {
  const { t } = useT();
  const [pick, setPick] = useState<number | null>(null);
  const { options, answer } = useMemo(() => shuffle(rawOptions, rawAnswer, q), [rawOptions, rawAnswer, q]);
  return (
    <div className="space-y-2">
      <p className="text-sm leading-relaxed font-medium">{q}</p>
      <div className="space-y-1.5">
        {options.map((o, i) => {
          const tone = pick === null ? "border-line" : i === answer ? "border-fertile bg-fertile-soft" : i === pick ? "border-period bg-period-soft" : "border-line opacity-60";
          return (
            <button key={i} disabled={pick !== null} onClick={() => setPick(i)} className={`block w-full rounded-xl border px-3 py-2 text-left text-sm ${tone}`}>
              {o}
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <p className={`text-sm leading-relaxed ${pick === answer ? "text-fertile" : "text-period"}`}>
          <b>{pick === answer ? t.growth.correct : t.growth.wrong}</b> <span className="text-ink">{why}</span>
        </p>
      )}
    </div>
  );
}

const TONE: Record<Ground, string> = {
  evidence: "bg-fertile-soft text-fertile",
  convention: "bg-accent-soft text-accent",
  practice: "bg-bg text-muted",
};

function LessonPage() {
  const { t } = useT();
  const G = t.growth;
  const id = useSearchParams().get("id") ?? "";
  const done = useBizList("growthLessons");
  const i = GROWTH_LESSONS.findIndex((l) => l.id === id);
  const l = GROWTH_LESSONS[i];
  if (!l) return <div className="card text-center">Not found.</div>;
  const mod = moduleOf(l.module);
  const next = GROWTH_LESSONS[i + 1];
  const isDone = done.includes(l.id);

  return (
    <article className="space-y-6">
      <BackLink />
      <header className="space-y-2">
        <p className="eyebrow">{mod?.title} · {G.min(l.minutes)}</p>
        <h1 className="page-title">{l.title}</h1>
        <p className="rounded-xl bg-accent-soft px-3.5 py-3 text-sm leading-relaxed"><b>{G.why}:</b> {l.why}</p>
        <p className="text-xs leading-relaxed text-muted"><b>{G.after}:</b> {l.after}</p>
      </header>

      {l.sections.map((s) => (
        <section key={s.h} className="space-y-2.5">
          <h2 className="section-title">{s.h}</h2>
          {s.body.map((p, j) => (
            <p key={j} className="text-[15px] leading-relaxed">{p}</p>
          ))}
        </section>
      ))}

      <section>
        <SectionTitle>{G.points}</SectionTitle>
        <ul className="card space-y-3">
          {l.points.map((p, j) => (
            <li key={j} className="space-y-1">
              <p className="text-sm leading-relaxed">{p.text}</p>
              <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${TONE[p.ground]}`}>
                {G.grounds[p.ground]}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-1.5 px-1 text-[11px] leading-relaxed text-faint">
          {G.grounds.evidence}: {G.groundHelp.evidence} · {G.grounds.convention}: {G.groundHelp.convention} · {G.grounds.practice}: {G.groundHelp.practice}
        </p>
      </section>

      <section className="card space-y-2 border-accent/40">
        <p className="eyebrow">{G.example}</p>
        <p className="font-semibold">{l.example.title}</p>
        <p className="text-sm leading-relaxed">{l.example.story}</p>
      </section>

      {l.myths?.length ? <Bullets title={G.myths} items={l.myths} icon="x" tone="text-danger" /> : null}

      <Bullets title={G.mistakes} items={l.mistakes} icon="x" tone="text-danger" />

      <section>
        <SectionTitle>{G.practice}</SectionTitle>
        <div className="card space-y-2.5 bg-ink text-white">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-semibold">{l.practice.title}</p>
            <span className="shrink-0 text-xs text-white/60">{G.min(l.practice.minutes)}</span>
          </div>
          <ol className="space-y-2">
            {l.practice.steps.map((s, j) => (
              <li key={j} className="flex gap-2.5 text-sm leading-relaxed">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15 text-[10px] font-semibold">{j + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <SectionTitle>{G.check}</SectionTitle>
        <div className="card space-y-5">
          {l.check.map((c) => <Quiz key={c.q} {...c} />)}
        </div>
      </section>

      <button className={isDone ? "btn btn-secondary w-full" : "btn w-full"} onClick={() => toggleBizList("growthLessons", l.id, !isDone)}>
        <Icon name="check" size={16} /> {isDone ? G.marked : G.markDone}
      </button>

      {next && (
        <Link href={`/growth/lesson?id=${next.id}`} className="card flex items-center gap-3">
          <span className="min-w-0 flex-1">
            <span className="eyebrow block text-[10px]!">{G.next}</span>
            <span className="block text-sm font-medium">{next.title}</span>
          </span>
          <Icon name="chevron-right" size={16} className="text-faint" />
        </Link>
      )}

      <SourceList items={l.sources} />
    </article>
  );
}
