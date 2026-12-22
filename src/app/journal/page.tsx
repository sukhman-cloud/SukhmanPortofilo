"use client";

import { useEffect, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, emptyJournal, type JournalEntry } from "@/lib/db";
import { addDays, prettyDay, shortDay } from "@/lib/date";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import DateField from "@/components/DateField";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";

function hasContent(e: JournalEntry) {
  return e.mood !== null || e.night.trim() || e.tasks.some((t) => t.trim()) || e.gratitude.some((g) => g.trim());
}

export default function JournalPage() {
  const { t } = useT();
  const today = useToday();
  const [day, setDay] = useState<string | null>(null);
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const history = useLiveQuery(() => db.journal.orderBy("day").reverse().limit(60).toArray());

  useEffect(() => {
    if (today && !day) setDay(today);
  }, [today, day]);

  useEffect(() => {
    if (!day) return;
    let alive = true;
    db.journal.get(day).then((e) => alive && setEntry(e ?? emptyJournal(day)));
    return () => {
      alive = false;
    };
  }, [day]);

  function update(patch: Partial<JournalEntry>) {
    if (!entry) return;
    const next = { ...entry, ...patch, updatedAt: Date.now() };
    setEntry(next);
    void db.journal.put(next);
  }

  const setAt = <T,>(arr: T[], i: number, v: T) => arr.map((x, j) => (j === i ? v : x));

  if (!today || !day || !entry || entry.day !== day) return null;
  const isToday = day === today;
  const past = (history ?? []).filter(hasContent);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={t.journal.eyebrow} title={isToday ? t.journal.today : shortDay(day)} subtitle={prettyDay(day, t.weekdays)} />

      <div className="flex items-center gap-2">
        <button onClick={() => setDay(addDays(day, -1))} className="btn btn-secondary w-11 px-0!" aria-label="Pichhla din">
          <Icon name="chevron-left" size={18} />
        </button>
        {/* Chrome shows a native date box in ITS language — 12/22/2026 for an Indian user.
            So we draw our own label and keep the real input on top, invisible but tappable. */}
        <DateField value={day} max={today} onChange={setDay} className="flex-1" />
        <button onClick={() => setDay(addDays(day, 1))} disabled={isToday} className="btn btn-secondary w-11 px-0!" aria-label="Agla din">
          <Icon name="chevron-right" size={18} />
        </button>
      </div>

      <section>
        <SectionTitle meta={<Icon name="sun" size={16} />}>{t.journal.morning}</SectionTitle>
        <div className="card space-y-5">
          <div>
            <p className="mb-2 text-sm text-muted">{t.journal.mood}</p>
            <div className="grid grid-cols-5 overflow-hidden rounded-lg border border-line">
              {t.journal.moods.map((label, i) => {
                const value = i + 1;
                return (
                  <button
                    key={value}
                    onClick={() => update({ mood: entry.mood === value ? null : value })}
                    className={`border-r border-line px-1 py-2 text-[11px] leading-tight last:border-r-0 transition ${entry.mood === value ? "bg-ink text-white" : "text-muted"}`}
                  >
                    <span className="block text-base font-semibold">{value}</span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted">{t.journal.top3}</p>
            {entry.tasks.map((task, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <button
                  onClick={() => update({ tasksDone: setAt(entry.tasksDone, i, !entry.tasksDone[i]) })}
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border transition ${entry.tasksDone[i] ? "border-accent bg-accent text-white" : "border-line text-transparent"}`}
                  aria-label="Kam poora"
                >
                  <Icon name="check" size={14} strokeWidth={2.4} />
                </button>
                <input
                  className={`field py-2! ${entry.tasksDone[i] ? "text-muted line-through" : ""}`}
                  placeholder={t.journal.task(i + 1)}
                  value={task}
                  onChange={(e) => update({ tasks: setAt(entry.tasks, i, e.target.value) })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionTitle meta={<Icon name="moon" size={16} />}>{t.journal.evening}</SectionTitle>
        <div className="card space-y-5">
          <div>
            <p className="mb-2 text-sm text-muted">{t.journal.howWasDay}</p>
            <textarea
              className="field min-h-28 resize-none leading-relaxed"
              placeholder={t.journal.nightPlaceholder}
              value={entry.night}
              onChange={(e) => update({ night: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted">{t.journal.grateful}</p>
            {entry.gratitude.map((g, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span className="w-6 shrink-0 text-center text-sm font-semibold text-accent">{i + 1}</span>
                <input className="field py-2!" value={g} onChange={(e) => update({ gratitude: setAt(entry.gratitude, i, e.target.value) })} />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-2 flex items-center justify-end gap-1 text-[11px] text-faint">
          <Icon name="lock" size={12} /> {t.journal.autosave}
        </p>
      </section>

      {past.length > 0 && (
        <section>
          <SectionTitle meta={`${past.length}`}>{t.journal.past}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {past.map((h) => (
              <button
                key={h.day}
                onClick={() => {
                  setDay(h.day);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left ${h.day === day ? "bg-accent-soft/60" : ""}`}
              >
                <span className="w-14 shrink-0 text-sm font-medium">{shortDay(h.day).replace(/ \d{4}$/, "")}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-muted">{h.gratitude.find((g) => g.trim()) || h.night || h.tasks.find((x) => x.trim()) || "—"}</span>
                {h.mood && <span className="shrink-0 rounded-md bg-bg px-2 py-0.5 text-[11px] text-muted">{t.journal.moods[h.mood - 1]}</span>}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
