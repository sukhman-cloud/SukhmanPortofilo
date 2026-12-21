"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type FoodLog } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { DEFAULT_PROFILE, MICROS, MICRO_UNIT, targets, type FitProfile } from "@/lib/fit/plan";
import { FOOD_MAP, advise, pct, r1, vec } from "@/lib/fit/nutrition";
import type { Food } from "@/lib/fit/foods";
import { makeThumb } from "@/lib/photos";
import { SOURCES } from "@/lib/fit/sources";
import Sources from "@/components/fit/Sources";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

export default function Wrapper() {
  return (
    <Suspense>
      <FoodPage />
    </Suspense>
  );
}

const MEALS: FoodLog["meal"][] = ["breakfast", "lunch", "snacks", "dinner"];
const VERDICT_STYLE = { great: "bg-fertile-soft text-fertile", good: "bg-fertile-soft text-fertile", moderate: "bg-accent-soft text-accent", treat: "bg-period-soft text-period" };

function Bullets({ title, items, icon, tone }: { title: string; items: string[]; icon: string; tone: string }) {
  if (!items.length) return null;
  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <ul className="card space-y-2.5">
        {items.map((x, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
            <Icon name={icon} size={15} className={`mt-1 shrink-0 ${tone}`} />
            {x}
          </li>
        ))}
      </ul>
    </section>
  );
}

