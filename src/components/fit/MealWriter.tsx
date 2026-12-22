"use client";

import { useState } from "react";
import { db, type FoodLog } from "@/lib/db";
import { useT } from "@/lib/i18n";
import { FOODS, type Food } from "@/lib/fit/foods";
import { foodKey, r1 } from "@/lib/fit/nutrition";
import { checkMeal, parseMeal, type Parsed } from "@/lib/fit/parse";
import { SOURCES } from "@/lib/fit/sources";
import { makeThumb } from "@/lib/photos";
import Icon from "@/components/Icon";
import Sources from "./Sources";

const MEALS: FoodLog["meal"][] = ["breakfast", "lunch", "snacks", "dinner"];
const guessMeal = (): FoodLog["meal"] => {
  const h = new Date().getHours();
  return h < 11 ? "breakfast" : h < 16 ? "lunch" : h < 19 ? "snacks" : "dinner";
};
const TONE = { good: ["check", "text-fertile"], add: ["plus", "text-accent"], watch: ["x", "text-period"] } as const;

/** "Write what you ate": she types it in her own words, the app finds each food and checks the meal. */
export default function MealWriter({ day, diet, dayKcal }: { day: string; diet: "veg" | "egg" | "nonveg"; dayKcal: number }) {
  const { t } = useT();
  const F = t.fit;
  const W = F.write;
  const [meal, setMeal] = useState<FoodLog["meal"]>(guessMeal);
  const [text, setText] = useState("");
  const [items, setItems] = useState<Parsed[] | null>(null);
  const [picking, setPicking] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [done, setDone] = useState(false);

  const found = (items ?? []).filter((p): p is Parsed & { food: Food } => !!p.food);
  const missing = (items ?? []).filter((p) => !p.food).length;
  const notes = checkMeal(found, dayKcal);
  const sum = (i: number) => found.reduce((a, x) => a + x.food.n[i] * x.servings, 0);
  const set = (i: number, patch: Partial<Parsed>) => setItems(items!.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const ok = (f: Food) => (diet === "veg" ? f.diet === "veg" : diet === "egg" ? f.diet !== "nonveg" : true);
  const s = q.trim().toLowerCase();
  const choices = s ? FOODS.filter((f) => ok(f) && f.name.toLowerCase().includes(s)).slice(0, 8) : [];

  async function save() {
    let first = true;
    for (const p of found) {
      await db.foodLogs.add({ day, meal, food: p.key!, servings: p.servings, note: p.text, ...(photo && first ? { photo } : {}), createdAt: Date.now() });
      first = false;
    }
    setItems(null);
    setText("");
    setPhoto(null);
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  }

  return (
    <section className="card space-y-3">
      <div>
        <p className="section-title">{W.title}</p>
        <p className="mt-0.5 text-xs text-muted">{W.sub}</p>
      </div>
      <div className="flex gap-1.5">
        {MEALS.map((m) => (
          <button key={m} onClick={() => setMeal(m)} aria-pressed={meal === m} className={`flex-1 rounded-lg border py-1.5 text-xs ${meal === m ? "border-ink bg-ink text-white" : "border-line text-muted"}`}>
            {F.meals[m]}
          </button>
        ))}
      </div>
      <textarea
        className="field min-h-20 text-sm"
        placeholder={W.ph}
        aria-label={W.title}
        value={text}
        onChange={(e) => { setText(e.target.value); setItems(null); }}
      />
      {!items && (
        <button className="btn w-full" disabled={text.trim().length < 2} onClick={() => setItems(parseMeal(text))}>
          <Icon name="clipboard" size={16} /> {W.check}
        </button>
      )}
      {done && <p className="text-center text-sm text-fertile">{W.saved}</p>}

      {items && (
        <div className="space-y-3">
          <p className="eyebrow text-[10px]!">{W.found}</p>
          <ul className="divide-y divide-line rounded-xl border border-line">
            {items.map((p, i) => (
              <li key={i} className="space-y-2 px-3 py-2.5">
                {p.food ? (
                  <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p.food.name}</p>
                      <p className="truncate text-[11px] text-muted">
                        “{p.text}” · {p.servings} × {p.food.serving} · {Math.round(p.food.n[0] * p.servings)} kcal
                      </p>
                      {p.guessed && <p className="text-[11px] text-accent">{W.guessed}</p>}
                    </div>
                    <button className="grid h-7 w-7 place-items-center rounded-md border border-line" aria-label={`${F.less} ${p.food.name}`} onClick={() => set(i, { servings: Math.max(0.25, p.servings - 0.5), guessed: false })}>−</button>
                    <button className="grid h-7 w-7 place-items-center rounded-md border border-line" aria-label={`${F.more} ${p.food.name}`} onClick={() => set(i, { servings: p.servings + 0.5, guessed: false })}>+</button>
                    <button className="text-faint" aria-label={`${t.common.delete} ${p.food.name}`} onClick={() => setItems(items.filter((_, j) => j !== i))}><Icon name="x" size={15} /></button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <p className="min-w-0 flex-1 text-sm text-period">{W.notFound(p.text)}</p>
                    <button className="text-xs font-medium text-accent" onClick={() => { setPicking(i); setQ(""); }}>{W.choose}</button>
                    <button className="text-faint" aria-label={t.common.delete} onClick={() => setItems(items.filter((_, j) => j !== i))}><Icon name="x" size={15} /></button>
                  </div>
                )}
                {picking === i && (
                  <div className="space-y-1.5">
                    <input className="field py-1.5! text-sm" placeholder={F.searchFood} aria-label={F.searchFood} value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
                    {choices.map((f) => (
                      <button key={f.name} className="block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-bg" onClick={() => { set(i, { food: f, key: foodKey(f), guessed: false }); setPicking(null); }}>
                        {f.name} <span className="text-xs text-muted">· {f.serving}</span>
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {found.length > 0 && (
            <div className="space-y-2.5 rounded-xl bg-bg p-3">
              <p className="text-sm font-semibold">{W.mealCheck}</p>
              <p className="text-xs text-muted">{Math.round(sum(0))} kcal · {r1(sum(1))} g {F.protein.toLowerCase()} · {r1(sum(4))} g {F.fiber.toLowerCase()}</p>
              <ul className="space-y-2">
                {notes.map((n) => (
                  <li key={n.key} className="flex gap-2 text-sm leading-relaxed">
                    <Icon name={TONE[n.tone][0]} size={14} className={`mt-1 shrink-0 ${TONE[n.tone][1]}`} />
                    <span>{W.notes[n.key]}</span>
                  </li>
                ))}
              </ul>
              <Sources list={SOURCES.food} />
            </div>
          )}

          <label className="btn btn-secondary w-full cursor-pointer">
            <Icon name="camera" size={16} /> {photo ? W.photoAdded : W.photo}
            <input type="file" accept="image/*" capture="environment" className="hidden" aria-label={W.photo} onChange={async (e) => { const f = e.target.files?.[0]; if (f) setPhoto(await makeThumb(f)); }} />
          </label>
          {missing > 0 && <p className="text-xs text-period">{W.fixMissing}</p>}
          <button className="btn w-full" disabled={!found.length} onClick={save}>
            <Icon name="plus" size={16} /> {F.addTo(F.meals[meal])} ({found.length})
          </button>
        </div>
      )}
    </section>
  );
}
