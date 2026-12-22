"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type CustomFood, type FoodLog } from "@/lib/db";
import { addDays, prettyDay } from "@/lib/date";
import { useT } from "@/lib/i18n";
import { MICROS, MICRO_UNIT, type FitProfile, type Phase, type Targets } from "@/lib/fit/plan";
import { FOODS, NUTRIENTS, type Food, type FoodCat } from "@/lib/fit/foods";
import { FOOD_MAP, add, foodKey, pct, r1, vec, zero, type Vec } from "@/lib/fit/nutrition";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { Progress } from "@/components/trip/ui";
import { emptyFitDay, patchFitDay } from "./useFit";
import MealWriter from "./MealWriter";
import NeedsCard from "./NeedsCard";

const MEALS: FoodLog["meal"][] = ["breakfast", "lunch", "snacks", "dinner"];
const CATS: FoodCat[] = ["grains", "dal", "veg", "fruit", "dairy", "egg-meat", "nuts", "snacks", "drinks", "sweets"];

export function resolveFood(key: string, custom: CustomFood[]): Food | null {
  if (key.startsWith("c:")) {
    const c = custom.find((x) => x.id === Number(key.slice(2)));
    return c ? { name: c.name, serving: c.serving, cat: "snacks", diet: "veg", n: c.n as Food["n"] } : null;
  }
  return FOOD_MAP.get(key) ?? null;
}

export function totalsOf(logs: FoodLog[], custom: CustomFood[]): Vec {
  return logs.reduce((acc, l) => {
    const f = resolveFood(l.food, custom);
    return f ? add(acc, vec(f, l.servings)) : acc;
  }, zero());
}

export function useDayTotals(day: string | null): Vec | null {
  return (
    useLiveQuery(async () => {
      if (!day) return null;
      const [logs, custom] = await Promise.all([db.foodLogs.where("day").equals(day).toArray(), db.customFoods.toArray()]);
      return totalsOf(logs, custom);
    }, [day]) ?? null
  );
}

