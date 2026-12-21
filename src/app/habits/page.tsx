"use client";

import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import HabitRow from "@/components/HabitRow";
import Icon, { HABIT_ICONS } from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import { useT } from "@/lib/i18n";

// Icons for t.habits.ideas, in the same order.
const SUGGESTION_ICONS = ["sun", "pill", "drop", "activity", "chat", "moon", "leaf", "phone"];

export default function HabitsPage() {
  const { t } = useT();
  const today = useToday();
  const habits = useLiveQuery(() => db.habits.orderBy("order").filter((h) => !h.archived).toArray());
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("target");

  async function add(n: string, i: string) {
    const clean = n.trim();
    if (!clean) return;
    const last = await db.habits.orderBy("order").last();
    // `emoji` field holds the icon name.
    await db.habits.add({ name: clean, emoji: i, order: (last?.order ?? 0) + 1, archived: false, createdAt: Date.now() });
  }

  if (!today) return null;
  const existing = new Set(habits?.map((h) => h.name));
  const suggestions = t.habits.ideas.map((name, i) => ({ name, icon: SUGGESTION_ICONS[i] })).filter((s) => !existing.has(s.name));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={t.habits.eyebrow} title={t.nav.habits} subtitle={t.habits.subtitle} />

      {habits && habits.length > 0 && (
        <div className="space-y-2">
          {habits.map((h) => (
            <HabitRow key={h.id} habit={h} today={today} expandable />
          ))}
        </div>
      )}

      <section>
        <SectionTitle>{t.habits.newHabit}</SectionTitle>
        <form
          className="card space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            add(name, icon).then(() => setName(""));
          }}
        >
          <div className="grid grid-cols-8 gap-1.5">
            {HABIT_ICONS.map((i) => (
              <button
                type="button"
                key={i}
                onClick={() => setIcon(i)}
                aria-label={i}
                className={`grid aspect-square place-items-center rounded-lg border transition ${icon === i ? "border-accent bg-accent-soft text-accent" : "border-transparent text-muted"}`}
              >
                <Icon name={i} size={18} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input className="field" placeholder={t.habits.placeholder} value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
            <button className="btn shrink-0" disabled={!name.trim()}>{t.common.add}</button>
          </div>
        </form>
      </section>

      {suggestions.length > 0 && (
        <section>
          <SectionTitle>{t.habits.suggestions}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {suggestions.map((s) => (
              <button key={s.name} onClick={() => add(s.name, s.icon)} className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm">
                <Icon name={s.icon} size={18} className="text-muted" />
                <span className="flex-1">{s.name}</span>
                <Icon name="plus" size={16} className="text-accent" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
