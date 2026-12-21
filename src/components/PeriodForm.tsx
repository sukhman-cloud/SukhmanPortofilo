"use client";

import { useState } from "react";
import { addDays } from "@/lib/date";
import { diffDays, type Period } from "@/lib/cycle";
import { savePeriodRange } from "@/lib/periodOps";
import { useT } from "@/lib/i18n";

/** Add a past period or edit an existing one by its start and end dates. */
export default function PeriodForm({ today, initial, onDone }: { today: string; initial?: Period; onDone: (start: string) => void }) {
  const { t } = useT();
  const C = t.cycle;
  const [start, setStart] = useState(initial?.start ?? addDays(today, -4));
  const [end, setEnd] = useState(initial?.end ?? today);
  const [going, setGoing] = useState(initial ? initial.end === today : false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const realEnd = going ? today : end;
    if (realEnd < start) return setErr(C.errEnd);
    if (diffDays(start, realEnd) > 14) return setErr(C.errLong);
    setBusy(true);
    await savePeriodRange(start, realEnd, initial);
    onDone(start);
  }

  return (
    <form onSubmit={save} className="space-y-3 rounded-xl border border-period/30 bg-period-soft/50 p-3.5">
      <p className="text-sm font-medium">{initial ? C.editPeriod : C.logPast}</p>
      {!initial && <p className="text-xs text-muted">{C.logPastHint}</p>}
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-muted">
          {C.startDate}
          <input type="date" className="field mt-1" value={start} max={today} onChange={(e) => e.target.value && setStart(e.target.value)} />
        </label>
        <label className="text-xs text-muted">
          {C.endDate}
          <input type="date" className="field mt-1 disabled:opacity-50" value={going ? today : end} min={start} max={today} disabled={going} onChange={(e) => e.target.value && setEnd(e.target.value)} />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="h-4 w-4 accent-[#a8505a]" checked={going} onChange={(e) => setGoing(e.target.checked)} />
        {C.stillGoing}
      </label>
      {err && <p className="text-sm text-danger">{err}</p>}
      <div className="flex gap-2">
        <button className="btn flex-1 bg-period!" disabled={busy}>{t.common.save}</button>
        <button type="button" className="btn btn-secondary" onClick={() => onDone("")}>{t.common.cancel}</button>
      </div>
    </form>
  );
}