function FoodPage() {
  const { t } = useT();
  const F = t.fit;
  const router = useRouter();
  const sp = useSearchParams();
  const key = sp.get("key") ?? "";
  const today = useToday();
  const day = sp.get("day") || today;
  const [meal, setMeal] = useState<FoodLog["meal"]>((sp.get("meal") as FoodLog["meal"]) || "lunch");
  const [servings, setServings] = useState(1);
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? DEFAULT_PROFILE);
  const custom = useLiveQuery(async () => (key.startsWith("c:") ? ((await db.customFoods.get(Number(key.slice(2)))) ?? null) : null), [key]);

  const food: Food | null | undefined = key.startsWith("c:")
    ? custom === undefined
      ? undefined
      : custom && { name: custom.name, serving: custom.serving, cat: "snacks", diet: "veg", n: custom.n as Food["n"] }
    : (FOOD_MAP.get(key) ?? null);

  if (food === undefined || !profile || !day) return null;
  if (food === null)
    return (
      <div className="card text-center">
        Not found. <Link href="/workout" className="text-accent underline">{t.common.back}</Link>
      </div>
    );

  const tg = targets(profile, true);
  const a = advise(food, tg, profile.goal);
  const v = vec(food, servings);
  const macro = [
    [F.kcal, `${Math.round(v.kcal)}`, `${Math.round((v.kcal / tg.kcal) * 100)}%`],
    [F.protein, `${r1(v.protein)} g`, `${Math.round((v.protein / tg.protein) * 100)}%`],
    [F.carbs, `${r1(v.carbs)} g`, `${Math.round((v.carbs / tg.carbs) * 100)}%`],
    [F.fat, `${r1(v.fat)} g`, `${Math.round((v.fat / tg.fat) * 100)}%`],
    [F.fiber, `${r1(v.fiber)} g`, `${Math.round((v.fiber / tg.fiber) * 100)}%`],
  ];

  async function pickPhoto(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    const small = await makeThumb(file).catch(() => null);
    setBusy(false);
    if (!small) return;
    setPhoto(small);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(small));
  }
  const canAdd = !!photo || note.trim().length >= 3;

  async function addLog() {
    await db.foodLogs.add({ day: day!, meal, food: key, servings, ...(photo ? { photo } : {}), ...(note.trim() ? { note: note.trim() } : {}), createdAt: Date.now() });
    router.back();
  }

  return (
    <div className="space-y-6">
      <button onClick={() => router.back()} className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {t.common.back}</button>

      <header className="space-y-2">
        <h1 className="page-title">{food.name}</h1>
        <p className="text-sm text-muted">{F.perServing(food.serving)}</p>
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${VERDICT_STYLE[a.verdict]}`}>{F.verdicts[a.verdict]}</span>
      </header>

      <section className="card space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted">{F.servings}</span>
          <div className="flex items-center gap-2">
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-line" onClick={() => setServings(Math.max(0.5, servings - 0.5))} aria-label="Less">−</button>
            <span className="w-10 text-center font-semibold">{servings}</span>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-line" onClick={() => setServings(servings + 0.5)} aria-label="More">+</button>
          </div>
        </div>
        <div className="grid grid-cols-5 divide-x divide-line rounded-lg border border-line text-center">
          {macro.map(([l, val, p]) => (
            <div key={l} className="px-1 py-2.5">
              <p className="text-[10px] text-muted">{l}</p>
              <p className="mt-0.5 text-sm font-semibold">{val}</p>
              <p className="text-[10px] text-faint">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <details className="card">
        <summary className="cursor-pointer text-sm font-medium">{F.sizeGuide}</summary>
        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted">
          {F.sizes.map((x) => <li key={x}>• {x}</li>)}
        </ul>
      </details>

      <Bullets title={F.whyGood} items={a.good} icon="check" tone="text-fertile" />
      <Bullets title={F.watchOut} items={a.watch} icon="x" tone="text-period" />
      <Bullets title={F.howEat} items={a.howTo} icon="utensils" tone="text-accent" />
      <Bullets title={F.pairWith} items={a.pairWith} icon="plus" tone="text-fertile" />
      <Bullets title={F.avoidWith} items={a.avoidWith} icon="x" tone="text-danger" />

      <section>
        <SectionTitle>{F.vitamins}</SectionTitle>
        <div className="card space-y-2.5">
          {MICROS.map((m) => {
            const share = pct(v, tg, m);
            return (
              <Link key={m} href={`/workout/nutrient?m=${m}`} className="block">
                <div className="flex justify-between text-xs">
                  <span>{F.micro[m]}</span>
                  <span className="text-muted">{r1(v[m])} {MICRO_UNIT[m]} · {Math.round(share * 100)}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, share * 100)}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-2 px-1 text-[11px] text-faint">{F.approx} {F.adviceNote}</p>
        <div className="mt-1 px-1"><Sources list={SOURCES.food} /></div>
      </section>

      <section className="card space-y-3">
        <p className="text-sm text-muted">{F.meal}</p>
        <div className="flex gap-1.5">
          {MEALS.map((m) => (
            <button
              key={m}
              onClick={() => setMeal(m)}
              aria-pressed={meal === m}
              className={`flex-1 rounded-lg border py-2 text-xs ${meal === m ? "border-ink bg-ink text-white" : "border-line text-muted"}`}
            >
              {F.meals[m]}
            </button>
          ))}
        </div>
        <div className="space-y-2 border-t border-line pt-3">
          <p className="text-sm font-medium">{F.plateQ}</p>
          {preview ? (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt={F.platePhoto} className="max-h-56 w-full rounded-xl object-cover" />
              <button onClick={() => { setPhoto(null); setPreview(null); }} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ink/70 text-white" aria-label={t.common.delete}>
                <Icon name="x" size={16} />
              </button>
            </div>
          ) : (
            <label className="btn btn-secondary w-full cursor-pointer">
              <Icon name="camera" size={16} /> {busy ? "…" : F.platePhoto}
              <input type="file" accept="image/*" capture="environment" className="hidden" aria-label={F.platePhoto} onChange={(e) => pickPhoto(e.target.files?.[0])} />
            </label>
          )}
          <p className="text-xs text-muted">{photo ? F.plateNoteOpt : F.plateOr}</p>
          <textarea
            className="field min-h-16 text-sm"
            placeholder={F.plateNotePh}
            aria-label={F.plateNotePh}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <button className="btn w-full" onClick={addLog} disabled={!canAdd}>
          <Icon name="plus" size={16} /> {F.addTo(F.meals[meal])}
        </button>
      </section>
    </div>
  );
}
