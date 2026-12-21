"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { DEFAULT_PROFILE, MICROS, MICRO_UNIT, targets, type FitProfile, type Micro } from "@/lib/fit/plan";
import { NUTRIENT_INFO, foodKey, r1, sourcesOf } from "@/lib/fit/nutrition";
import { useDayTotals } from "@/components/fit/food";
import { SOURCES } from "@/lib/fit/sources";
import Sources from "@/components/fit/Sources";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

export default function Wrapper() {
  return (
    <Suspense>
      <NutrientPage />
    </Suspense>
  );
}

function NutrientPage() {
  const { t } = useT();
  const F = t.fit;
  const m = (useSearchParams().get("m") ?? "iron") as Micro;
  const today = useToday();
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? DEFAULT_PROFILE);
  const totals = useDayTotals(today);
  if (!profile || !MICROS.includes(m)) return null;
  const tg = targets(profile, true);
  const info = NUTRIENT_INFO[m];
  const list = sourcesOf(m, tg, profile.diet);
  const need = `${tg.micros[m]} ${MICRO_UNIT[m]}`;

  return (
    <div className="space-y-6">
      <button onClick={() => history.back()} className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {t.common.back}</button>
      <header className="space-y-1.5">
        <p className="eyebrow">{F.vitamins}</p>
        <h1 className="page-title">{F.micro[m]}</h1>
        <p className="text-sm text-muted">{F.dailyNeed(need)}</p>
        {totals && (
          <p className="text-sm">{F.todaySoFar(`${r1(totals[m])} ${MICRO_UNIT[m]} · ${Math.round((totals[m] / tg.micros[m]) * 100)}%`)}</p>
        )}
      </header>

      <section className="card space-y-3 text-sm leading-relaxed">
        <div>
          <p className="eyebrow text-[10px]!">{F.whatItDoes}</p>
          <p className="mt-1">{info.does}</p>
        </div>
        <div>
          <p className="eyebrow text-[10px]! text-fertile!">{F.helps}</p>
          <p className="mt-1">{info.absorb}</p>
        </div>
        <div>
          <p className="eyebrow text-[10px]! text-period!">{F.blocks}</p>
          <p className="mt-1">{info.block}</p>
        </div>
        <p className="rounded-lg bg-bg px-3 py-2 text-xs text-muted">{F.microTips[m]}</p>
      </section>

      <section>
        <SectionTitle>{F.allSources(list.length)}</SectionTitle>
        <div className="card divide-y divide-line p-0!">
          {list.map(({ food, share }) => (
            <Link key={food.name} href={`/workout/food?key=${foodKey(food)}`} className="flex items-center gap-3 px-4 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{food.name}</span>
                <span className="block text-xs text-muted">{food.serving}</span>
              </span>
              <span className="w-20 shrink-0">
                <span className="block text-right text-xs font-medium">{Math.round(share * 100)}%</span>
                <span className="mt-1 block h-1 overflow-hidden rounded-full bg-line">
                  <span className="block h-full rounded-full bg-accent" style={{ width: `${Math.min(100, share * 100)}%` }} />
                </span>
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-2 px-1 text-[11px] text-faint">{F.approx}</p>
        <div className="mt-1 px-1"><Sources list={SOURCES.nutrient} /></div>
      </section>
    </div>
  );
}
