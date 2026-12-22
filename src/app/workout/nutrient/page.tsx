"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { DEFAULT_PROFILE, MICRO_UNIT, targets, type FitProfile, type Micro } from "@/lib/fit/plan";
import { foodKey, r1, sourcesOf } from "@/lib/fit/nutrition";
import { NUT_MAP, SRC_LABEL } from "@/lib/fit/micro";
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
  const A = F.az;
  const key = useSearchParams().get("m") ?? "iron";
  const today = useToday();
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? DEFAULT_PROFILE);
  const totals = useDayTotals(today);
  const info = NUT_MAP.get(key);
  if (!profile || !info) return null;
  const tg = targets(profile, true);
  const m = info.tracked as Micro | undefined;

  // Her daily figure: a published number, or one worked out from her own body.
  const personal = info.key === "protein" ? `${tg.protein} g` : info.key === "fiber" ? `${tg.fiber} g` : info.key === "water" ? `${tg.waterMl} ml` : null;
  const need = personal ?? (info.rda !== null ? `${info.rda} ${info.unit}` : null);
  const list = m ? sourcesOf(m, tg, profile.diet) : [];

  return (
    <div className="space-y-6">
      <button onClick={() => history.back()} className="inline-flex items-center gap-1 text-sm text-muted">
        <Icon name="chevron-left" size={16} /> {t.common.back}
      </button>

      <header className="space-y-1.5">
        <p className="eyebrow">{A.groups[info.group]}</p>
        <h1 className="page-title">{info.name}</h1>
        {info.also && <p className="text-sm italic text-faint">{info.also}</p>}
        {need && <p className="text-sm text-muted">{personal ? A.yourTarget(need) : info.key === "sodium" ? A.dailyLimit(need) : F.dailyNeed(need)}</p>}
        {info.src !== "personal" && <p className="text-[11px] text-faint">{A.from(SRC_LABEL[info.src])}</p>}
        {info.ai && <p className="text-[11px] text-faint">{A.aiNote}</p>}
        {m && totals && <p className="text-sm">{F.todaySoFar(`${r1(totals[m])} ${MICRO_UNIT[m]} · ${Math.round((totals[m] / tg.micros[m]) * 100)}%`)}</p>}
      </header>

      <section className="card space-y-3 text-sm leading-relaxed">
        <div>
          <p className="eyebrow text-[10px]!">{F.whatItDoes}</p>
          <p className="mt-1">{info.does}</p>
        </div>
        <div>
          <p className="eyebrow text-[10px]! text-period!">{A.lack}</p>
          <p className="mt-1">{info.lack}</p>
        </div>
        <div>
          <p className="eyebrow text-[10px]! text-fertile!">{F.helps}</p>
          <p className="mt-1">{info.absorb}</p>
        </div>
        <div>
          <p className="eyebrow text-[10px]! text-period!">{F.blocks}</p>
          <p className="mt-1">{info.block}</p>
        </div>
        {info.note && <p className="rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">{info.note}</p>}
      </section>

      <section>
        <SectionTitle>{A.bestFoods}</SectionTitle>
        <div className="card space-y-3">
          {info.best.map((b) => (
            <div key={b.label}>
              <p className="eyebrow text-[10px]!">{b.label}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {b.items.map((x) => (
                  <span key={x} className="rounded-full bg-bg px-2.5 py-1 text-xs">{x}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {m ? (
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
        </section>
      ) : (
        <p className="px-1 text-[11px] leading-relaxed text-faint">{A.notCounted}</p>
      )}

      <div className="px-1"><Sources list={SOURCES.nutrient} /></div>
    </div>
  );
}
