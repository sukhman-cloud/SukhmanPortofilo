"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { useT } from "@/lib/i18n";
import { useToday } from "@/lib/hooks";
import { BLOCKS, CRITERIA, englishLesson, jobFor, lessonsOf, moduleOf } from "@/lib/english/content";
import ExpressionCard from "@/components/english/Expression";

export default function Page() {
  return (
    <Suspense fallback={<div className="card h-24 animate-pulse" />}>
      <LessonPage />
    </Suspense>
  );
}

function LessonPage() {
  const { t } = useT();
  const E = t.english;
  const id = useSearchParams().get("id") ?? "";
  const today = useToday();
  const l = englishLesson(id);

  if (!l) {
    return (
      <div className="space-y-4 pb-4">
        <PageHeader eyebrow={E.eyebrow} title={E.title} />
        <Link href="/english" className="btn btn-secondary w-full">{E.title}</Link>
      </div>
    );
  }

  const m = moduleOf(l.module);
  const siblings = lessonsOf(l.module);
  const next = siblings[siblings.findIndex((x) => x.id === l.id) + 1];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={m?.title ?? E.eyebrow} title={l.title} subtitle={E.min(l.minutes)} />

      <section className="card">
        <p className="eyebrow">{E.after}</p>
        <p className="mt-1.5 text-sm leading-relaxed">{l.after}</p>
      </section>

      <section className="card">
        <p className="eyebrow">{E.idea}</p>
        <div className="mt-2 space-y-2">
          {l.idea.map((x, i) => (
            <p key={i} className="text-sm leading-relaxed">{x}</p>
          ))}
        </div>
      </section>

      {l.pairs && l.pairs.length > 0 && (
        <section>
          <p className="section-title mb-2.5">{E.pairs}</p>
          <div className="space-y-2.5">
            {l.pairs.map((p, i) => (
              <div key={i} className="card">
                <p className="text-[11px] font-medium tracking-wide text-faint uppercase">{E.book}</p>
                <p className="mt-1 text-sm text-muted line-through decoration-faint">{p.book}</p>
                <p className="mt-2.5 text-[11px] font-medium tracking-wide text-accent uppercase">{E.real}</p>
                <p className="mt-1 text-sm font-medium">{p.real}</p>
                <p className="mt-2 border-t border-line pt-2 text-xs leading-relaxed text-muted">{p.why}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {l.expressions && l.expressions.length > 0 && (
        <section>
          <p className="section-title mb-2.5">{E.expressions}</p>
          <div className="space-y-2.5">
            {l.expressions.map((x, i) => (
              <ExpressionCard key={i} x={x} />
            ))}
          </div>
        </section>
      )}

      {/* Module 7 lives here: the routine's five blocks, with today's variation picked by date. */}
      {l.module === "routine" && (
        <section>
          <p className="section-title mb-2.5">{E.routineToday}</p>
          <div className="space-y-2.5">
            {BLOCKS.map((b) => (
              <div key={b.id} className="card">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-medium">{b.title}</p>
                  <span className="shrink-0 text-xs text-faint tabular-nums">{b.minutes} min</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed">{today ? jobFor(b, today) : b.jobs[0]}</p>
                <p className="mt-2 border-t border-line pt-2 text-xs leading-relaxed text-muted">
                  <span className="font-medium">{E.routineWhy}:</span> {b.why}
                </p>
                {b.needs && (
                  <p className="mt-1.5 text-xs leading-relaxed text-faint">
                    <span className="font-medium">{E.routineNeeds}:</span> {b.needs}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Module 8 lives here: the ten criteria and what each number actually means. */}
      {l.module === "check" && (
        <section>
          <p className="section-title mb-2.5">{E.selfScore}</p>
          <div className="space-y-2.5">
            {CRITERIA.map((c) => (
              <div key={c.id} className="card">
                <p className="text-sm font-medium">{c.title}</p>
                <ul className="mt-2 space-y-1.5">
                  {c.bands.map((b, i) => (
                    <li key={i} className="flex gap-2 text-xs leading-relaxed text-muted">
                      <span className="w-8 shrink-0 text-faint tabular-nums">{["1-3", "4-7", "8-10"][i]}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/english/log" className="btn mt-2.5 w-full">{E.scoreNow}</Link>
        </section>
      )}

      {l.outLoud && (
        <section className="card">
          <p className="eyebrow">{E.outLoud}</p>
          <p className="mt-1.5 text-sm font-medium">{l.outLoud.title}</p>
          <ol className="mt-2 space-y-1.5">
            {l.outLoud.steps.map((s, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                <span className="shrink-0 text-faint tabular-nums">{i + 1}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-line pt-2 text-[11px] leading-relaxed text-faint">{E.cannotHear}</p>
        </section>
      )}

      {l.before && l.before.length > 0 && (
        <section className="card">
          <p className="eyebrow">{E.before}</p>
          <ul className="mt-2 space-y-1.5">
            {l.before.map((b, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                <Icon name="check" size={14} className="mt-1 shrink-0 text-fertile" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {l.sources && l.sources.length > 0 && (
        <section className="card">
          <p className="eyebrow">{E.sources}</p>
          <ul className="mt-2 space-y-1.5">
            {l.sources.map((s) => (
              <li key={s.url} className="text-[11px] leading-relaxed text-faint">{s.label}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="space-y-2">
        {next && (
          <Link href={`/english/lesson?id=${next.id}`} className="btn w-full">
            {next.title}
            <Icon name="chevron-right" size={14} />
          </Link>
        )}
        <Link href="/english" className="btn btn-secondary w-full">
          <Icon name="chevron-left" size={14} />
          {E.title}
        </Link>
      </div>
    </div>
  );
}