export default function FoodTab({ today, profile, targets: tg, phase }: { today: string; profile: FitProfile; targets: Targets; phase: Phase }) {
  const { t } = useT();
  const F = t.fit;
  const [day, setDay] = useState(today);
  const [adding, setAdding] = useState<FoodLog["meal"] | null>(null);
  const logs = useLiveQuery(() => db.foodLogs.where("day").equals(day).toArray(), [day]) ?? [];
  const custom = useLiveQuery(() => db.customFoods.toArray()) ?? [];
  const fitDay = useLiveQuery(async () => (await db.fitDays.get(day)) ?? emptyFitDay(day), [day]);
  const supps = useLiveQuery(async () => ((await db.meta.get("supplements"))?.value as string[] | undefined) ?? []) ?? [];
  const [suppName, setSuppName] = useState("");
  const tot = totalsOf(logs, custom);
  const glasses = Math.round(tg.waterMl / 250);
  const low = MICROS.map((m) => ({ m, share: pct(tot, tg, m) })).filter((x) => x.share < 0.5).sort((a, b) => a.share - b.share).slice(0, 3);

  const macro = (label: string, v: number, target: number, unit: string) => (
    <Progress value={v} total={target} label={`${label}: ${Math.round(v)}${unit} / ${target}${unit} · ${v <= target ? F.left(Math.round(target - v)) : F.over(Math.round(v - target))}`} />
  );

  return (
    <div className="space-y-5">
      <div className="card flex items-center gap-2 p-2!">
        <button onClick={() => setDay(addDays(day, -1))} className="grid h-9 w-9 place-items-center rounded-lg text-muted" aria-label="Previous day">
          <Icon name="chevron-left" size={18} />
        </button>
        <label className="relative flex-1 text-center">
          <span className="block text-sm font-semibold">{prettyDay(day, t.weekdays)}</span>
          <span className="block text-[11px] text-muted">{day === today ? t.cycle.todayLabel : t.cycle.changeDate}</span>
          <input type="date" aria-label={t.cycle.changeDate} className="absolute inset-0 opacity-0" value={day} max={today} onChange={(e) => e.target.value && e.target.value <= today && setDay(e.target.value)} />
        </label>
        <button onClick={() => setDay(addDays(day, 1))} disabled={day >= today} className="grid h-9 w-9 place-items-center rounded-lg text-muted disabled:opacity-30" aria-label="Next day">
          <Icon name="chevron-right" size={18} />
        </button>
      </div>

      <NeedsCard profile={profile} phase={phase} totals={tot} targets={tg} logged={logs.length > 0} />

      <MealWriter day={day} diet={profile.diet} dayKcal={tg.kcal} />

      <section className="card space-y-3.5">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow text-[10px]!">{F.kcal}</p>
            <p className="mt-1 text-2xl font-semibold">{Math.round(tot.kcal)} <span className="text-sm font-normal text-muted">/ {tg.kcal}</span></p>
          </div>
          <p className="text-sm text-muted">{tot.kcal <= tg.kcal ? F.left(Math.round(tg.kcal - tot.kcal)) : F.over(Math.round(tot.kcal - tg.kcal))}</p>
        </div>
        {macro(F.protein, tot.protein, tg.protein, " g")}
        {macro(F.carbs, tot.carbs, tg.carbs, " g")}
        {macro(F.fat, tot.fat, tg.fat, " g")}
        {macro(F.fiber, tot.fiber, tg.fiber, " g")}
      </section>

      {MEALS.map((meal) => {
        const items = logs.filter((l) => l.meal === meal);
        const kcal = items.reduce((a, l) => a + (resolveFood(l.food, custom)?.n[0] ?? 0) * l.servings, 0);
        return (
          <section key={meal}>
            <SectionTitle meta={kcal ? `${Math.round(kcal)} kcal` : undefined}>{F.meals[meal]}</SectionTitle>
            <div className="card divide-y divide-line p-0!">
              {items.map((l) => {
                const f = resolveFood(l.food, custom);
                return (
                  <div key={l.id} className="flex items-center gap-3 px-4 py-2.5">
                    {l.photo && <PlateThumb blob={l.photo} />}
                    <Link href={`/workout/food?key=${l.food}`} className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{f?.name ?? "?"}</span>
                      <span className="block text-xs text-muted">
                        {l.servings} × {f?.serving} · {Math.round((f?.n[0] ?? 0) * l.servings)} kcal · {r1((f?.n[1] ?? 0) * l.servings)} g protein
                      </span>
                      {l.note && <span className="block truncate text-[11px] italic text-faint">“{l.note}”</span>}
                    </Link>
                    <button onClick={() => db.foodLogs.delete(l.id!)} className="text-faint" aria-label={`${t.common.delete} ${f?.name}`}>
                      <Icon name="x" size={16} />
                    </button>
                  </div>
                );
              })}
              <button onClick={() => setAdding(meal)} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-accent">
                <Icon name="plus" size={15} /> {F.addFood}
              </button>
            </div>
          </section>
        );
      })}

      <section>
        <SectionTitle meta={F.glasses(fitDay?.water ?? 0, glasses)}>{F.water}</SectionTitle>
        <div className="card flex items-center gap-3">
          <div className="flex flex-1 flex-wrap gap-1.5">
            {Array.from({ length: glasses }, (_, i) => (
              <button
                key={i}
                onClick={() => patchFitDay(day, { water: i + 1 === fitDay?.water ? i : i + 1 })}
                aria-label={`Glass ${i + 1}`}
                className={`h-8 w-6 rounded-b-md rounded-t-sm border ${i < (fitDay?.water ?? 0) ? "border-accent bg-accent/70" : "border-line bg-bg"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionTitle>{F.vitamins}</SectionTitle>
        <div className="card space-y-2.5">
          <p className="text-xs text-muted">{F.vitaminsSub}</p>
          {MICROS.map((m) => {
            const share = pct(tot, tg, m);
            return (
              <Link key={m} href={`/workout/nutrient?m=${m}`} className="block">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">{F.micro[m]}</span>
                  <span className="text-muted">{r1(tot[m])} / {tg.micros[m]} {MICRO_UNIT[m]} · {Math.round(share * 100)}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className={`h-full rounded-full ${share >= 0.8 ? "bg-fertile" : "bg-accent"}`} style={{ width: `${Math.min(100, share * 100)}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
        {logs.length > 0 && low.length > 0 && (
          <div className="mt-3 space-y-2">
            <p className="eyebrow px-1">{F.lowToday}</p>
            {low.map(({ m }) => (
              <Link key={m} href={`/workout/nutrient?m=${m}`} className="card block p-3.5! text-sm">
                <span className="font-medium">{F.micro[m]}:</span> <span className="text-muted">{F.microTips[m]}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Link href="/workout/nutrients" className="btn btn-secondary h-10! w-full text-xs">{F.az.seeAll}</Link>

      <section>
        <SectionTitle>{F.supplements}</SectionTitle>
        <div className="card space-y-2.5">
          {supps.map((s) => {
            const on = fitDay?.supps.includes(s) ?? false;
            return (
              <div key={s} className="flex items-center gap-3">
                <button
                  role="checkbox"
                  aria-checked={on}
                  aria-label={s}
                  onClick={() => patchFitDay(day, { supps: on ? fitDay!.supps.filter((x) => x !== s) : [...(fitDay?.supps ?? []), s] })}
                  className={`grid h-5.5 w-5.5 place-items-center rounded-md border ${on ? "border-fertile bg-fertile text-white" : "border-line"}`}
                >
                  {on && <Icon name="check" size={14} strokeWidth={2.4} />}
                </button>
                <span className="flex-1 text-sm">{s}</span>
                <button onClick={() => db.meta.put({ key: "supplements", value: supps.filter((x) => x !== s) })} className="text-faint" aria-label={`${t.common.delete} ${s}`}>
                  <Icon name="x" size={15} />
                </button>
              </div>
            );
          })}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (suppName.trim() && !supps.includes(suppName.trim())) db.meta.put({ key: "supplements", value: [...supps, suppName.trim()] });
              setSuppName("");
            }}
          >
            <input className="field flex-1" placeholder={F.suppPh} aria-label={F.suppPh} value={suppName} onChange={(e) => setSuppName(e.target.value)} />
            <button className="btn px-3!" disabled={!suppName.trim()} aria-label={t.common.add}><Icon name="plus" size={16} /></button>
          </form>
        </div>
      </section>

      <p className="px-1 text-[11px] leading-relaxed text-faint">{F.approx} {F.adviceNote}</p>

      {adding && <FoodSearch meal={adding} day={day} diet={profile.diet} custom={custom} onClose={() => setAdding(null)} />}
    </div>
  );
}

function FoodSearch({ meal, day, diet, custom, onClose }: { meal: FoodLog["meal"]; day: string; diet: FitProfile["diet"]; custom: CustomFood[]; onClose: () => void }) {
  const { t } = useT();
  const F = t.fit;
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<FoodCat | "all" | "mine">("all");
  const [creating, setCreating] = useState(false);
  const ok = (f: Food) => (diet === "veg" ? f.diet === "veg" : diet === "egg" ? f.diet !== "nonveg" : true);
  const s = q.trim().toLowerCase();
  const list = FOODS.filter((f) => ok(f) && (cat === "all" || f.cat === cat) && f.name.toLowerCase().includes(s));
  const mine = custom.filter((c) => (cat === "all" || cat === "mine") && c.name.toLowerCase().includes(s));
  const href = (key: string) => `/workout/food?key=${key}&meal=${meal}&day=${day}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-[88vh] w-full max-w-md flex-col rounded-t-2xl bg-surface">
        <div className="space-y-3 border-b border-line p-4 pb-3">
          <div className="flex items-center justify-between">
            <p className="section-title">{F.addFood} · {F.meals[meal]}</p>
            <button onClick={onClose} className="text-muted" aria-label={t.travel.close}><Icon name="x" size={20} /></button>
          </div>
          <input className="field" placeholder={F.searchFood} aria-label={F.searchFood} value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4">
            {(["all", ...CATS, "mine"] as const).map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-3 py-1 text-xs capitalize ${cat === c ? "border-ink bg-ink text-white" : "border-line text-muted"}`}>
                {c === "all" ? F.parts.all : c === "mine" ? F.customFood : c.replace("-", " & ")}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {mine.map((c) => (
            <Link key={`c${c.id}`} href={href(`c:${c.id}`)} className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{c.name}</span>
                <span className="block text-xs text-muted">{c.serving} · {Math.round(c.n[0])} kcal</span>
              </span>
              <Icon name="chevron-right" size={16} className="text-faint" />
            </Link>
          ))}
          {cat !== "mine" &&
            list.map((f) => (
              <Link key={f.name} href={href(foodKey(f))} className="flex items-center gap-3 border-b border-line px-4 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{f.name}</span>
                  <span className="block text-xs text-muted">{f.serving} · {f.n[0]} kcal · {f.n[1]} g protein</span>
                </span>
                <Icon name="chevron-right" size={16} className="text-faint" />
              </Link>
            ))}
          <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {creating ? <CustomFoodForm initial={q} onDone={() => setCreating(false)} /> : (
              <button className="btn btn-secondary w-full" onClick={() => setCreating(true)}>
                <Icon name="plus" size={16} /> {F.customFood}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomFoodForm({ initial, onDone }: { initial: string; onDone: () => void }) {
  const { t } = useT();
  const F = t.fit;
  const [name, setName] = useState(initial);
  const [serving, setServing] = useState("");
  const [vals, setVals] = useState<string[]>(["", "", "", "", ""]);
  const labels = [F.kcal, `${F.protein} (g)`, `${F.carbs} (g)`, `${F.fat} (g)`, `${F.fiber} (g)`];
  return (
    <form
      className="space-y-2.5"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        const n = NUTRIENTS.map((_, i) => (i < 5 ? Number(vals[i]) || 0 : 0));
        await db.customFoods.add({ name: name.trim(), serving: serving.trim() || "1 serving", n, createdAt: Date.now() });
        onDone();
      }}
    >
      <p className="text-xs text-muted">{F.customHint}</p>
      <input className="field" placeholder={F.foodName} aria-label={F.foodName} value={name} onChange={(e) => setName(e.target.value)} />
      <input className="field" placeholder={F.servingLabel} aria-label={F.servingLabel} value={serving} onChange={(e) => setServing(e.target.value)} />
      <div className="grid grid-cols-5 gap-1.5">
        {labels.map((l, i) => (
          <label key={l} className="text-[10px] text-muted">
            {l}
            <input className="field mt-1 px-1! text-center" inputMode="decimal" value={vals[i]} onChange={(e) => setVals(vals.map((v, j) => (j === i ? e.target.value.replace(/[^\d.]/g, "") : v)))} />
          </label>
        ))}
      </div>
      <div className="flex gap-2">
        <button className="btn flex-1" disabled={!name.trim()}>{t.common.save}</button>
        <button type="button" className="btn btn-secondary" onClick={onDone}>{t.common.cancel}</button>
      </div>
    </form>
  );
}

function PlateThumb({ blob }: { blob: Blob }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  // eslint-disable-next-line @next/next/no-img-element
  return url ? <img src={url} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" /> : null;
}
