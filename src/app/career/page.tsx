"use client";

import Link from "next/link";
import { CAREER_MODULES, FAMILIES, SECTORS, moduleCount, sectorsOfFamily } from "@/lib/career/content";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import { useBizList } from "@/components/biz/ui";

export default function CareerHome() {
  const { t } = useT();
  const C = t.career;
  const read = useBizList("careerRead");

  const total = SECTORS.length;
  const doneCount = SECTORS.filter((s) => read.includes(s.id)).length;
  const nextUp = SECTORS.find((s) => !read.includes(s.id)) ?? SECTORS[0];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={C.eyebrow} title={C.title} subtitle={C.sub} />

      <section className="card space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">{C.read(doneCount, total)}</p>
          <span className="text-xs text-muted tabular-nums">{Math.round((doneCount / Math.max(1, total)) * 100)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${(doneCount / Math.max(1, total)) * 100}%` }} />
        </div>
        {nextUp && (
          <Link href={`/career/sector?id=${nextUp.id}`} className="btn w-full">
            {doneCount === 0 ? C.startHere : C.continue}
          </Link>
        )}
      </section>

      {/* Module 1 is written. The rest are listed so the shape of the whole section is visible,
          and each says plainly that it is not written yet rather than opening an empty page. */}
      <section>
        <SectionTitle>{C.sectors}</SectionTitle>
        <div className="space-y-4">
          {FAMILIES.map((f) => (
            <div key={f.id} className="card space-y-2.5">
              <div>
                <p className="font-serif text-lg leading-tight font-semibold">{f.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{f.sub}</p>
              </div>
              <ul className="divide-y divide-line border-t border-line">
                {sectorsOfFamily(f.id).map((s) => (
                  <li key={s.id}>
                    <Link href={`/career/sector?id=${s.id}`} className="flex items-center gap-2.5 py-2.5">
                      <Icon
                        name={read.includes(s.id) ? "check" : "chevron-right"}
                        size={15}
                        className={read.includes(s.id) ? "shrink-0 text-accent" : "shrink-0 text-faint"}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-tight font-medium">{s.name}</span>
                        <span className="block text-xs leading-relaxed text-muted">{s.oneLine}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{C.modules}</SectionTitle>
        <div className="space-y-2.5">
          {CAREER_MODULES.map((m) => {
            const n = moduleCount(m.id);
            const ready = n > 0;
            return (
              <div key={m.id} className={`card flex items-start gap-3 ${ready ? "" : "opacity-60"}`}>
                <span className="icon-tile shrink-0">
                  <Icon name={m.icon} size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] tracking-wide text-faint tabular-nums">{String(m.n).padStart(2, "0")}</p>
                  <p className="font-serif text-lg leading-tight font-semibold">{m.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{m.sub}</p>
                  <p className="mt-1 text-[11px] text-faint">{ready ? C.roles(n) : C.notYet}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-2 px-1">
        <p className="text-xs leading-relaxed text-muted">{C.noAi}</p>
        <p className="text-xs leading-relaxed text-muted">{C.honest}</p>
        <p className="text-[11px] leading-relaxed text-faint">{C.linkNote}</p>
      </section>
    </div>
  );
}
