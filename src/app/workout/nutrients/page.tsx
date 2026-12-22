"use client";

import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { DEFAULT_PROFILE, MICRO_UNIT, targets, type FitProfile, type Micro } from "@/lib/fit/plan";
import { r1 } from "@/lib/fit/nutrition";
import { NUTRIENTS_AZ, nutsOf, type NutGroup, type NutInfo } from "@/lib/fit/micro";
import { useDayTotals } from "@/components/fit/food";
import { SOURCES } from "@/lib/fit/sources";
import Sources from "@/components/fit/Sources";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

const GROUPS: NutGroup[] = ["vitamin", "mineral", "other"];

export default function NutrientsPage() {
  const { t } = useT();
  const F = t.fit;
  const A = F.az;
  const today = useToday();
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? DEFAULT_PROFILE);
  const totals = useDayTotals(today);
  if (!profile) return null;
  const tg = targets(profile, true);

  const figure = (n: NutInfo) => {
    if (n.key === "protein") return `${tg.protein} g`;
    if (n.key === "fiber") return `${tg.fiber} g`;
    if (n.key === "water") return `${tg.waterMl} ml`;
    return n.rda !== null ? `${n.rda} ${n.unit}` : "";
  };

  return (
    <div className="space-y-6">
      <button onClick={() => history.back()} className="inline-flex items-center gap-1 text-sm text-muted">
        <Icon name="chevron-left" size={16} /> {t.common.back}
      </button>

      <header className="space-y-1.5">
        <p className="eyebrow">{F.vitamins}</p>
        <h1 className="page-title">{A.title}</h1>
        <p className="text-sm leading-relaxed text-muted">{A.sub}</p>
      </header>

      <p className="rounded-xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">{A.how}</p>

      {GROUPS.map((g) => (
        <section key={g}>
          <SectionTitle meta={`${nutsOf(g).length}`}>{A.groups[g]}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {nutsOf(g).map((n) => {
              const m = n.tracked as Micro | undefined;
              const share = m && totals ? totals[m] / tg.micros[m] : null;
              return (
                <Link key={n.key} href={`/workout/nutrient?m=${n.key}`} className="flex items-center gap-3 px-4 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{n.name}</span>
                    <span className="block truncate text-xs text-muted">{n.also ? `${n.also} · ` : ""}{figure(n)}</span>
                    {share !== null && (
                      <span className="mt-1.5 block h-1 w-28 overflow-hidden rounded-full bg-line">
                        <span className={`block h-full rounded-full ${share >= 0.8 ? "bg-fertile" : "bg-accent"}`} style={{ width: `${Math.min(100, share * 100)}%` }} />
                      </span>
                    )}
                  </span>
                  {share !== null && totals && m && (
                    <span className="shrink-0 text-right text-[11px] text-muted">
                      {r1(totals[m])} {MICRO_UNIT[m]}
                      <span className="block text-faint">{A.counted}</span>
                    </span>
                  )}
                  <Icon name="chevron-right" size={16} className="shrink-0 text-faint" />
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <p className="px-1 text-[11px] leading-relaxed text-faint">{A.countNote(NUTRIENTS_AZ.filter((n) => n.tracked).length, NUTRIENTS_AZ.length)}</p>
      <div className="px-1"><Sources list={SOURCES.nutrient} /></div>
    </div>
  );
}
