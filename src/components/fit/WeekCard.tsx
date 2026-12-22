"use client";

import { LIB } from "@/lib/fit/plan";
import { verdictTone, weekVerdict } from "@/lib/fit/weekly";
import type { Workout } from "@/lib/db";
import { shortDay } from "@/lib/date";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";

/** The weekly verdict card: planned vs done, what moved, and one line for next week. */
export default function WeekCard({ workouts, today, planned }: { workouts: Workout[]; today: string; planned: number }) {
  const { t } = useT();
  const V = t.fit.verdict;
  const v = weekVerdict(workouts, today, planned);
  const tone = verdictTone(v);

  return (
    <section className="card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{V.title}</p>
          <p className="mt-0.5 text-xs text-muted">{shortDay(v.start)} – {shortDay(v.end)}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${tone === "ahead" ? "bg-fertile-soft text-fertile" : tone === "onTrack" ? "bg-accent-soft text-accent" : "bg-bg text-muted"}`}>
          {v.done}/{v.planned}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed">{V.lead[tone](v.done, v.planned, v.prevDone)}</p>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
        <Cell label={V.sessions} value={`${v.done}`} />
        <Cell label={V.minutes} value={`${v.minutes}`} />
        <Cell label={V.lastWeek} value={`${v.prevDone}`} />
      </div>

      {v.moved.length > 0 && (
        <div className="mt-3 border-t border-line pt-3">
          <p className="text-xs font-medium">{V.moved}</p>
          <ul className="mt-1.5 space-y-1">
            {v.moved.slice(0, 5).map((m) => (
              <li key={m.key} className="flex items-center gap-2 text-xs">
                <Icon name={m.up ? "activity" : "refresh"} size={13} className={m.up ? "text-fertile" : "text-faint"} />
                <span className="min-w-0 flex-1 truncate">{LIB.get(m.key)?.name ?? m.key}</span>
                <span className={`shrink-0 tabular-nums ${m.up ? "text-fertile" : "text-muted"}`}>{m.from} → {m.to}</span>
              </li>
            ))}
          </ul>
          {v.held > 0 && <p className="mt-1.5 text-[11px] text-muted">{V.held(v.held)}</p>}
        </div>
      )}

      <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">{V.next[tone]}</p>
    </section>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-serif text-xl font-semibold">{value}</p>
      <p className="text-[10px] tracking-wide text-faint uppercase">{label}</p>
    </div>
  );
}
