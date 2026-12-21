"use client";

import { useEffect, useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type PeriodDay } from "@/lib/db";
import { diffDays, type Period } from "@/lib/cycle";
import { addDays, dayKey, fromKey, monthName, prettyDay, shortDay } from "@/lib/date";
import { cycleStats, cycleStatus } from "@/lib/cycle";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import PeriodForm from "@/components/PeriodForm";
import PeriodKit from "@/components/PeriodKit";
import { deletePeriod, emptyDay as empty, saveDay } from "@/lib/periodOps";
import { computeInsights, dismissInsight } from "@/lib/insights";
import ReminderSettings from "@/components/ReminderSettings";

const TABS = ["overview", "log", "skin", "kit", "history"] as const;
type Tab = (typeof TABS)[number];

const SYMPTOMS = ["cramps", "back", "legs", "headache", "acne", "bloating", "mood", "tired", "tender", "cravings"];

export default function CyclePage() {
  const { t } = useT();
  const C = t.cycle;
  const today = useToday();
  const days = useLiveQuery(() => db.periodDays.toArray());
  const [selected, setSelected] = useState<string | null>(null);
  const [ym, setYm] = useState<{ y: number; m: number } | null>(null);
  const [form, setForm] = useState<null | "new" | string>(null);
  const [dismissTick, setDismissTick] = useState(0); // "new" or the start date of the period being edited
  const [tab, setTabState] = useState<Tab>("overview");

  useEffect(() => {
    const saved = sessionStorage.getItem("sukhman-cycle-tab") as Tab | null;
    if (saved && TABS.includes(saved)) setTabState(saved);
  }, []);
  const setTab = (x: Tab) => {
    setTabState(x);
    sessionStorage.setItem("sukhman-cycle-tab", x);
  };

  useEffect(() => {
    if (today && !ym) {
      const d = fromKey(today);
      setYm({ y: d.getFullYear(), m: d.getMonth() });
      setSelected(today);
    }
  }, [today, ym]);

  const map = useMemo(() => new Map((days ?? []).map((d) => [d.day, d])), [days]);
  const stats = useMemo(() => cycleStats(days ?? [], today ?? "9999-12-31"), [days, today]);

  if (!today || !days || !ym || !selected) return null;
  const status = cycleStatus(stats, today);
  const inPeriod = (map.get(today)?.flow ?? 0) >= 2;

  let headline = C.empty;
  let sub = "";
  if (status.kind === "period") {
    headline = C.periodDay(status.day);
  } else if (status.kind === "next") {
    headline = C.nextIn(status.days);
    sub = C.expected(shortDay(status.date));
  } else if (status.kind === "late") {
    headline = C.late(status.days);
    sub = C.expected(shortDay(status.date));
  }

  const finished = stats.periods.filter((p) => p.end < today);
  const padCounts = finished.map((p) => padsIn(days, p)).filter((n) => n > 0).slice(-6);
  const avgPads = padCounts.length ? Math.round(padCounts.reduce((a, b) => a + b, 0) / padCounts.length) : 0;
  const soon = status.kind === "period" || status.kind === "late" || (status.kind === "next" && status.days <= 7);
  void dismissTick; // re-read dismissed insights after "Got it"
  const insights = computeInsights(days, stats, status, today, t.insights);
  const notes = days.filter((d) => d.note.trim()).sort((a, b) => b.day.localeCompare(a.day)).slice(0, 30);
  const jump = (d: string) => {
    if (!d) return;
    const x = fromKey(d);
    setYm({ y: x.getFullYear(), m: x.getMonth() });
    setSelected(d);
  };
  const openDay = (d: string) => {
    jump(d);
    setTab("log");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const offset = (new Date(ym.y, ym.m, 1).getDay() + 6) % 7;
  const count = new Date(ym.y, ym.m + 1, 0).getDate();
  const keys = Array.from({ length: count }, (_, i) => dayKey(new Date(ym.y, ym.m, i + 1)));
  const move = (n: number) => {
    const d = new Date(ym.y, ym.m + n, 1);
    setYm({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={C.eyebrow} title={C.title} subtitle={C.subtitle} />

      <section className="card space-y-4">
        <div>
          <p className={`text-xl font-semibold ${status.kind === "period" ? "text-period" : ""}`}>{headline}</p>
          {sub && <p className="mt-0.5 text-sm text-muted">{sub}</p>}
        </div>
        {!inPeriod && (
          <button
            className="btn w-full bg-period!"
            onClick={async () => {
              await saveDay({ ...(map.get(today) ?? empty(today)), flow: 3 });
              setSelected(today);
            }}
          >
            <Icon name="drop" size={16} /> {C.startedToday}
          </button>
        )}
        {form === "new" ? (
          <PeriodForm
            today={today}
            onDone={(start) => {
              setForm(null);
              jump(start);
            }}
          />
        ) : (
          <button className="btn btn-secondary w-full" onClick={() => setForm("new")}>
            <Icon name="calendar" size={16} /> {C.logPast}
          </button>
        )}
        <div className="grid grid-cols-3 divide-x divide-line rounded-lg border border-line">
          <MiniStat label={C.avgCycle} value={stats.hasCycleData ? C.days(stats.avgCycle) : "—"} />
          <MiniStat label={C.avgPeriod} value={stats.periods.length ? C.days(stats.avgPeriod) : "—"} />
          <MiniStat label={C.logged} value={String(stats.periods.length)} />
        </div>
      </section>

      <nav className="sticky top-0 z-20 -mx-4 bg-bg/95 px-4 py-2 backdrop-blur" aria-label={C.title}>
        <div role="tablist" className="flex rounded-xl border border-line bg-surface p-1">
          {TABS.map((x) => (
            <button
              key={x}
              role="tab"
              aria-selected={tab === x}
              onClick={() => setTab(x)}
              className={`relative flex-1 rounded-lg px-1 py-2 text-xs font-medium transition ${tab === x ? "bg-ink text-white" : "text-muted"}`}
            >
              {C.tabs[x]}
              {x === "overview" && insights.length > 0 && tab !== x && (
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-period" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {tab === "overview" && (
        <>
      {insights.length > 0 && (
        <section>
          <SectionTitle>{t.insights.title}</SectionTitle>
          <div className="space-y-2">
            {insights.map((x) => (
              <div key={x.id} className={`card p-3.5! ${x.kind === "doctor" ? "border-period/30" : ""}`}>
                <p className={`eyebrow flex items-center gap-1.5 ${x.kind === "doctor" ? "text-period" : x.kind === "food" ? "text-fertile" : ""}`}>
                  <Icon name={x.kind === "doctor" ? "heart" : x.kind === "food" ? "utensils" : "leaf"} size={13} />
                  {t.insights.kinds[x.kind]}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed">{x.text}</p>
                <button
                  className="mt-2 text-xs font-medium text-muted underline"
                  onClick={() => {
                    dismissInsight(stats.periods[stats.periods.length - 1].start, x.id);
                    setDismissTick((n) => n + 1);
                  }}
                >
                  {t.insights.dismiss}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="card">
        <div className="mb-3 flex items-center justify-between">
          <button onClick={() => move(-1)} className="grid h-8 w-8 place-items-center rounded-lg text-muted" aria-label="Previous month">
            <Icon name="chevron-left" size={18} />
          </button>
          <p className="text-sm font-semibold">{monthName(ym.m)} {ym.y}</p>
          <button onClick={() => move(1)} className="grid h-8 w-8 place-items-center rounded-lg text-muted" aria-label="Next month">
            <Icon name="chevron-right" size={18} />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-faint">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="pb-1">{d}</span>
          ))}
          {Array.from({ length: offset }, (_, i) => (
            <span key={`e${i}`} />
          ))}
          {keys.map((k, i) => {
            const entry = map.get(k);
            const flow = entry?.flow ?? 0;
            const future = k > today;
            const bleeding = flow >= 2;
            const predicted = !bleeding && stats.predicted.has(k);
            const fertile = !bleeding && !predicted && stats.fertile.has(k);
            const marker = !bleeding && (flow === 1 || (entry?.symptoms.length ?? 0) > 0 || !!entry?.note);
            return (
              <button
                key={k}
                disabled={future}
                onClick={() => openDay(k)}
                className={[
                  "relative aspect-square rounded-md text-xs transition disabled:cursor-default",
                  bleeding ? (flow >= 4 ? "bg-period text-white" : flow === 3 ? "bg-period/80 text-white" : "bg-period/55 text-white") : "",
                  predicted ? "border border-dashed border-period text-period" : "",
                  fertile ? "bg-fertile-soft text-fertile" : "",
                  !bleeding && !predicted && !fertile ? (future ? "text-faint" : "bg-bg text-ink") : "",
                  k === selected ? "ring-2 ring-ink ring-offset-1" : "",
                  k === today ? "font-bold" : "",
                ].join(" ")}
              >
                {i + 1}
                {marker && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-period" />}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
          <Legend className="bg-period" label={C.legendPeriod} />
          <Legend className="border border-dashed border-period" label={C.legendPredicted} />
          <Legend className="bg-fertile-soft border border-fertile/40" label={C.legendFertile} />
        </div>
      </section>
        </>
      )}

      {tab === "log" && (
        <>
      <div className="card flex items-center gap-2 p-2!">
        <button onClick={() => jump(addDays(selected, -1))} className="grid h-9 w-9 place-items-center rounded-lg text-muted" aria-label="Previous day">
          <Icon name="chevron-left" size={18} />
        </button>
        <label className="relative flex-1 text-center">
          <span className="block text-sm font-semibold">{prettyDay(selected, t.weekdays)}</span>
          <span className="block text-[11px] text-muted">{selected === today ? C.todayLabel : C.changeDate}</span>
          <input
            type="date"
            aria-label={C.changeDate}
            className="absolute inset-0 opacity-0"
            value={selected}
            max={today}
            onChange={(e) => e.target.value && e.target.value <= today && jump(e.target.value)}
          />
        </label>
        <button
          onClick={() => jump(addDays(selected, 1))}
          disabled={selected >= today}
          className="grid h-9 w-9 place-items-center rounded-lg text-muted disabled:opacity-30"
          aria-label="Next day"
        >
          <Icon name="chevron-right" size={18} />
        </button>
      </div>
      <DayEditor key={selected} day={selected} entry={map.get(selected) ?? empty(selected)} />

      {notes.length > 0 && (
        <section>
          <SectionTitle>{t.feel.history}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {notes.map((n) => (
              <button key={n.day} onClick={() => openDay(n.day)} className="block w-full px-4 py-3 text-left">
                <span className="block text-xs font-medium text-muted">{shortDay(n.day)}</span>
                <span className="mt-0.5 block whitespace-pre-line text-sm">{n.note}</span>
              </button>
            ))}
          </div>
        </section>
      )}

        </>
      )}

      {tab === "kit" && (
        <>
          <PeriodKit avgPads={avgPads} soon={soon} />
          <ReminderSettings />
        </>
      )}

      {tab === "skin" && <PimpleSection today={today} selected={selected} periods={stats.periods} />}

      {tab === "history" && stats.periods.length === 0 && (
        <p className="card text-center text-sm text-muted">{C.noHistory}</p>
      )}

      {tab === "history" && stats.periods.length > 0 && (
        <section>
          <SectionTitle>{C.history}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {stats.periods
              .map((p, i) => ({ p, cycle: stats.cycleLengths[i] }))
              .reverse()
              .map(({ p, cycle }) =>
                form === p.start ? (
                  <div key={p.start} className="p-3">
                    <PeriodForm
                      today={today}
                      initial={p}
                      onDone={(start) => {
                        setForm(null);
                        jump(start);
                      }}
                    />
                  </div>
                ) : (
                  <div key={p.start} className="flex items-center gap-2 px-4 py-3">
                    <button onClick={() => openDay(p.start)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-period" />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{shortDay(p.start)}</span>
                        <span className="block text-xs text-muted">
                          {C.historyRow(p.length, cycle)}
                          {padsIn(days, p) > 0 && ` · ${C.padsTotal(padsIn(days, p))}`}
                        </span>
                      </span>
                    </button>
                    <button onClick={() => setForm(p.start)} className="grid h-8 w-8 place-items-center rounded-lg text-muted" aria-label={C.editPeriod}>
                      <Icon name="edit" size={16} />
                    </button>
                    <button onClick={() => confirm(C.confirmDeletePeriod) && deletePeriod(p)} className="grid h-8 w-8 place-items-center rounded-lg text-faint" aria-label={C.deletePeriod}>
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                ),
              )}
          </div>
        </section>
      )}

      <p className="flex gap-2 px-1 text-[11px] leading-relaxed text-faint">
        <Icon name="lock" size={12} className="mt-0.5 shrink-0" />
        {C.disclaimer}
      </p>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 px-3 py-2.5">
      <p className="eyebrow truncate text-[10px]">{label}</p>
      <p className="mt-0.5 truncate text-sm font-semibold">{value}</p>
    </div>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-3 w-3 rounded-sm ${className}`} />
      {label}
    </span>
  );
}

function DayEditor({ entry }: { day: string; entry: PeriodDay }) {
  const { t } = useT();
  const C = t.cycle;
  const [note, setNote] = useState(entry.note);
  const update = (patch: Partial<PeriodDay>) => saveDay({ ...entry, ...patch });
  const toggle = (s: string) => update({ symptoms: entry.symptoms.includes(s) ? entry.symptoms.filter((x) => x !== s) : [...entry.symptoms, s] });

  return (
    <section>
      <div className="card space-y-5">
        <div>
          <p className="mb-2 text-sm text-muted">{C.flow}</p>
          <div className="grid grid-cols-5 overflow-hidden rounded-lg border border-line">
            {C.flows.map((label, i) => (
              <button
                key={label}
                onClick={() => update({ flow: i })}
                className={`border-r border-line py-2.5 text-[12px] last:border-r-0 transition ${entry.flow === i ? (i >= 2 ? "bg-period text-white" : "bg-ink text-white") : "text-muted"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">{C.pads}</p>
          <div className="flex items-center overflow-hidden rounded-lg border border-line">
            <button onClick={() => update({ pads: Math.max(0, (entry.pads ?? 0) - 1) })} className="grid h-9 w-10 place-items-center text-lg text-muted" aria-label="-">−</button>
            <span className="w-10 text-center font-semibold">{entry.pads ?? 0}</span>
            <button onClick={() => update({ pads: (entry.pads ?? 0) + 1 })} className="grid h-9 w-10 place-items-center text-lg text-muted" aria-label="+">+</button>
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm text-muted">{C.symptoms}</p>
          <div className="flex flex-wrap gap-1.5">
            {SYMPTOMS.map((s) => {
              const on = entry.symptoms.includes(s);
              return (
                <button key={s} onClick={() => toggle(s)} className={`rounded-lg border px-3 py-1.5 text-sm transition ${on ? "border-period bg-period-soft text-period" : "border-line text-muted"}`}>
                  {C.symptomList[s]}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm text-muted">{t.feel.label}</p>
        <textarea
          className="field min-h-24 resize-none leading-relaxed"
          placeholder={t.feel.placeholder}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={() => note !== entry.note && update({ note })}
        />
        </div>
      </div>
    </section>
  );
}

function padsIn(days: PeriodDay[], p: Period) {
  return days.filter((d) => d.day >= p.start && d.day <= p.end).reduce((sum, d) => sum + (d.pads ?? 0), 0);
}

const AREAS = ["chin", "jaw", "forehead", "ears", "cheeks", "nose", "other"];

function cycleDayOf(date: string, periods: Period[]): number | null {
  const prev = [...periods].reverse().find((p) => p.start <= date);
  if (!prev) return null;
  const n = diffDays(prev.start, date) + 1;
  return n <= 60 ? n : null;
}

function PimpleSection({ today, selected, periods }: { today: string; selected: string; periods: Period[] }) {
  const { t } = useT();
  const P = t.pimples;
  const pimples = useLiveQuery(() => db.pimples.orderBy("start").reverse().toArray());
  const [area, setArea] = useState("chin");
  const [date, setDate] = useState(selected);
  useEffect(() => setDate(selected), [selected]);
  if (!pimples) return null;

  const active = pimples.filter((p) => !p.end);
  const healed = pimples.filter((p) => p.end);
  const avgHeal = healed.length ? Math.round(healed.reduce((a, p) => a + diffDays(p.start, p.end!), 0) / healed.length) : null;
  const counts = new Map<string, number>();
  pimples.forEach((p) => counts.set(p.area, (counts.get(p.area) ?? 0) + 1));
  const topArea = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  let withNext = 0;
  let before = 0;
  for (const p of pimples) {
    const next = periods.find((x) => x.start > p.start);
    if (!next) continue;
    withNext++;
    if (diffDays(p.start, next.start) <= 7) before++;
  }
  const insights = [
    avgHeal !== null ? P.avgHeal(avgHeal) : null,
    pimples.length >= 3 && topArea ? P.common(P.areas[topArea]) : null,
    withNext >= 3 ? P.beforePeriod(before, withNext) : null,
  ].filter(Boolean) as string[];

  async function add() {
    await db.pimples.add({ area, start: date, end: null, note: "", createdAt: Date.now() });
  }
  async function remove(id: number) {
    if (confirm(P.confirmDelete)) await db.pimples.delete(id);
  }
  const ctx = (d: string) => {
    const n = cycleDayOf(d, periods);
    return n ? ` · ${P.cycleDay(n)}` : "";
  };

  return (
    <section>
      <SectionTitle>{P.title}</SectionTitle>
      <div className="card space-y-4">
        <div>
          <p className="mb-2 text-sm text-muted">{P.where}</p>
          <div className="flex flex-wrap gap-1.5">
            {AREAS.map((a) => (
              <button key={a} onClick={() => setArea(a)} className={`rounded-lg border px-3 py-1.5 text-sm transition ${area === a ? "border-ink bg-ink text-white" : "border-line text-muted"}`}>
                {P.areas[a]}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-end gap-2">
          <label className="flex-1 text-xs text-muted">
            {P.date}
            <input type="date" className="field mt-1" value={date} max={today} onChange={(e) => e.target.value && e.target.value <= today && setDate(e.target.value)} />
          </label>
          <button className="btn shrink-0" onClick={add}>
            <Icon name="plus" size={16} /> {P.add}
          </button>
        </div>

        {insights.length > 0 && (
          <div className="space-y-1 rounded-lg bg-bg px-3 py-2.5 text-xs text-muted">
            {insights.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        )}

        <div>
          <p className="eyebrow mb-1">{P.active}</p>
          {active.length === 0 && <p className="py-2 text-sm text-faint">{P.none}</p>}
          <div className="divide-y divide-line">
            {active.map((p) => (
              <div key={p.id} className="flex items-center gap-3 py-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-period" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{P.areas[p.area] ?? p.area}</p>
                  <p className="truncate text-xs text-muted">{P.since(shortDay(p.start), diffDays(p.start, today) + 1)}{ctx(p.start)}</p>
                </div>
                <button className="btn btn-secondary h-8! px-3! text-xs!" onClick={() => db.pimples.update(p.id!, { end: today < p.start ? p.start : today })}>
                  <Icon name="check" size={14} /> {P.healedBtn}
                </button>
                <button onClick={() => remove(p.id!)} className="text-faint" aria-label="Delete">
                  <Icon name="trash" size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {healed.length > 0 && (
          <div>
            <p className="eyebrow mb-1">{P.healed}</p>
            <div className="divide-y divide-line">
              {healed.slice(0, 12).map((p) => (
                <div key={p.id} className="flex items-center gap-3 py-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-fertile" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">{P.areas[p.area] ?? p.area}</p>
                    <p className="truncate text-xs text-muted">
                      {shortDay(p.start)} → {shortDay(p.end!)} · {P.took(Math.max(1, diffDays(p.start, p.end!)))}{ctx(p.start)}
                    </p>
                  </div>
                  <button onClick={() => remove(p.id!)} className="text-faint" aria-label="Delete">
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
