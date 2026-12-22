"use client";

import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { shortDay } from "@/lib/date";
import { TEST_ITEMS, TEST_WEEKS, testChanges, testDue } from "@/lib/fit/test";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";

/** Fitness Test Day: when it is due, and what changed since the last one. */
export default function TestCard({ today, onlyIfDue }: { today: string; onlyIfDue?: boolean }) {
  const { t } = useT();
  const T = t.fit.test;
  const tests = useLiveQuery(() => db.fitTests.toArray(), [], undefined);
  if (!tests) return null;

  const due = testDue(tests, today);
  if (onlyIfDue && !due.due) return null;
  const cmp = testChanges(tests);

  return (
    <section className="card space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">{T.title}</p>
          <p className="mt-0.5 text-xs text-muted">
            {due.lastDay ? `${shortDay(due.lastDay)} · ${T.lastDone(due.daysSince ?? 0)}` : T.never}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${due.due ? "bg-accent-soft text-accent" : "bg-bg text-muted"}`}>
          {due.due ? T.dueNow : T.dueIn(Math.max(0, TEST_WEEKS * 7 - (due.daysSince ?? 0)))}
        </span>
      </div>

      {cmp && cmp.changes.length > 0 && (
        <div className="space-y-1.5 border-t border-line pt-3">
          <p className="text-xs font-medium">{T.change}</p>
          {cmp.changes.map((c) => {
            const I = T.items[c.key];
            return (
              <div key={c.key} className="flex items-center gap-2 text-xs">
                <Icon
                  name={c.same ? "refresh" : c.better ? "activity" : "chevron-down"}
                  size={13}
                  className={c.same ? "text-faint" : c.better ? "text-fertile" : "text-muted"}
                />
                <span className="min-w-0 flex-1 truncate">{I.name}</span>
                <span className={`shrink-0 tabular-nums ${c.same ? "text-muted" : c.better ? "text-fertile" : "text-muted"}`}>
                  {c.from} → {c.to}
                </span>
              </div>
            );
          })}
          {cmp.changes.some((c) => !c.better && !c.same) && (
            <p className="pt-1 text-[11px] leading-relaxed text-faint">{T.downNote}</p>
          )}
        </div>
      )}

      {!cmp && due.lastDay && (
        <p className="border-t border-line pt-3 text-xs leading-relaxed text-muted">{T.firstNote}</p>
      )}

      <Link href="/workout/test" className={due.due ? "btn w-full" : "btn-secondary w-full"}>
        {due.lastDay ? T.retake : T.cta}
      </Link>

      <p className="text-[11px] leading-relaxed text-faint">
        {TEST_ITEMS.map((i) => T.items[i.key].name).join(" · ")}
      </p>
    </section>
  );
}
