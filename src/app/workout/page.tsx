"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Routine, type Workout } from "@/lib/db";
import { addDays, fromKey, monthName, shortDay } from "@/lib/date";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import {
  STARTER_ROUTINES,
  UNKNOWN,
  entryText,
  exerciseMap,
  sessionValue,
  startPlanned,
  startWorkout,
  valueText,
  weekDays,
  weekStart,
  workoutKinds,
  type ExInfo,
  type HistoryKind,
} from "@/lib/workout";
import ConsultCard from "@/components/fit/ConsultCard";
import WeekCard from "@/components/fit/WeekCard";
import TestCard from "@/components/fit/TestCard";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import ExercisePicker from "@/components/workout/ExercisePicker";
import { Filter, TabBar } from "@/components/trip/ui";
import { useFit, patchFitDay } from "@/components/fit/useFit";
import FoodTab, { useDayTotals } from "@/components/fit/food";
import RecoveryTab from "@/components/fit/RecoveryTab";
import BodyTab from "@/components/fit/body";
import { LIB, allowed, buildWeek, burned, dose, exKey, goalsOf, phaseExercises, planMinutes, type DayPlan, type FitProfile, type PlanItem } from "@/lib/fit/plan";
import { LIBRARY, type Pain } from "@/lib/fit/exercises";
import { SOURCES } from "@/lib/fit/sources";
import Sources from "@/components/fit/Sources";
import { ENERGIES, FUELS, SLEEPS, SORES, WHENS, type Check, type When } from "@/lib/fit/trainer";

type Tab = "today" | "plan" | "exercises" | "food" | "body" | "rest" | "history";
const TABS: Tab[] = ["today", "plan", "exercises", "food", "body", "rest", "history"];

export default function WorkoutPage() {
  const { t } = useT();
  const W = t.workout;
  const F = t.fit;
  const today = useToday();
  const [tab, setTabState] = useState<Tab>("today");
  const workouts = useLiveQuery(() => db.workouts.toArray());
  const custom = useLiveQuery(() => db.exercises.toArray());
  const map = useMemo(() => exerciseMap(custom ?? []), [custom]);
  const fit = useFit(today);

  useEffect(() => {
    const s = sessionStorage.getItem("sukhman-workout-tab") as Tab | null;
    if (s && TABS.includes(s)) setTabState(s);
  }, []);
  const setTab = (x: Tab) => {
    setTabState(x);
    sessionStorage.setItem("sukhman-workout-tab", x);
  };

  if (!today || !workouts || !custom || !fit.ready) return null;
  const needsProfile = (!fit.profile || !fit.plan) && tab !== "exercises" && tab !== "history";

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={W.eyebrow}
        title={W.title}
        subtitle={W.subtitle}
        action={
          fit.profile ? (
            <Link href="/workout/setup" className="btn btn-secondary h-9! shrink-0 px-3!" aria-label={F.editProfile}>
              <Icon name="settings" size={16} />
            </Link>
          ) : undefined
        }
      />
      <TabBar value={tab} onChange={setTab} tabs={TABS.map((x) => [x, F.tabs[x]] as [Tab, string])} />
      {needsProfile && (
        <section className="card flex flex-col items-center gap-3 py-8 text-center">
          <span className="icon-tile h-12! w-12!"><Icon name="dumbbell" size={22} /></span>
          <p className="font-semibold">{F.noProfile}</p>
          <p className="max-w-72 text-sm text-muted">{F.noProfileHint}</p>
          <Link href="/workout/setup" className="btn">{F.setupStart}</Link>
        </section>
      )}
      {!needsProfile && tab === "today" && (
        <>
          <TodayTab today={today} workouts={workouts} map={map} fit={fit} />
          <TestCard today={today} onlyIfDue />
        </>
      )}
      {!needsProfile && tab === "plan" && <PlanTab today={today} fit={fit} map={map} />}
      {tab === "exercises" && <LibraryTab profile={fit.profile} />}
      {!needsProfile && tab === "food" && <FoodTab today={today} profile={fit.profile!} targets={fit.targets!} phase={fit.phase!} />}
      {!needsProfile && tab === "body" && <BodyTab today={today} profile={fit.profile!} targets={fit.targets!} />}
      {tab === "rest" && <RecoveryTab today={today} workouts={workouts} />}
      {tab === "history" && (
        <>
          {fit.ready && fit.profile && <WeekCard workouts={workouts} today={today} planned={fit.profile.days} />}
          <TestCard today={today} />
          <HistoryTab workouts={workouts} map={map} />
          <ProgressTab today={today} workouts={workouts} map={map} />
        </>
      )}
    </div>
  );
}

