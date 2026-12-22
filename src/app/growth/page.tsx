"use client";

import Link from "next/link";
import { GROWTH_LESSONS, GROWTH_MODULES } from "@/lib/growth/content";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import { useBizList } from "@/components/biz/ui";

export default function GrowthHome() {
  const { t } = useT();
  const G = t.growth;
  const done = useBizList("growthLessons");

  const total = GROWTH_LESSONS.length;
  const doneCount = GROWTH_LESSONS.filter((l) => done.includes(l.id)).length;
  const nextUp = GROWTH_LESSONS.find((l) => !done.includes(l.id)) ?? GROWTH_LESSONS[0];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={G.eyebrow} title={G.title} subtitle={G.sub} />

      <section className="card space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">{G.done(doneCount, total)}</p>
          <span className="text-xs text-muted tabular-nums">{Math.round((doneCount / Math.max(1, total)) * 100)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${(doneCount / Math.max(1, total)) * 100}%` }} />
        </div>
        {nextUp && (
          <Link href={`/growth/lesson?id=${nextUp.id}`} className="btn w-full">
            {doneCount === 0 ? G.startHere : G.continue}
          </Link>
        )}
      </section>

      <section>
        <SectionTitle>{G.modules}</SectionTitle>
        <div className="space-y-2.5">
          {GROWTH_MODULES.map((m) => {
            const ls = GROWTH_LESSONS.filter((l) => l.module === m.id);
            const d = ls.filter((l) => done.includes(l.id)).length;
            return (
              <div key={m.id} className="card space-y-2.5">
                <div className="flex items-start gap-3">
                  <span className="icon-tile shrink-0"><Icon name={m.icon} size={18} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] tracking-wide text-faint tabular-nums">{String(m.n).padStart(2, "0")}</p>
                    <p className="font-serif text-lg leading-tight font-semibold">{m.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{m.sub}</p>
                  </div>
                  <span className="shrink-0 text-xs text-faint tabular-nums">{d}/{ls.length}</span>
                </div>
                {ls.length > 0 && (
                  <ul className="divide-y divide-line border-t border-line">
                    {ls.map((l) => (
                      <li key={l.id}>
                        <Link href={`/growth/lesson?id=${l.id}`} className="flex items-center gap-2.5 py-2.5">
                          <Icon
                            name={done.includes(l.id) ? "check" : "chevron-right"}
                            size={14}
                            className={done.includes(l.id) ? "shrink-0 text-fertile" : "shrink-0 text-faint"}
                          />
                          <span className={`min-w-0 flex-1 text-sm ${done.includes(l.id) ? "text-muted" : ""}`}>{l.title}</span>
                          <span className="shrink-0 text-[11px] text-faint">{G.min(l.minutes)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <p className="px-1 text-[11px] leading-relaxed text-faint">{G.noAi} {G.honest}</p>
    </div>
  );
}
