"use client";

import { useEffect, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type BodyLog } from "@/lib/db";
import { addDays, shortDay } from "@/lib/date";
import { diffDays } from "@/lib/cycle";
import { useT } from "@/lib/i18n";
import { SOURCES } from "@/lib/fit/sources";
import Sources from "./Sources";
import { bmi, bmr, buildWeek, goalsOf, tdee, whtr, type FitProfile, type Targets } from "@/lib/fit/plan";
import { monthlyReview, type Review } from "@/lib/fit/review";
import DateField from "@/components/DateField";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { totalsOf } from "./food";

const FIELDS = ["weight", "waist", "hips", "chest", "arm", "thigh"] as const;
type Field = (typeof FIELDS)[number];

export function Chart({ values, labels, unit }: { values: number[]; labels: string[]; unit?: string }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const W = 300;
  const H = 110;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * (W - 20) + 10, H - 15 - ((v - min) / span) * (H - 35)] as const);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="chart">
      <polyline fill="none" stroke="var(--color-accent)" strokeWidth="2" points={pts.map((p) => p.join(",")).join(" ")} />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3" fill="var(--color-accent)" />
          {(i === 0 || i === pts.length - 1 || values.length <= 6) && (
            <text x={x} y={y - 8} fontSize="9" textAnchor="middle" fill="var(--color-muted)">{values[i]}{unit ?? ""}</text>
          )}
          {(i === 0 || i === pts.length - 1) && (
            <text x={x} y={H - 2} fontSize="8" textAnchor="middle" fill="var(--color-faint)">{labels[i]}</text>
          )}
        </g>
      ))}
    </svg>
  );
}

