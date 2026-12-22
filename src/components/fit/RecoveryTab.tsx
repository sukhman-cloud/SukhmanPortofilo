"use client";

import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Workout } from "@/lib/db";
import { useT } from "@/lib/i18n";
import { RECOVERY_RULES, SLEEP_RULES, deloadDue, hoursBetween, muscleBoard, sleepStats, type RecRule, type SleepLog } from "@/lib/fit/recovery";
import { SOURCES } from "@/lib/fit/sources";
import Sources from "@/components/fit/Sources";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

const STATE_STYLE = { recovering: "bg-period-soft text-period", ready: "bg-fertile-soft text-fertile", fresh: "bg-bg text-muted" } as const;
const STRENGTH_STYLE: Record<RecRule["strength"], string> = { strong: "bg-fertile-soft text-fertile", mixed: "bg-accent-soft text-accent", weak: "bg-bg text-muted" };

export default function RecoveryTab({ today, workouts }: { today: string; workouts: Workout[] }) {
  const { t } = useT();
  const R = t.fit.rec;
  const logs = useLiveQuery(() => db.sleepLogs.toArray()) ?? [];
  const todays = logs.find((l) => l.day === today) ?? null;
  const [bed, setBed] = useState(todays?.bed ?? "23:00");
  const [wake, setWake] = useState(todays?.wake ?? "07:00");
  const [quality, setQuality] = useState<number>(todays?.quality ?? 3);
  const [saved, setSaved] = useState(false);
  const [openRule, setOpenRule] = useState<string | null>(null);

  const hours = hoursBetween(bed, wake);
  const st = sleepStats(logs, today);
  const board = muscleBoard(workouts, today);
  const dl = deloadDue(workouts, today);

  async function save() {
    const h = hoursBetween(bed, wake);
    if (h === null) return;
    const row: SleepLog = { day: today, bed, wake, hours: h, quality: quality as SleepLog["quality"] };
    await db.sleepLogs.put(row);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-5">
      {/* ---------------------------------------------------------- last night */}
      <section>
        <SectionTitle>{R.lastNight}</SectionTitle>
        <div className="card space-y-3">
          <div className="flex gap-3">
            <label className="flex-1">
              <span className="eyebrow text-[10px]!">{R.bed}</span>
              <input type="time" className="field mt-1" value={bed} onChange={(e) => setBed(e.target.value)} />
            </label>
            <label className="flex-1">
              <span className="eyebrow text-[10px]!">{R.wake}</span>
              <input type="time" className="field mt-1" value={wake} onChange={(e) => setWake(e.target.value)} />
            </label>
          </div>
          {hours !== null && (
            <p className="text-sm">
              <span className="text-2xl font-semibold">{hours}</span> <span className="text-muted">{R.hours}</span>
              <span className="ml-2 rounded-full bg-bg px-2 py-0.5 text-[11px] text-muted">{R.band[hours < 6 ? "short" : hours < 7 ? "ok" : hours <= 9 ? "good" : "long"]}</span>
            </p>
          )}
          <div>
            <p className="eyebrow text-[10px]!">{R.quality}</p>
            <div className="mt-1.5 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((q) => (
                <button key={q} onClick={() => setQuality(q)} aria-label={`${R.quality} ${q}`} className={`h-9 flex-1 rounded-lg border text-sm ${quality === q ? "border-accent bg-accent-soft text-accent" : "border-line"}`}>
                  {q}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-faint">{R.qualityHint}</p>
          </div>
          <button className="btn w-full" onClick={save}>{saved ? R.savedMsg : R.save}</button>
        </div>
      </section>

      {/* ---------------------------------------------------------- this week */}
      <section>
        <SectionTitle meta={st.nights ? R.nights(st.nights) : undefined}>{R.week}</SectionTitle>
        <div className="card space-y-2">
          {st.avg === null ? (
            <p className="text-sm text-muted">{R.noSleep}</p>
          ) : (
            <>
              <p className="text-sm">
                <span className="text-2xl font-semibold">{st.avg}</span> <span className="text-muted">{R.avgHours}</span>
              </p>
              <p className="text-sm leading-relaxed text-muted">{R.enough(st.enough, st.nights)}</p>
              {st.avgQuality !== null && <p className="text-sm text-muted">{R.avgQuality(st.avgQuality)}</p>}
              <p className="rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">{R.verdict[st.band!]}</p>
            </>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------- muscles */}
      <section>
        <SectionTitle>{R.board}</SectionTitle>
        <div className="card space-y-2.5">
          <p className="text-xs leading-relaxed text-muted">{R.boardSub}</p>
          <div className="divide-y divide-line">
            {board.map((m) => (
              <div key={m.part} className="flex items-center gap-3 py-2">
                <span className="flex-1 text-sm font-medium capitalize">{t.fit.parts[m.part] ?? m.part}</span>
                <span className="text-xs text-muted">{m.lastDay ? R.daysAgo(m.daysAgo!) : R.notYet}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${STATE_STYLE[m.state]}`}>{R.state[m.state]}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-faint">{R.boardNote}</p>
        </div>
      </section>

      {/* ---------------------------------------------------------- deload */}
      {dl.due && (
        <section className="card space-y-2 border-accent/40">
          <p className="flex items-center gap-2 text-sm font-semibold text-accent">
            <Icon name="leaf" size={15} /> {R.deload.title}
          </p>
          <p className="text-sm leading-relaxed">{dl.reason === "streak" ? R.deload.streak(dl.weeks) : R.deload.stall}</p>
          <p className="text-sm leading-relaxed text-muted">{R.deload.how}</p>
          <p className="rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">{R.deload.honest}</p>
        </section>
      )}

      {/* ---------------------------------------------------------- rules */}
      {[{ title: R.sleepRules, list: SLEEP_RULES }, { title: R.recRules, list: RECOVERY_RULES }].map(({ title, list }) => (
        <section key={title}>
          <SectionTitle>{title}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {list.map((r) => {
              const on = openRule === r.key;
              return (
                <div key={r.key} className="px-4">
                  <button onClick={() => setOpenRule(on ? null : r.key)} className="flex w-full items-center gap-2 py-3 text-left">
                    <span className="flex-1 text-sm font-medium">{r.title}</span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${STRENGTH_STYLE[r.strength]}`}>{R.strength[r.strength]}</span>
                    <Icon name={on ? "chevron-up" : "chevron-down"} size={15} className="shrink-0 text-faint" />
                  </button>
                  {on && (
                    <div className="space-y-1.5 pb-3">
                      <p className="text-sm leading-relaxed text-muted">{r.body}</p>
                      <p className="text-[11px] text-faint">{r.source}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <div className="px-1"><Sources list={SOURCES.recovery} /></div>
    </div>
  );
}

