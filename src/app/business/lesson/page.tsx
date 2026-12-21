"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useT } from "@/lib/i18n";
import { LESSONS, MODULES } from "@/lib/biz/content";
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
      <p className="text-sm font-medium leading-relaxed">{q}</p>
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
          <b>{pick === answer ? t.biz.correct : t.biz.wrong}</b> <span className="text-ink">{why}</span>
        </p>
      )}
    </div>
  );
}

function LessonPage() {
  const { t } = useT();
  const B = t.biz;
  const id = useSearchParams().get("id") ?? "";
  const done = useBizList("bizLessons");
  const i = LESSONS.findIndex((l) => l.id === id);
  const l = LESSONS[i];
  if (!l) return <div className="card text-center">Not found.</div>;
  const mod = MODULES.find((m) => m.id === l.module);
  const next = LESSONS[i + 1];
  const isDone = done.includes(l.id);

  return (
    <article className="space-y-6">
      <BackLink />
      <header className="space-y-2">
        <p className="eyebrow">{mod?.title} · {B.min(l.minutes)}</p>
        <h1 className="page-title">{l.title}</h1>
        <p className="rounded-xl bg-accent-soft px-3.5 py-3 text-sm leading-relaxed"><b>{B.why}:</b> {l.why}</p>
      </header>

      {l.sections.map((s) => (
        <section key={s.h} className="space-y-2.5">
          <h2 className="section-title">{s.h}</h2>
          {s.body.map((p, j) => (
            <p key={j} className="text-[15px] leading-relaxed">{p}</p>
          ))}
        </section>
      ))}

      <section className="card space-y-2 border-accent/40">
        <p className="eyebrow">{B.example}</p>
        <p className="font-semibold">{l.example.title}</p>
        <p className="text-sm leading-relaxed">{l.example.story}</p>
      </section>

      {l.numbers?.length ? (
        <section>
          <SectionTitle>{B.numbers}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {l.numbers.map((n) => (
              <div key={n.label} className="flex justify-between gap-3 px-4 py-2.5 text-sm">
                <span className="text-muted">{n.label}</span>
                <span className="text-right font-semibold">{n.value}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <Bullets title={B.mistakes} items={l.mistakes} icon="x" tone="text-danger" />

      <section className="card space-y-2 bg-ink text-white">
        <p className="eyebrow text-white/60!">{B.doToday}</p>
        <p className="text-sm leading-relaxed">{l.doToday}</p>
      </section>

      <section>
        <SectionTitle>{B.check}</SectionTitle>
        <div className="card space-y-5">
          {l.check.map((c) => <Quiz key={c.q} {...c} />)}
        </div>
      </section>

      <button className={isDone ? "btn btn-secondary w-full" : "btn w-full"} onClick={() => toggleBizList("bizLessons", l.id, !isDone)}>
        <Icon name="check" size={16} /> {isDone ? B.marked : B.markDone}
      </button>
      {next && (
        <Link href={`/business/lesson?id=${next.id}`} className="card flex items-center gap-3">
          <span className="min-w-0 flex-1">
            <span className="eyebrow block text-[10px]!">{B.next}</span>
            <span className="block text-sm font-medium">{next.title}</span>
          </span>
          <Icon name="chevron-right" size={16} className="text-faint" />
        </Link>
      )}
      <SourceList items={l.sources} />
    </article>
  );
}