type Fit = Extract<ReturnType<typeof useFit>, { ready: true }>;

function PlanList({ day, compact }: { day: DayPlan; compact?: boolean }) {
  const { t } = useT();
  const F = t.fit;
  const group = (title: string, items: PlanItem[]) =>
    items.length > 0 && (
      <div>
        <p className="eyebrow mb-1 text-[10px]!">{title}</p>
        <ul className="divide-y divide-line">
          {items.map((it, i) => {
            const e = LIB.get(it.key);
            return (
              <li key={it.key + i}>
                <Link href={`/workout/exercise?key=${it.key}`} className="flex items-center gap-3 py-2">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{e?.name ?? it.key}</span>
                    {!compact && e && <span className="block truncate text-[11px] text-muted">{e.muscles.join(", ")}</span>}
                  </span>
                  <span className="shrink-0 text-right text-xs text-muted">
                    {it.sets > 1 ? F.setsReps(it.sets, it.reps) : it.reps}
                    {it.rest > 0 && !compact ? <span className="block text-[10px] text-faint">{F.restS(it.rest)}</span> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  return (
    <div className="space-y-3">
      {group(F.warmup, day.warmup)}
      {group(F.main, day.main)}
      {group(F.cooldown, day.cooldown)}
    </div>
  );
}

function TodayTab({ today, workouts, map, fit }: { today: string; workouts: Workout[]; map: Map<string, ExInfo>; fit: Fit }) {
  const { t } = useT();
  const W = t.workout;
  const F = t.fit;
  const router = useRouter();
  const routines = useLiveQuery(() => db.routines.toArray()) ?? [];
  const totals = useDayTotals(today);
  const profile = fit.profile!;
  const day = fit.todayPlan!;
  const goal = profile.days;
  const days = weekDays(today);
  const doneDays = new Set(workouts.map((w) => w.day));
  const weekCount = days.filter((d) => doneDays.has(d)).length;
  const todays = workouts.filter((w) => w.day === today).sort((a, b) => a.createdAt - b.createdAt);
  const mins = planMinutes(day);
  const met = day.main.length ? day.main.reduce((a, i) => a + (LIB.get(i.key)?.met ?? 4), 0) / day.main.length : 3;
  const phase = fit.phase;
  const go = async (title: string, exs: string[]) => router.push(`/workout/session?id=${await startWorkout(today, title, exs, map)}`);
  const goPlan = async () =>
    router.push(`/workout/session?id=${await startPlanned(today, F.dayTypes[day.type], [...day.main], map)}`);
  const tg = fit.targets!;
  const PAINS: Pain[] = ["knees", "back", "shoulders", "wrists", "neck"];

  return (
    <div className="space-y-5">
      {(phase === "period" || phase === "pre" || phase === "post") && (
        <section className={`card space-y-2 ${phase === "post" ? "border-fertile/30" : "border-period/30 bg-period-soft/30"}`}>
          <p className={`flex items-center gap-2 font-semibold ${phase === "post" ? "text-fertile" : "text-period"}`}>
            <Icon name={phase === "post" ? "sparkle" : "drop"} size={16} /> {F.phase[phase]}
          </p>
          <p className="text-sm leading-relaxed">{F.phaseNote[phase]}</p>
          <p className="text-xs text-muted">{F.phaseFood[phase]}</p>
          {phase !== "post" && day.type !== "rest" && (
            <button className="btn btn-secondary h-9! w-full text-xs" onClick={() => patchFitDay(today, { phaseNormal: !fit.fitDay.phaseNormal })}>
              {fit.fitDay.phaseNormal ? F.useGentle : F.useNormal}
            </button>
          )}
          <Sources list={SOURCES.cycle} />
        </section>
      )}

      <ConsultCard profile={profile} />

      {day.type !== "rest" && <TrainerCard today={today} fit={fit} />}

      <section className="card space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{F.todayWorkout}</p>
            <p className="mt-1 font-serif text-2xl font-semibold">{day.type === "rest" ? F.restDay : F.dayTypes[day.type]}</p>
            {day.type !== "rest" && <p className="text-xs text-muted">{F.about(mins, burned(met, profile.weight, mins))}</p>}
          </div>
        </div>
        {day.type === "rest" && <p className="text-sm text-muted">{F.restHint}</p>}
        <PlanList day={day} compact />
        {day.main.length > 0 && (
          <button className="btn w-full" onClick={goPlan}>
            <Icon name="activity" size={16} /> {F.startPlan}
          </button>
        )}
      </section>

      <section className="space-y-2">
        <p className="px-1 text-sm font-medium">{F.painToday}</p>
        <div className="flex flex-wrap gap-1.5">
          {PAINS.map((p) => {
            const on = fit.fitDay.pain.includes(p);
            return (
              <button
                key={p}
                aria-pressed={on}
                onClick={() => patchFitDay(today, { pain: on ? fit.fitDay.pain.filter((x) => x !== p) : [...fit.fitDay.pain, p] })}
                className={`rounded-full border px-3 py-1 text-xs ${on ? "border-period bg-period text-white" : "border-line bg-surface text-muted"}`}
              >
                {F.pain[p]}
              </button>
            );
          })}
        </div>
        {fit.fitDay.pain.length > 0 && <p className="px-1 text-xs text-muted">{F.painTodayHint}</p>}
      </section>

      <section className="card space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">{W.thisWeek(weekCount, goal)}</p>
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {days.map((d, i) => (
            <div key={d} className="space-y-1">
              <span className="text-[10px] text-faint">{"MTWTFSS"[i]}</span>
              <span className={`mx-auto grid h-8 w-8 place-items-center rounded-full text-xs ${doneDays.has(d) ? "bg-accent text-white" : d === today ? "border border-ink" : fit.plan?.days[i]?.type === "rest" ? "text-faint" : "bg-bg text-muted"}`}>
                {doneDays.has(d) ? <Icon name="check" size={14} strokeWidth={2.4} /> : fromKey(d).getDate()}
              </span>
            </div>
          ))}
        </div>
      </section>

      {totals && (
        <section className="card grid grid-cols-3 divide-x divide-line p-0!">
          {[
            [F.kcal, `${Math.round(totals.kcal)}`, `/ ${tg.kcal}`],
            [F.protein, `${Math.round(totals.protein)} g`, `/ ${tg.protein} g`],
            [F.water, `${fit.fitDay.water}`, `/ ${Math.round(tg.waterMl / 250)}`],
          ].map(([l, v, s]) => (
            <div key={l} className="px-3 py-3">
              <p className="eyebrow text-[10px]!">{l}</p>
              <p className="mt-1 font-semibold">{v} <span className="text-xs font-normal text-muted">{s}</span></p>
            </div>
          ))}
        </section>
      )}

      {todays.length > 0 && (
        <section>
          <SectionTitle>{W.todayDone}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {todays.map((w) => (
              <WorkoutRow key={w.id} w={w} map={map} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-2.5">
        <SectionTitle>{W.startFrom}</SectionTitle>
        <div className="card divide-y divide-line p-0!">
          <button onClick={() => go("", [])} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <span className="flex-1 text-sm font-medium">{W.startEmpty}</span>
            <Icon name="plus" size={16} className="text-faint" />
          </button>
          {routines.map((r) => (
            <button key={r.id} onClick={() => go(r.name, r.exs)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{r.name}</span>
                <span className="block text-xs text-muted">{W.exercisesN(r.exs.length)}</span>
              </span>
              <Icon name="chevron-right" size={16} className="text-faint" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function Pick<T extends string>({ label, value, options, names, onChange, col }: { label: string; value: T | null; options: T[]; names: Record<string, string>; onChange: (v: T) => void; col?: boolean }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">{label}</p>
      <div className={col ? "grid gap-1.5" : "flex flex-wrap gap-1.5"}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`rounded-full border px-3 py-1.5 text-xs ${col ? "rounded-xl text-left" : ""} ${value === o ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink"}`}
          >
            {names[o]}
          </button>
        ))}
      </div>
    </div>
  );
}

function TrainerCard({ today, fit }: { today: string; fit: Fit }) {
  const { t } = useT();
  const R = t.fit.tr;
  const [edit, setEdit] = useState(false);
  const cur = fit.check;
  const hour = new Date().getHours();
  const guess: When = hour < 11 ? "morning" : hour < 16 ? "afternoon" : hour < 20 ? "evening" : "night";
  const [a, setA] = useState<Partial<Check>>(cur ?? { when: guess });
  const done = a.when && a.fuel && a.sleep && a.energy && a.sore;

  if (cur && !edit && fit.coach) {
    const c = fit.coach;
    const tone = c.level < 0 ? "border-fertile/30" : c.level > 0 ? "border-accent/40" : "";
    return (
      <section className={`card space-y-3 ${tone}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{R.says}</p>
            <p className="mt-1 font-serif text-xl font-semibold">{R.level[String(c.level)]}</p>
            <p className="text-xs text-muted">{R.levelSub[String(c.level)]}</p>
          </div>
          <button onClick={() => { setA(cur); setEdit(true); }} className="shrink-0 text-xs font-medium text-accent">{R.change}</button>
        </div>
        <ul className="space-y-2 border-t border-line pt-3">
          {c.notes.map((n) => (
            <li key={n} className="flex gap-2 text-sm leading-relaxed">
              <Icon name="sparkle" size={14} className="mt-1 shrink-0 text-accent" />
              <span>{n === "bestTime" && c.best ? R.bestTime(R.when[c.best]) : R.notes[n]}</span>
            </li>
          ))}
        </ul>
        <div className="space-y-1.5 rounded-xl bg-bg p-3 text-xs leading-relaxed">
          <p>{R.pre[c.pre]}</p>
          <p>{R.post[c.post]}</p>
        </div>
        <Sources list={SOURCES.trainer} />
      </section>
    );
  }

  return (
    <section className="card space-y-4">
      <div>
        <p className="eyebrow">{R.title}</p>
        <p className="mt-1 text-sm text-muted">{R.sub}</p>
      </div>
      <Pick label={R.qWhen} value={a.when ?? null} options={WHENS} names={R.when} onChange={(v) => setA({ ...a, when: v })} />
      <Pick label={R.qFuel} value={a.fuel ?? null} options={FUELS} names={R.fuel} onChange={(v) => setA({ ...a, fuel: v })} col />
      <Pick label={R.qSleep} value={a.sleep ?? null} options={SLEEPS} names={R.sleep} onChange={(v) => setA({ ...a, sleep: v })} />
      <Pick label={R.qEnergy} value={a.energy ?? null} options={ENERGIES} names={R.energy} onChange={(v) => setA({ ...a, energy: v })} />
      <Pick label={R.qSore} value={a.sore ?? null} options={SORES} names={R.sore} onChange={(v) => setA({ ...a, sore: v })} />
      <button
        className="btn w-full"
        disabled={!done}
        onClick={async () => {
          await patchFitDay(today, { check: { ...(a as Check), at: Date.now() } });
          setEdit(false);
        }}
      >
        <Icon name="check" size={16} /> {R.go}
      </button>
    </section>
  );
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function PlanTab({ today, fit, map }: { today: string; fit: Fit; map: Map<string, ExInfo> }) {
  const { t } = useT();
  const F = t.fit;
  const profile = fit.profile!;
  const plan = fit.plan;
  const [open, setOpen] = useState<number>(fit.weekday);
  const [guide, setGuide] = useState(false);

  async function rebuild() {
    await db.meta.put({ key: "fitPlan", value: buildWeek(profile) });
  }
  async function swap(d: number, idx: number) {
    if (!plan) return;
    const day = plan.days[d];
    const cur = LIB.get(day.main[idx].key)!;
    const used = new Set(day.main.map((i) => i.key));
    const alts = LIBRARY.filter((e) => e.pattern === cur.pattern && allowed(e, profile) && !used.has(exKey(e.name)));
    if (!alts.length) return;
    const pick = alts[Math.floor(Math.random() * alts.length)];
    const main = day.main.map((it, i) => (i === idx ? { ...it, key: exKey(pick.name), ...dose(pick, profile) } : it));
    const days = plan.days.map((x, i) => (i === d ? { ...x, main } : x));
    await db.meta.put({ key: "fitPlan", value: { ...plan, days } });
  }

  return (
    <div className="space-y-5">
      <section className="card space-y-1.5">
        <p className="text-sm font-semibold">{goalsOf(profile).map((g) => F.goals[g]).join(" + ")} · {F.levels[profile.level - 1]}</p>
        <p className="text-xs text-muted">
          {profile.days} × {F.dur(profile.minutes)} · {profile.equip.length ? profile.equip.map((q) => F.equip[q]).join(", ") : F.noEquip}
          {profile.pain.length ? ` · ${F.qPain} ${profile.pain.map((p) => F.pain[p]).join(", ")}` : ""}
        </p>
        <Link href="/workout/setup" className="inline-block pt-1 text-xs font-medium text-accent">{F.editProfile}</Link>
      </section>

      <section>
        <SectionTitle>{F.weekPlan}</SectionTitle>
        <div className="space-y-2">
          {plan?.days.map((d, i) => {
            const isToday = i === fit.weekday;
            const shown = isToday && fit.todayPlan ? fit.todayPlan : d;
            return (
              <div key={i} className={`card p-0! ${isToday ? "border-ink/30" : ""}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                  <span className="w-9 text-xs font-semibold text-muted">{WEEKDAYS[i]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">
                      {F.dayTypes[shown.type]}
                      {isToday && <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-[10px] text-white">{F.todayTag}</span>}
                    </span>
                    {shown.type !== "rest" && <span className="block text-xs text-muted">{t.workout.exercisesN(shown.main.length)} · ~{planMinutes(shown)} min</span>}
                  </span>
                  <Icon name="chevron-right" size={16} className={`text-faint transition ${open === i ? "rotate-90" : ""}`} />
                </button>
                {open === i && (
                  <div className="space-y-3 border-t border-line px-4 py-3">
                    {shown.type === "rest" ? <p className="text-sm text-muted">{F.restHint}</p> : null}
                    <PlanList day={shown} />
                    {!isToday && d.main.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 border-t border-line pt-3">
                        {d.main.map((it, idx) => (
                          <button key={idx} onClick={() => swap(i, idx)} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
                            {F.swap}: {LIB.get(it.key)?.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <button className="btn btn-secondary mt-3 w-full" onClick={rebuild}>
          <Icon name="refresh" size={16} /> {F.newPlan}
        </button>
        <p className="mt-1.5 px-1 text-[11px] text-faint">{F.newPlanHint}</p>
      </section>

      <section className="card space-y-3">
        <button onClick={() => setGuide(!guide)} className="flex w-full items-center justify-between text-left">
          <span>
            <span className="block font-semibold">{F.cycleGuide}</span>
            <span className="block text-xs text-muted">{F.cycleGuideSub}</span>
          </span>
          <Icon name="chevron-right" size={16} className={`text-faint transition ${guide ? "rotate-90" : ""}`} />
        </button>
        {guide &&
          (["period", "pre", "post"] as const).map((ph) => (
            <div key={ph} className="space-y-2 border-t border-line pt-3">
              <p className={`text-sm font-semibold ${ph === "post" ? "text-fertile" : "text-period"}`}>{F.phaseShort[ph]}</p>
              <p className="text-xs leading-relaxed text-muted">{F.phaseShortNote[ph]}</p>
              <div className="flex flex-wrap gap-1.5">
                {phaseExercises(ph, profile).map((k) => (
                  <Link key={k} href={`/workout/exercise?key=${k}`} className="rounded-full border border-line px-2.5 py-1 text-[11px]">
                    {LIB.get(k)?.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
      </section>

      <section>
        <SectionTitle>{F.routines}</SectionTitle>
        <RoutinesTab today={today} map={map} />
      </section>
    </div>
  );
}

const PARTS = ["all", "glutes", "legs", "thighs", "calves", "core", "obliques", "back", "chest", "shoulders", "arms", "full", "cardio", "mobility"] as const;

function LibraryTab({ profile }: { profile: FitProfile | null }) {
  const { t } = useT();
  const F = t.fit;
  const [part, setPart] = useState<(typeof PARTS)[number]>("all");
  const [q, setQ] = useState("");
  const [mine, setMine] = useState(!!profile);
  const s = q.trim().toLowerCase();
  const list = LIBRARY.filter(
    (e) =>
      (part === "all" || e.part === part) &&
      (!s || e.name.toLowerCase().includes(s) || e.muscles.some((m) => m.toLowerCase().includes(s))) &&
      (!mine || !profile || allowed(e, { ...profile, level: 3 })),
  );
  return (
    <div className="space-y-4">
      <input className="field" placeholder={F.search} aria-label={F.search} value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4">
        {PARTS.map((p) => (
          <button key={p} onClick={() => setPart(p)} className={`shrink-0 rounded-full border px-3 py-1.5 text-xs ${part === p ? "border-ink bg-ink text-white" : "border-line bg-surface text-muted"}`}>
            {F.parts[p]}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-muted">{F.results(list.length)}</span>
        {profile && (
          <label className="flex items-center gap-2 text-xs text-muted">
            <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} className="accent-[var(--color-ink)]" /> {F.onlyMine}
          </label>
        )}
      </div>
      <div className="card divide-y divide-line p-0!">
        {list.map((e) => (
          <Link key={e.name} href={`/workout/exercise?key=${exKey(e.name)}`} className="flex items-center gap-3 px-4 py-3">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{e.name}</span>
              <span className="block truncate text-xs text-muted">{e.muscles.join(", ")} · {e.equip.length ? e.equip.map((x) => F.equip[x]).join(", ") : F.noEquip}</span>
            </span>
            <span className="shrink-0 rounded-full bg-bg px-2 py-0.5 text-[10px] text-muted">{F.levels[e.level - 1]}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function WorkoutRow({ w, map }: { w: Workout; map: Map<string, ExInfo> }) {
  const { t } = useT();
  const W = t.workout;
  const names = w.entries.map((e) => (map.get(e.ex) ?? UNKNOWN).name).join(", ");
  return (
    <Link href={`/workout/session?id=${w.id}`} className="flex items-center gap-3 px-4 py-3">
      <span className="icon-tile h-9! w-9!"><Icon name="dumbbell" size={16} /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{w.title || W.workoutTitle}</span>
        <span className="block truncate text-xs text-muted">
          {W.summary(w.entries.length, w.minutes ?? 0)}
          {w.feel !== null ? ` · ${W.feels[w.feel]}` : ""}
          {names ? ` · ${names}` : ""}
        </span>
      </span>
      <Icon name="chevron-right" size={16} className="text-faint" />
    </Link>
  );
}

function RoutinesTab({ today, map }: { today: string; map: Map<string, ExInfo> }) {
  const { t } = useT();
  const W = t.workout;
  const router = useRouter();
  const routines = useLiveQuery(() => db.routines.toArray());
  const [editing, setEditing] = useState<Routine | "new" | null>(null);
  if (!routines) return null;

  return (
    <div className="space-y-4">
      {editing ? (
        <RoutineEditor routine={editing === "new" ? null : editing} map={map} onDone={() => setEditing(null)} />
      ) : (
        <button className="btn w-full" onClick={() => setEditing("new")}>
          <Icon name="plus" size={16} /> {W.newRoutine}
        </button>
      )}

      {routines.length === 0 && !editing && (
        <div className="card flex flex-col items-center gap-3 py-8 text-center">
          <span className="icon-tile"><Icon name="dumbbell" size={20} /></span>
          <p className="font-medium">{W.noRoutines}</p>
          <p className="max-w-64 text-sm text-muted">{W.noRoutinesHint}</p>
          <button
            className="btn btn-secondary"
            onClick={() => db.routines.bulkAdd(STARTER_ROUTINES.map((r, i) => ({ ...r, createdAt: Date.now() + i })))}
          >
            {W.addStarters}
          </button>
        </div>
      )}

      {routines.map((r) => (
        <section key={r.id} className="card space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-semibold">{r.name}</p>
              <p className="text-xs text-muted">{W.exercisesN(r.exs.length)}</p>
            </div>
            <button onClick={() => setEditing(r)} className="grid h-8 w-8 place-items-center rounded-lg text-muted" aria-label={`${t.common.edit} ${r.name}`}>
              <Icon name="edit" size={16} />
            </button>
          </div>
          <ol className="space-y-1 text-sm text-muted">
            {r.exs.map((ex, i) => (
              <li key={ex + i} className="flex gap-2">
                <span className="w-4 text-faint">{i + 1}</span>
                {(map.get(ex) ?? UNKNOWN).name}
              </li>
            ))}
          </ol>
          <button className="btn w-full" onClick={async () => router.push(`/workout/session?id=${await startWorkout(today, r.name, r.exs, map)}`)}>
            {W.start}
          </button>
        </section>
      ))}
    </div>
  );
}

function RoutineEditor({ routine, map, onDone }: { routine: Routine | null; map: Map<string, ExInfo>; onDone: () => void }) {
  const { t } = useT();
  const W = t.workout;
  const [name, setName] = useState(routine?.name ?? "");
  const [exs, setExs] = useState<string[]>(routine?.exs ?? []);
  const [picking, setPicking] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !exs.length) return;
    if (routine) await db.routines.update(routine.id!, { name: name.trim(), exs });
    else await db.routines.add({ name: name.trim(), exs, createdAt: Date.now() });
    onDone();
  }

  return (
    <form onSubmit={save} className="card space-y-3">
      <p className="section-title">{routine ? t.common.edit : W.newRoutine}</p>
      <input className="field" placeholder={W.routineName} aria-label={W.routineName} value={name} onChange={(e) => setName(e.target.value)} autoFocus={!routine} />
      {exs.length > 0 && (
        <ol className="divide-y divide-line rounded-lg border border-line">
          {exs.map((ex, i) => (
            <li key={ex} className="flex items-center gap-2 px-3 py-2 text-sm">
              <span className="w-4 text-faint">{i + 1}</span>
              <span className="flex-1">{(map.get(ex) ?? UNKNOWN).name}</span>
              <button type="button" onClick={() => setExs(exs.filter((x) => x !== ex))} className="text-faint" aria-label={`${W.removeExercise} ${(map.get(ex) ?? UNKNOWN).name}`}>
                <Icon name="x" size={15} />
              </button>
            </li>
          ))}
        </ol>
      )}
      <button type="button" className="btn btn-secondary w-full" onClick={() => setPicking(true)}>
        <Icon name="plus" size={16} /> {W.addExercise}
      </button>
      <div className="flex gap-2">
        <button className="btn flex-1" disabled={!name.trim() || !exs.length}>{t.common.save}</button>
        <button type="button" className="btn btn-secondary" onClick={onDone}>{t.common.cancel}</button>
      </div>
      {routine && (
        <button
          type="button"
          onClick={async () => {
            if (!confirm(W.confirmDeleteRoutine)) return;
            await db.routines.delete(routine.id!);
            onDone();
          }}
          className="mx-auto flex items-center gap-1.5 text-xs text-danger"
        >
          <Icon name="trash" size={14} /> {W.deleteRoutine}
        </button>
      )}
      {picking && (
        <ExercisePicker
          multi
          map={map}
          selected={exs}
          onPick={(k) => setExs((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]))}
          onClose={() => setPicking(false)}
        />
      )}
    </form>
  );
}

function HistoryTab({ workouts, map }: { workouts: Workout[]; map: Map<string, ExInfo> }) {
  const { t } = useT();
  const W = t.workout;
  const [show, setShow] = useState<"all" | HistoryKind>("all");
  const list = [...workouts]
    .filter((w) => show === "all" || workoutKinds(w, map).has(show))
    .sort((a, b) => b.day.localeCompare(a.day) || b.createdAt - a.createdAt);
  const months = new Map<string, Workout[]>();
  for (const w of list) {
    const k = w.day.slice(0, 7);
    if (!months.has(k)) months.set(k, []);
    months.get(k)!.push(w);
  }
  return (
    <div className="space-y-4">
      <Filter
        value={show}
        onChange={setShow}
        options={[
          ["all", W.cats.all],
          ["strength", "Strength"],
          ["cardio", W.cats.cardio],
          ["yoga", "Yoga"],
        ]}
      />
      {list.length === 0 && <p className="card text-center text-sm text-muted">{W.noHistory}</p>}
      {[...months.entries()].map(([m, ws]) => (
        <section key={m}>
          <SectionTitle meta={String(ws.length)}>{monthName(Number(m.slice(5)) - 1)} {m.slice(0, 4)}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {ws.map((w) => (
              <div key={w.id}>
                <p className="px-4 pt-2.5 text-[11px] font-medium tracking-wide text-muted uppercase">{shortDay(w.day)}</p>
                <WorkoutRow w={w} map={map} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Bars({ values, labels, goal, format }: { values: number[]; labels: string[]; goal?: number; format?: (v: number) => string }) {
  const max = Math.max(goal ?? 0, ...values, 1);
  return (
    <div className="relative">
      {goal ? <div className="absolute inset-x-0 border-t border-dashed border-accent/60" style={{ bottom: `${(goal / max) * 6 + 1.25}rem` }} /> : null}
      <div className="flex h-32 items-end justify-center gap-1.5">
        {values.map((v, i) => (
          <div key={i} className="flex max-w-12 flex-1 flex-col items-center gap-1">
            <span className="text-[10px] text-muted">{v ? (format ? format(v) : v) : ""}</span>
            <div className="w-full rounded-t-md bg-accent/80" style={{ height: `${(v / max) * 6}rem`, minHeight: v ? 3 : 0 }} />
            <span className="h-3 text-[9px] text-faint">{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressTab({ today, workouts, map }: { today: string; workouts: Workout[]; map: Map<string, ExInfo> }) {
  const { t } = useT();
  const W = t.workout;
  const goal = useLiveQuery(async () => ((await db.meta.get("workoutGoal"))?.value as number | undefined) ?? 3) ?? 3;
  const month = today.slice(0, 7);
  const inMonth = workouts.filter((w) => w.day.startsWith(month));
  const minutes = inMonth.reduce((a, w) => a + (w.minutes ?? 0), 0);
  const active = new Set(inMonth.map((w) => w.day)).size;

  const thisWeek = weekStart(today);
  const weeks = Array.from({ length: 8 }, (_, i) => addDays(thisWeek, -7 * (7 - i)));
  const weekCounts = weeks.map((s) => new Set(workouts.filter((w) => w.day >= s && w.day < addDays(s, 7)).map((w) => w.day)).size);

  const used = [...new Set(workouts.flatMap((w) => w.entries.map((e) => e.ex)))].map((k) => map.get(k) ?? { ...UNKNOWN, key: k });
  const [ex, setEx] = useState<string>("");
  const chosen = ex || used[0]?.key || "";
  const info = map.get(chosen) ?? UNKNOWN;
  const sessions = workouts
    .filter((w) => w.entries.some((e) => e.ex === chosen))
    .sort((a, b) => a.day.localeCompare(b.day))
    .map((w) => ({ day: w.day, sets: w.entries.find((e) => e.ex === chosen)!.sets }))
    .filter((s) => sessionValue(info.kind, s.sets) > 0);
  const recent = sessions.slice(-10);
  const best = sessions.reduce((a, s) => Math.max(a, sessionValue(info.kind, s.sets)), 0);
  const allSets = sessions.flatMap((s) => s.sets);

  return (
    <div className="space-y-6">
      <section>
        <SectionTitle>{W.month}</SectionTitle>
        <div className="card grid grid-cols-3 divide-x divide-line p-0!">
          {[
            [W.workouts, inMonth.length],
            [W.minutes, minutes],
            [W.activeDays, active],
          ].map(([l, v]) => (
            <div key={String(l)} className="px-3 py-3.5">
              <p className="eyebrow text-[10px]!">{l}</p>
              <p className="mt-1 text-xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle meta={W.goalN(goal)}>{W.weeks}</SectionTitle>
        <div className="card">
          <Bars values={weekCounts} labels={weeks.map((s) => String(fromKey(s).getDate()))} goal={goal} />
        </div>
      </section>

      <section>
        <SectionTitle>{W.exerciseProgress}</SectionTitle>
        {used.length === 0 ? (
          <p className="card text-center text-sm text-muted">{W.noProgress}</p>
        ) : (
          <div className="card space-y-4">
            <select className="field" value={chosen} onChange={(e) => setEx(e.target.value)} aria-label={W.pickExercise}>
              {used.map((u) => (
                <option key={u.key} value={u.key}>{u.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-bg px-3 py-2.5">
                <p className="eyebrow text-[10px]!">{W.best}</p>
                <p className="mt-0.5 font-semibold">{best ? valueText(info.kind, best, allSets) : "—"}</p>
              </div>
              <div className="rounded-lg bg-bg px-3 py-2.5">
                <p className="eyebrow text-[10px]!">{W.sessions}</p>
                <p className="mt-0.5 font-semibold">{sessions.length}</p>
              </div>
            </div>
            {recent.length > 0 && (
              <Bars
                values={recent.map((s) => sessionValue(info.kind, s.sets))}
                labels={recent.map((s) => shortDay(s.day).slice(0, -5))}
                format={(v) => valueText(info.kind, v, allSets).replace(/ (kg|reps|km|min)$/, "")}
              />
            )}
            {recent.length > 0 && <p className="text-xs text-muted">{W.lastTime(entryText(info.kind, recent[recent.length - 1].sets))}</p>}
          </div>
        )}
      </section>

    </div>
  );
}
