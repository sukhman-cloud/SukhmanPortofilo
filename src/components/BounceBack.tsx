"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { habitChain } from "@/lib/date";
import { useT } from "@/lib/i18n";
import Icon from "./Icon";

/**
 * The bounce-back card: the one thing that most reliably gets someone going again.
 *
 * In the 61,293-member, 54-arm megastudy (Milkman et al., Nature 2021) the single best
 * intervention was the one that rewarded coming back right after a missed session — i.e.
 * stopping two misses from piling up. So after ONE missed day we offer a one-tap return,
 * and after TWO we stop nudging and offer to move the time instead, because Silverman &
 * Barasch (JCR 2023) found pointing at the break typically doesn't work and self-blame
 * makes it worse.
 */
export default function BounceBack({ today }: { today: string }) {
  const { t } = useT();
  const B = t.bounce;
  const habits = useLiveQuery(() => db.habits.orderBy("order").filter((h) => !h.archived).toArray());
  const logs = useLiveQuery(() => db.habitLogs.toArray());

  const { back, stuck } = useMemo(() => {
    const back: { id: number; name: string; count: number }[] = [];
    const stuck: { id: number; name: string }[] = [];
    if (!habits || !logs) return { back, stuck };
    for (const h of habits) {
      const days = new Set(logs.filter((l) => l.habitId === h.id).map((l) => l.day));
      if (days.has(today) || days.size === 0) continue;
      const c = habitChain(days, today);
      if (c.missed === 1) back.push({ id: h.id!, name: h.name, count: c.count });
      else if (c.missed >= 2) stuck.push({ id: h.id!, name: h.name });
    }
    return { back, stuck };
  }, [habits, logs, today]);

  if (!back.length && !stuck.length) return null;

  return (
    <div className="space-y-3">
      {back.length > 0 && (
        <section className="card border-accent/40 bg-accent-soft/40">
          <p className="text-sm font-medium">{B.title}</p>
          <p className="mt-1 text-xs text-muted">{B.body}</p>
          <div className="mt-3 space-y-2">
            {back.map((h) => (
              <button
                key={h.id}
                onClick={() => {
                  db.habitLogs.put({ habitId: h.id, day: today });
                  navigator.vibrate?.(10);
                }}
                className="flex w-full items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 text-left"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-accent text-accent">
                  <Icon name="check" size={15} strokeWidth={2.4} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{h.name}</span>
                  {h.count > 0 && <span className="block text-[11px] text-muted">{B.keeps(h.count)}</span>}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {stuck.length > 0 && (
        <section className="card">
          {/* No blame, no zero, no "get back on track!". Just a normalising line and an offer. */}
          <p className="text-sm font-medium">{B.stuckTitle}</p>
          <p className="mt-1 text-xs text-muted">{B.stuckBody}</p>
          <p className="mt-2 text-xs text-muted">{B.normal}</p>
          <Link href="/habits" className="btn-secondary mt-3 inline-flex w-full justify-center">
            {B.changeTime(stuck[0].name)}
          </Link>
        </section>
      )}
    </div>
  );
}
