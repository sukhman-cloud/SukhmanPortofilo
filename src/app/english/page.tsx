"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import { useT } from "@/lib/i18n";
import { useToday } from "@/lib/hooks";
import { BLOCKS, EN_MODULES, PACKS, RESOURCES, jobFor, lessonsOf, scriptsOf } from "@/lib/english/content";

/**
 * The hub.
 *
 * Two things sit above everything else on purpose: today's block of the routine (the thing
 * she actually does daily) and the plain statement that the app cannot hear her. The second
 * one is not small print — it is the honest boundary of this whole section.
 */
export default function EnglishHome() {
  const { t } = useT();
  const E = t.english;
  const today = useToday();

  const stages = EN_MODULES.filter((m) => m.stage);
  const support = EN_MODULES.filter((m) => !m.stage);

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={E.eyebrow} title={E.title} subtitle={E.sub} />

      <section className="card space-y-3">
        <p className="eyebrow">{E.routineToday}</p>
        <div className="space-y-2.5">
          {BLOCKS.map((b) => (
            <div key={b.id} className="flex items-start gap-3 border-b border-line pb-2.5 last:border-0 last:pb-0">
              <span className="w-10 shrink-0 text-xs text-faint tabular-nums">{b.minutes}m</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{b.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{today ? jobFor(b, today) : b.jobs[0]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="card text-xs leading-relaxed text-muted">{E.cannotHear}</p>

      <section>
        <SectionTitle>{E.packs}</SectionTitle>
        <div className="space-y-2.5">
          {PACKS.map((p) => {
            const n = scriptsOf(p.id).length;
            return (
              <div key={p.id} className="card">
                <div className="flex items-start gap-3">
                  <span className="icon-tile shrink-0"><Icon name={p.icon} size={18} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-lg leading-tight font-semibold">{p.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{p.sub}</p>
                  </div>
                </div>
                {n > 0 && (
                  <ul className="mt-2.5 divide-y divide-line border-t border-line">
                    {scriptsOf(p.id).map((s) => (
                      <li key={s.id}>
                        <Link href={`/english/script?id=${s.id}`} className="flex items-center gap-2.5 py-2.5">
                          <Icon name="chevron-right" size={14} className="shrink-0 text-faint" />
                          <span className="min-w-0 flex-1 text-sm">{s.title}</span>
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

      <section>
        <SectionTitle>{E.stages}</SectionTitle>
        <div className="space-y-2.5">
          {stages.map((m) => (
            <ModuleCard key={m.id} id={m.id} n={m.n} icon={m.icon} title={m.title} sub={m.sub} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{E.support}</SectionTitle>
        <div className="space-y-2.5">
          {support.map((m) => (
            <ModuleCard key={m.id} id={m.id} n={m.n} icon={m.icon} title={m.title} sub={m.sub} />
          ))}
        </div>
      </section>

      <section className="card space-y-2.5">
        <div className="flex items-start gap-3">
          <span className="icon-tile shrink-0"><Icon name="edit" size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="font-serif text-lg leading-tight font-semibold">{E.log}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">{E.logSub}</p>
          </div>
        </div>
        <Link href="/english/log" className="btn w-full">{E.log}</Link>
      </section>

      <section>
        <SectionTitle>{E.resources}</SectionTitle>
        <div className="space-y-2.5">
          {RESOURCES.map((r) => (
            <div key={r.name} className="card">
              <p className="text-sm font-medium">{r.name}</p>
              {r.url !== "—" && <p className="mt-0.5 font-mono text-[11px] break-all text-faint">{r.url}</p>}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {r.trains.map((x) => (
                  <span key={x} className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] text-accent">{x}</span>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{r.how}</p>
              {r.not && (
                <p className="mt-2 text-xs leading-relaxed text-faint">
                  <span className="font-medium">{E.notFor}:</span> {r.not}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 px-1 text-[11px] leading-relaxed text-faint">{E.typeIt}</p>
      </section>

      <p className="px-1 text-[11px] leading-relaxed text-faint">{E.noAi}</p>
    </div>
  );
}

function ModuleCard({ id, n, icon, title, sub }: { id: string; n: number; icon: string; title: string; sub: string }) {
  const { t } = useT();
  const E = t.english;
  const ls = lessonsOf(id);
  return (
    <div className={`card space-y-2.5 ${ls.length === 0 ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-3">
        <span className="icon-tile shrink-0"><Icon name={icon} size={18} /></span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] tracking-wide text-faint tabular-nums">{String(n).padStart(2, "0")}</p>
          <p className="font-serif text-lg leading-tight font-semibold">{title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{sub}</p>
        </div>
        <span className="shrink-0 text-xs text-faint tabular-nums">{ls.length}</span>
      </div>
      {ls.length === 0 ? (
        <p className="text-xs text-faint">{E.notYet}</p>
      ) : (
        <ul className="divide-y divide-line border-t border-line">
          {ls.map((l) => (
            <li key={l.id}>
              <Link href={`/english/lesson?id=${l.id}`} className="flex items-center gap-2.5 py-2.5">
                <Icon name="chevron-right" size={14} className="shrink-0 text-faint" />
                <span className="min-w-0 flex-1 text-sm">{l.title}</span>
                <span className="shrink-0 text-[11px] text-faint">{E.min(l.minutes)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