export default function BodyTab({ today, profile, targets: tg }: { today: string; profile: FitProfile; targets: Targets }) {
  const { t } = useT();
  const F = t.fit;
  const logs = useLiveQuery(() => db.bodyLogs.orderBy("day").toArray()) ?? [];
  const reviews = useLiveQuery(async () => ((await db.meta.get("fitReviews"))?.value as Review[] | undefined) ?? []) ?? [];
  const [day, setDay] = useState(today);
  const [form, setForm] = useState<Record<Field, string>>({ weight: "", waist: "", hips: "", chest: "", arm: "", thigh: "" });
  const [review, setReview] = useState<Review | null>(null);
  const [applied, setApplied] = useState<string[]>([]);
  const cur = logs.find((l) => l.day === day);

  useEffect(() => {
    setForm(Object.fromEntries(FIELDS.map((f) => [f, cur?.[f] ? String(cur[f]) : ""])) as Record<Field, string>);
  }, [day, cur?.weight, cur?.waist, cur?.hips, cur?.chest, cur?.arm, cur?.thigh]);

  const b = bmi(profile);
  const waists = logs.filter((l) => l.waist);
  const wh = whtr(waists[waists.length - 1]?.waist, profile.height);
  const weights = logs.filter((l) => l.weight);
  const latestW = weights[weights.length - 1]?.weight ?? profile.weight;
  const lastReview = reviews[reviews.length - 1];
  const due = !lastReview || diffDays(lastReview.date, today) >= 28;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const row: BodyLog = { day, weight: null, waist: null };
    for (const f of FIELDS) row[f] = Number(form[f]) || null;
    if (FIELDS.every((f) => !row[f])) return;
    await db.bodyLogs.put(row);
    if (row.weight && day >= (weights[weights.length - 1]?.day ?? "")) await db.meta.put({ key: "fitProfile", value: { ...profile, weight: row.weight } });
  }

  async function runCheckin() {
    const from = addDays(today, -30);
    const [workouts, foodLogs, custom, fitDays] = await Promise.all([
      db.workouts.toArray(),
      db.foodLogs.where("day").above(from).toArray(),
      db.customFoods.toArray(),
      db.fitDays.where("day").above(from).toArray(),
    ]);
    const byDay = new Map<string, typeof foodLogs>();
    for (const l of foodLogs) byDay.set(l.day, [...(byDay.get(l.day) ?? []), l]);
    const foodDays = [...byDay.entries()].map(([d, ls]) => {
      const v = totalsOf(ls, custom);
      return { day: d, protein: v.protein, kcal: v.kcal, iron: v.iron, calcium: v.calcium, fiber: v.fiber };
    });
    const r = monthlyReview({ today, profile, targets: tg, body: logs, workouts, foodDays, painDays: fitDays.filter((d) => d.pain.length).length });
    setReview(r);
    setApplied([]);
    await db.meta.put({ key: "fitReviews", value: [...reviews.filter((x) => x.date !== today), r] });
  }

  async function apply(id: string) {
    const a = review?.actions.find((x) => x.id === id);
    if (!a) return;
    const next = { ...profile, ...a.patch };
    await db.meta.put({ key: "fitProfile", value: next });
    await db.meta.put({ key: "fitPlan", value: buildWeek(next) });
    setApplied([...applied, id]);
  }

  const goalLeft = profile.goalWeight ? latestW - profile.goalWeight : null;
  const shown = review ?? (lastReview && !due ? lastReview : null);

  return (
    <div className="space-y-6">
      <section>
        <SectionTitle>{F.bodyStats}</SectionTitle>
        <div className="card grid grid-cols-2 gap-3">
          <Stat label={F.bmi} value={String(b.value)} sub={F.bmiBands[b.band]} />
          {/* Waist-to-height: the home measurement with the clearest published bands. */}
          <Stat label={F.whtr} value={wh ? wh.value.toFixed(2) : "—"} sub={wh ? F.whtrBands[wh.band] : F.whtrNone} />
          <Stat label={F.bmr} value={`${bmr(profile)} kcal`} />
          <Stat label={F.tdee} value={`${tdee(profile)} kcal`} />
          <Stat label={F.target} value={`${tg.kcal} kcal`} sub={goalsOf(profile).map((g) => F.goals[g]).join(" + ")} />
          <Stat label={F.proteinTarget} value={`${tg.protein} g`} />
          <Stat label={F.waterTarget} value={`${(tg.waterMl / 1000).toFixed(2).replace(/0$/, "")} L`} />
        </div>
        <p className="mt-2 px-1 text-[11px] text-faint">{F.bmiNote}</p>
        <p className="mt-1 px-1 text-[11px] text-faint">{F.whtrNote}</p>
        <div className="mt-1 px-1"><Sources list={SOURCES.plan} /></div>
      </section>

      <section className={`card space-y-3 ${due ? "border-accent/50" : ""}`}>
        <div className="flex items-start gap-3">
          <span className="icon-tile"><Icon name="calendar" size={18} /></span>
          <div className="min-w-0">
            <p className="font-semibold">{due ? F.checkinDue : F.checkin}</p>
            <p className="text-xs text-muted">{lastReview ? F.lastCheckin(shortDay(lastReview.date)) : F.checkinHint}</p>
          </div>
        </div>
        {due && <p className="text-sm text-muted">{F.checkinHint}</p>}
        <button className={due ? "btn w-full" : "btn btn-secondary w-full"} onClick={runCheckin}>{F.runCheckin}</button>
        {shown && (
          <div className="space-y-3 border-t border-line pt-3">
            <p className="eyebrow">{F.resultsTitle} · {shortDay(shown.from)} – {shortDay(shown.date)}</p>
            <p className="text-sm">{F.workoutsDone(shown.workouts, shown.planned)}</p>
            <ul className="space-y-2">
              {shown.findings.map((f, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                  <Icon
                    name={f.tone === "good" ? "check" : f.tone === "watch" ? "heart" : "sparkle"}
                    size={15}
                    className={`mt-1 shrink-0 ${f.tone === "good" ? "text-fertile" : f.tone === "watch" ? "text-period" : "text-accent"}`}
                  />
                  {f.text}
                </li>
              ))}
            </ul>
            {review?.actions.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 rounded-lg bg-accent-soft px-3 py-2.5">
                <span className="text-sm text-accent">{a.text}</span>
                <button className="btn h-8! shrink-0 px-3! text-xs" disabled={applied.includes(a.id)} onClick={() => apply(a.id)}>
                  {applied.includes(a.id) ? F.applied : F.applyChange}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <form onSubmit={save} className="card space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="section-title">{F.measure}</p>
          <DateField value={day} max={today} onChange={setDay} className="w-auto! shrink-0 px-3!" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {FIELDS.map((f) => (
            <label key={f} className="text-[11px] text-muted">
              {f === "weight" ? F.weight : F[f]}
              <input className="field mt-1" inputMode="decimal" value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value.replace(/[^\d.]/g, "") })} />
            </label>
          ))}
        </div>
        <button className="btn w-full">{F.save}</button>
      </form>

      <section>
        <SectionTitle meta={goalLeft !== null ? (goalLeft > 0 ? F.toGoal(goalLeft.toFixed(1)) : F.goalReached) : undefined}>{F.weightHistory}</SectionTitle>
        {weights.length === 0 ? (
          <p className="card text-sm text-muted">{F.noWeight}</p>
        ) : (
          <div className="card space-y-3">
            <Chart values={weights.slice(-20).map((l) => l.weight!)} labels={weights.slice(-20).map((l) => shortDay(l.day).slice(0, -5))} />
            {weights.length > 1 && <p className="text-xs text-muted">{F.sinceStart(((weights[weights.length - 1].weight ?? 0) - (weights[0].weight ?? 0)).toFixed(1).replace(/^(?!-)/, "+"))}</p>}
            <div className="divide-y divide-line border-t border-line">
              {[...logs].reverse().filter((l) => FIELDS.some((f) => l[f])).map((l, i, arr) => {
                const prev = arr.slice(i + 1).find((x) => x.weight)?.weight;
                const d = l.weight && prev ? l.weight - prev : null;
                return (
                  <div key={l.day} className="flex items-center gap-3 py-2.5">
                    <button onClick={() => setDay(l.day)} className="min-w-0 flex-1 text-left">
                      <span className="block text-sm font-medium">
                        {l.weight ? `${l.weight} kg` : "—"}
                        {d !== null && d !== 0 && <span className={`ml-2 text-xs ${d < 0 ? "text-fertile" : "text-period"}`}>{d > 0 ? "+" : ""}{d.toFixed(1)}</span>}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {shortDay(l.day)}
                        {FIELDS.filter((f) => f !== "weight" && l[f]).map((f) => ` · ${F[f as Exclude<Field, "weight">].replace(" (cm)", "")} ${l[f]}`).join("")}
                      </span>
                    </button>
                    <button onClick={() => confirm(F.confirmDelete) && db.bodyLogs.delete(l.day)} className="text-faint" aria-label={`${t.common.delete} ${l.day}`}>
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-lg bg-bg px-3 py-2.5">
      <p className="eyebrow text-[10px]!">{label}</p>
      <p className="mt-0.5 font-semibold">{value}</p>
      {sub && <p className="text-[11px] text-muted">{sub}</p>}
    </div>
  );
}
