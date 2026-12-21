"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { DEFAULT_PROFILE, buildWeek, goalsOf, type FitProfile, type Focus, type Goal } from "@/lib/fit/plan";
import type { Equip, Pain } from "@/lib/fit/exercises";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";

const MINUTES = [15, 20, 30, 45, 60, 90, 120];
const GOALS: Goal[] = ["lose", "tone", "strength", "flex", "healthy"];
const EQUIP: Equip[] = ["mat", "dumbbells", "band", "chair", "stairs", "rope", "kettlebell", "wall"];
const FOCUS: Focus[] = ["glutes", "legs", "core", "arms", "back", "full"];
const PAINS: Pain[] = ["knees", "back", "shoulders", "wrists", "neck"];

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm ${on ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink"}`}
    >
      {children}
    </button>
  );
}

function Q({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="card space-y-3">
      <div>
        <p className="font-semibold">{title}</p>
        {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export default function SetupPage() {
  const { t } = useT();
  const F = t.fit;
  const router = useRouter();
  const today = useToday();
  const [p, setP] = useState<FitProfile | null>(null);
  const [customMin, setCustomMin] = useState(false);

  useEffect(() => {
    db.meta.get("fitProfile").then((m) => {
      const v: FitProfile = { ...DEFAULT_PROFILE, ...((m?.value as FitProfile) ?? {}) };
      setP({ ...v, goals: goalsOf(v) });
      setCustomMin(!MINUTES.includes(v.minutes));
    });
  }, []);
  if (!p || !today) return null;
  const goals = p.goals ?? [p.goal];
  const setGoals = (g: Goal[]) => setP({ ...p, goals: g, goal: g[0] ?? p.goal });

  const set = (patch: Partial<FitProfile>) => setP({ ...p, ...patch });
  const toggle = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
  const num = (v: string) => Number(v.replace(/[^\d.]/g, "")) || 0;
  const valid = p.age >= 12 && p.age <= 90 && p.height >= 120 && p.height <= 220 && p.weight >= 30 && p.weight <= 200 && goals.length > 0 && p.minutes >= 10 && p.minutes <= 180;

  async function save() {
    if (!p || !valid) return;
    await db.meta.bulkPut([
      { key: "fitProfile", value: p },
      { key: "fitPlan", value: buildWeek(p) },
    ]);
    const cur = await db.bodyLogs.get(today!);
    await db.bodyLogs.put({ waist: null, ...(cur ?? {}), day: today!, weight: p.weight });
    router.push("/workout");
  }

  return (
    <div className="space-y-4">
      <Link href="/workout" className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {t.workout.title}</Link>
      <PageHeader title={F.setupTitle} subtitle={F.setupSub} />

      <section className="card grid grid-cols-3 gap-2">
        {([
          ["age", F.age],
          ["height", F.height],
          ["weight", F.weight],
        ] as const).map(([k, label]) => (
          <label key={k} className="text-xs text-muted">
            {label}
            <input className="field mt-1" inputMode="decimal" value={p[k] || ""} onChange={(e) => set({ [k]: num(e.target.value) })} />
          </label>
        ))}
        <label className="col-span-3 text-xs text-muted">
          {F.goalWeight}
          <input className="field mt-1" inputMode="decimal" value={p.goalWeight ?? ""} onChange={(e) => set({ goalWeight: num(e.target.value) || null })} />
        </label>
      </section>

      <Q title={F.qGoal} hint={F.goalsHint}>
        <div className="flex flex-wrap gap-2">
          {GOALS.map((g) => {
            const on = goals.includes(g);
            return (
              <Chip key={g} on={on} onClick={() => setGoals(on ? goals.filter((x) => x !== g) : [...goals, g])}>
                {F.goals[g]}
                {on && goals[0] === g && goals.length > 1 ? <span className="ml-1.5 rounded-full bg-white/20 px-1.5 text-[10px]">{F.mainTag}</span> : null}
              </Chip>
            );
          })}
        </div>
      </Q>

      <Q title={F.qLevel}>
        <div className="space-y-2">
          {([1, 2, 3] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={p.level === l}
              onClick={() => set({ level: l })}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left ${p.level === l ? "border-ink bg-ink text-white" : "border-line"}`}
            >
              <span className="text-sm font-medium">{F.levels[l - 1]}</span>
              <span className={`text-xs ${p.level === l ? "text-white/70" : "text-muted"}`}>{F.levelHints[l - 1]}</span>
            </button>
          ))}
        </div>
      </Q>

      <Q title={F.qDays}>
        <div className="flex gap-2">
          {[2, 3, 4, 5, 6].map((d) => (
            <Chip key={d} on={p.days === d} onClick={() => set({ days: d })}>{d}</Chip>
          ))}
        </div>
      </Q>

      <Q title={F.qMinutes}>
        <div className="flex flex-wrap gap-2">
          {MINUTES.map((m) => (
            <Chip key={m} on={!customMin && p.minutes === m} onClick={() => { setCustomMin(false); set({ minutes: m }); }}>{F.dur(m)}</Chip>
          ))}
          <Chip on={customMin} onClick={() => setCustomMin(true)}>{F.custom}</Chip>
        </div>
        {customMin && (
          <div className="flex items-center justify-between rounded-xl border border-line px-2 py-2">
            <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-lg" aria-label={F.less} onClick={() => set({ minutes: Math.max(10, p.minutes - 5) })}>−</button>
            <span className="font-serif text-2xl font-semibold" aria-live="polite">{F.dur(p.minutes)}</span>
            <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-lg" aria-label={F.more} onClick={() => set({ minutes: Math.min(180, p.minutes + 5) })}>+</button>
          </div>
        )}
      </Q>

      <Q title={F.qEquip}>
        <div className="flex flex-wrap gap-2">
          {EQUIP.map((q) => (
            <Chip key={q} on={p.equip.includes(q)} onClick={() => set({ equip: toggle(p.equip, q) })}>{F.equip[q]}</Chip>
          ))}
        </div>
      </Q>

      <Q title={F.qFocus}>
        <div className="flex flex-wrap gap-2">
          {FOCUS.map((f) => (
            <Chip key={f} on={p.focus.includes(f)} onClick={() => set({ focus: toggle(p.focus, f) })}>{F.focus[f]}</Chip>
          ))}
        </div>
      </Q>

      <Q title={F.qPain}>
        <div className="flex flex-wrap gap-2">
          <Chip on={p.pain.length === 0} onClick={() => set({ pain: [] })}>{F.noPain}</Chip>
          {PAINS.map((x) => (
            <Chip key={x} on={p.pain.includes(x)} onClick={() => set({ pain: toggle(p.pain, x) })}>{F.pain[x]}</Chip>
          ))}
        </div>
      </Q>

      <Q title={F.qActivity}>
        <div className="flex flex-wrap gap-2">
          {(["sitting", "light", "active"] as const).map((a) => (
            <Chip key={a} on={p.activity === a} onClick={() => set({ activity: a })}>{F.activity[a]}</Chip>
          ))}
        </div>
      </Q>

      <Q title={F.qDiet}>
        <div className="flex flex-wrap gap-2">
          {(["veg", "egg", "nonveg"] as const).map((d) => (
            <Chip key={d} on={p.diet === d} onClick={() => set({ diet: d })}>{F.diet[d]}</Chip>
          ))}
        </div>
        <label className="flex items-center gap-2.5 pt-1 text-sm">
          <input type="checkbox" checked={p.pcos} onChange={(e) => set({ pcos: e.target.checked })} className="h-4 w-4 accent-[var(--color-ink)]" />
          {F.pcos}
        </label>
        {p.pcos && <p className="text-xs text-muted">{F.pcosNote}</p>}
      </Q>

      <button className="btn w-full" disabled={!valid} onClick={save}>
        <Icon name="check" size={16} /> {F.saveBuild}
      </button>
    </div>
  );
}
