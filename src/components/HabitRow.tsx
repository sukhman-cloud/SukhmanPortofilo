"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Habit } from "@/lib/db";
import { addDays, dayKey, fromKey, habitChain, monthName } from "@/lib/date";
import HabitPlan, { planLine } from "./HabitPlan";
import Icon from "./Icon";
import { useT } from "@/lib/i18n";

export default function HabitRow({ habit, today, expandable = false }: { habit: Habit; today: string; expandable?: boolean }) {
  const { t } = useT();
  const id = habit.id!;
  const logs = useLiveQuery(() => db.habitLogs.where("habitId").equals(id).toArray(), [id]);
  const days = useMemo(() => new Set((logs ?? []).map((l) => l.day)), [logs]);
  const [open, setOpen] = useState(false);
  const done = days.has(today);
  const chain = habitChain(days, today);
  const last7 = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const weekCount = last7.filter((d) => days.has(d)).length;
  const target = habit.target ?? 7;
  const weekMet = weekCount >= target;
  const plan = planLine(habit, t.habit);

  async function toggle(day: string) {
    if (day > today) return;
    if (days.has(day)) await db.habitLogs.delete([id, day]);
    else {
      await db.habitLogs.put({ habitId: id, day });
      navigator.vibrate?.(10);
    }
  }

  async function remove() {
    if (!confirm(t.habit.confirmDelete(habit.name))) return;
    await db.transaction("rw", db.habits, db.habitLogs, async () => {
      await db.habitLogs.where("habitId").equals(id).delete();
      await db.habits.delete(id);
    });
  }

  return (
    <div className="card p-3.5!">
      <div className="flex items-center gap-3">
        <span className="icon-tile">
          <Icon name={habit.emoji} size={18} />
        </span>
        <button onClick={() => expandable && setOpen(!open)} className="min-w-0 flex-1 text-left">
          <span className="block truncate font-medium">{habit.name}</span>
          <span className="mt-0.5 block text-xs text-muted">
            {/* Never a zero: a paused habit shows everything she has already done. */}
            {chain.lifetime === 0
              ? t.habit.startStreak
              : chain.paused
                ? t.habit.doneTimes(chain.lifetime)
                : t.habit.streak(chain.count)}
            {" · "}
            <span className={weekMet ? "text-accent" : ""}>{t.habit.weekOf(weekCount, target)}</span>
          </span>
        </button>
        <button
          onClick={() => toggle(today)}
          aria-label={done ? "Untick" : "Tick"}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border transition ${done ? "border-accent bg-accent text-white" : "border-line text-faint/50 hover:text-faint"}`}
        >
          <Icon name="check" size={18} strokeWidth={2.2} />
        </button>
      </div>
      <div className="mt-3 flex gap-1">
        {last7.map((d) => (
          <span
            key={d}
            className={`h-1 flex-1 rounded-full ${
              days.has(d) ? "bg-accent" : chain.graceDays.includes(d) ? "bg-accent/30" : "bg-line"
            }`}
          />
        ))}
      </div>
      {/* One miss is carried, not punished. Two in a row only ever offers to move the time. */}
      {/* Her own plan sentence, so the cue is what she sees — not just the habit name. */}
      {plan && <p className="mt-2 text-[11px] text-faint">{plan}</p>}
      {chain.grace > 0 && !chain.paused && <p className="mt-2 text-[11px] text-muted">{t.habit.carried}</p>}
      {chain.paused && chain.lifetime > 0 && <p className="mt-2 text-[11px] text-muted">{t.habit.pausedHint}</p>}
      {open && (
        <div className="mt-4 border-t border-line pt-4">
          <MonthCalendar days={days} today={today} onToggle={toggle} />
          <HabitPlan habit={habit} />
          <div className="mt-4 border-t border-line pt-4">
            <p className="text-xs font-medium">{t.habit.weekGoal}</p>
            <p className="mt-0.5 text-[11px] text-muted">{t.habit.weekGoalHint}</p>
            <div className="mt-2 flex gap-1.5">
              {[3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  onClick={() => db.habits.update(id, { target: n })}
                  className={`h-10 flex-1 rounded-lg border text-sm transition ${target === n ? "border-accent bg-accent-soft font-semibold text-ink" : "border-line text-muted"}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <button onClick={remove} className="mt-4 inline-flex items-center gap-1.5 text-xs text-danger">
            <Icon name="trash" size={14} /> {t.habit.delete}
          </button>
        </div>
      )}
    </div>
  );
}

function MonthCalendar({ days, today, onToggle }: { days: Set<string>; today: string; onToggle: (d: string) => void }) {
  const { t: tr } = useT();
  const t = fromKey(today);
  const [ym, setYm] = useState({ y: t.getFullYear(), m: t.getMonth() });
  const offset = (new Date(ym.y, ym.m, 1).getDay() + 6) % 7;
  const count = new Date(ym.y, ym.m + 1, 0).getDate();
  const keys = Array.from({ length: count }, (_, i) => dayKey(new Date(ym.y, ym.m, i + 1)));
  const doneCount = keys.filter((k) => days.has(k)).length;
  const move = (n: number) => {
    const d = new Date(ym.y, ym.m + n, 1);
    setYm({ y: d.getFullYear(), m: d.getMonth() });
  };
  const isCurrentMonth = ym.y === t.getFullYear() && ym.m === t.getMonth();

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button onClick={() => move(-1)} className="grid h-8 w-8 place-items-center rounded-lg text-muted" aria-label="Pichhla mahina">
          <Icon name="chevron-left" size={18} />
        </button>
        <div className="text-center">
          <div className="text-sm font-semibold">{monthName(ym.m)} {ym.y}</div>
          <div className="text-xs text-muted">{tr.habit.daysDone(doneCount)}</div>
        </div>
        <button onClick={() => move(1)} disabled={isCurrentMonth} className="grid h-8 w-8 place-items-center rounded-lg text-muted disabled:opacity-30" aria-label="Agla mahina">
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
          const future = k > today;
          const on = days.has(k);
          return (
            <button
              key={k}
              disabled={future}
              onClick={() => onToggle(k)}
              className={`aspect-square rounded-md text-xs transition ${on ? "bg-accent text-white" : future ? "text-line" : "bg-bg text-ink"} ${k === today ? "ring-1 ring-ink" : ""}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted">{tr.habit.calendarHint}</p>
    </div>
  );
}
