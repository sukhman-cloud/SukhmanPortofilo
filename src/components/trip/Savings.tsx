"use client";

import { useEffect, useState } from "react";
import { db, type Trip, type TripItem } from "@/lib/db";
import { shortDay } from "@/lib/date";
import { diffDays } from "@/lib/cycle";
import { money } from "@/lib/tripPlan";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { Progress } from "./ui";

export default function Savings({ trip, items, today }: { trip: Trip; items: TripItem[]; today: string }) {
  const { t } = useT();
  const P = t.plan;
  const [goal, setGoal] = useState(trip.budget ? String(trip.budget) : "");
  const [amount, setAmount] = useState("");
  const [day, setDay] = useState(today);
  const [note, setNote] = useState("");
  useEffect(() => setGoal(trip.budget ? String(trip.budget) : ""), [trip.budget]);

  const saved = items.reduce((a, i) => a + (i.amount ?? 0), 0);
  const target = trip.budget ?? 0;
  const left = Math.max(0, target - saved);
  const weeks = trip.startDate && trip.startDate > today ? Math.max(1, Math.ceil(diffDays(today, trip.startDate) / 7)) : 0;
  const list = [...items].sort((a, b) => (b.day ?? "").localeCompare(a.day ?? "") || b.createdAt - a.createdAt);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(amount);
    if (!n || n <= 0) return;
    await db.tripItems.add({ tripId: trip.id!, kind: "saving", title: "", note: note.trim(), done: true, group: "", amount: n, day, createdAt: Date.now() });
    setAmount("");
    setNote("");
  }

  return (
    <div className="space-y-5">
      <section className="card space-y-4">
        <label className="block text-xs text-muted">
          {P.goal}
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm text-muted">₹</span>
            <input
              className="field"
              inputMode="numeric"
              placeholder={P.goalPh}
              value={goal}
              onChange={(e) => setGoal(e.target.value.replace(/[^\d]/g, ""))}
              onBlur={() => db.trips.update(trip.id!, { budget: Number(goal) || 0 })}
            />
          </div>
        </label>
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">{P.saved}</p>
            <p className="mt-1 text-2xl font-semibold">{money(saved)}</p>
          </div>
          {target > 0 && <p className={`text-sm ${left ? "text-muted" : "font-medium text-fertile"}`}>{left ? P.toGo(money(left)) : P.reached}</p>}
        </div>
        {target > 0 && <Progress value={saved} total={target} label={P.sumBudget(money(saved), money(target))} />}
        {target > 0 && left > 0 && weeks > 0 && <p className="rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent">{P.perWeek(money(left / weeks), weeks)}</p>}
      </section>

      <form onSubmit={add} className="card space-y-2.5">
        <p className="section-title">{P.addSaving}</p>
        <div className="grid grid-cols-2 gap-2">
          <input className="field" inputMode="numeric" placeholder={P.amountPh} aria-label={P.amountPh} value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ""))} />
          <input type="date" className="field" value={day} max={today} onChange={(e) => e.target.value && setDay(e.target.value)} aria-label="Date" />
        </div>
        <input className="field" placeholder={P.savingNotePh} aria-label={P.savingNotePh} value={note} onChange={(e) => setNote(e.target.value)} />
        <button className="btn w-full" disabled={!Number(amount)}>
          <Icon name="plus" size={16} /> {P.addSaving}
        </button>
      </form>

      <section>
        <SectionTitle>{P.history}</SectionTitle>
        {list.length === 0 ? (
          <p className="card text-center text-sm text-muted">{P.savingsEmpty}</p>
        ) : (
          <div className="card divide-y divide-line p-0!">
            {list.map((i) => (
              <div key={i.id} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{money(i.amount ?? 0)}</p>
                  <p className="truncate text-xs text-muted">{[i.day ? shortDay(i.day) : "", i.note].filter(Boolean).join(" · ")}</p>
                </div>
                <button onClick={() => confirm(P.confirmDeleteItem) && db.tripItems.delete(i.id!)} className="text-faint" aria-label={t.common.delete}>
                  <Icon name="trash" size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
