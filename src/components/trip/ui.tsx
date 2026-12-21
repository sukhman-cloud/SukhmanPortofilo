"use client";

/** Small segmented filter (All / To do / Done). */
export function Filter<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div className="flex gap-1 rounded-lg bg-line/50 p-0.5">
      {options.map(([v, label]) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          aria-pressed={value === v}
          className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium ${value === v ? "bg-surface text-ink shadow-sm" : "text-muted"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Progress({ value, total, label }: { value: number; total: number; label: string }) {
  const pct = total ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs text-muted">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** Horizontally scrolling tab bar that sticks under the header. */
export function TabBar<T extends string>({ tabs, value, onChange }: { tabs: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <nav className="sticky top-0 z-20 -mx-4 border-b border-line bg-bg/95 px-4 backdrop-blur">
      <div role="tablist" className="-mb-px flex gap-5 overflow-x-auto">
        {tabs.map(([v, label]) => (
          <button
            key={v}
            role="tab"
            aria-selected={value === v}
            onClick={() => onChange(v)}
            className={`shrink-0 border-b-2 py-3 text-sm font-medium transition ${value === v ? "border-ink text-ink" : "border-transparent text-muted"}`}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
