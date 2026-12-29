"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type BodyNote } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";

/**
 * The one page she writes on. Everything else on the dashboard is read from trackers she
 * already uses, so this asks ONLY for what nothing else holds: how she felt.
 *
 * Every field is optional and starts blank. A day she chooses not to answer stays genuinely
 * empty, and the engine treats it as "not recorded" rather than as a zero.
 */
export default function BodyNotePage() {
  const { t } = useT();
  const H = t.health;
  const today = useToday();
  const saved = useLiveQuery(async () => (today ? ((await db.bodyNotes.get(today)) ?? null) : undefined), [today]);

  const [note, setNote] = useState<BodyNote | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (saved !== undefined && today) setNote(saved ?? { day: today });
  }, [saved, today]);

  if (!note) {
    return (
      <div className="space-y-6 pb-4">
        <PageHeader eyebrow={H.eyebrow} title={H.journal} />
        <div className="card h-24 animate-pulse" />
      </div>
    );
  }

  const set = (patch: Partial<BodyNote>) => {
    setNote({ ...note, ...patch });
    setDone(false);
  };
  const toggle = (key: "skin" | "hair" | "nails" | "discomfort", v: string) => {
    const cur = note[key] ?? [];
    set({ [key]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] } as Partial<BodyNote>);
  };

  const save = async () => {
    // A note with nothing in it is not stored — a blank day should stay blank.
    const empty =
      !note.energy && !note.mood && !note.stress && !note.digestion &&
      !note.skin?.length && !note.hair?.length && !note.nails?.length && !note.discomfort?.length && !note.note?.trim();
    if (empty) await db.bodyNotes.delete(note.day);
    else await db.bodyNotes.put(note);
    setDone(true);
  };

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={H.eyebrow} title={H.journal} subtitle={H.journalSub} />

      <Scale label={H.energy} value={note.energy} onChange={(v) => set({ energy: v })} />
      <Scale label={H.mood} value={note.mood} onChange={(v) => set({ mood: v })} />
      <Scale label={H.stress} value={note.stress} onChange={(v) => set({ stress: v })} />

      <section className="card">
        <p className="text-sm font-medium">{H.digestion}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {(Object.keys(H.digestions) as (keyof typeof H.digestions)[]).map((k) => (
            <Chip key={k} on={note.digestion === k} onClick={() => set({ digestion: note.digestion === k ? undefined : k })}>
              {H.digestions[k]}
            </Chip>
          ))}
        </div>
      </section>

      <Multi label={H.skin} opts={H.skins} on={note.skin ?? []} onToggle={(v) => toggle("skin", v)} />
      <Multi label={H.hair} opts={H.hairs} on={note.hair ?? []} onToggle={(v) => toggle("hair", v)} />
      <Multi label={H.nails} opts={H.nailsOpts} on={note.nails ?? []} onToggle={(v) => toggle("nails", v)} />

      <section className="card">
        <p className="text-sm font-medium">{H.note}</p>
        <textarea
          className="field mt-2.5 min-h-24"
          placeholder={H.notePh}
          value={note.note ?? ""}
          onChange={(e) => set({ note: e.target.value })}
        />
        <p className="mt-2 text-[11px] text-faint">{H.skip}.</p>
      </section>

      <div className="space-y-2">
        <button className="btn w-full" onClick={save}>
          {done ? H.saved : H.save}
        </button>
        <Link href="/health" className="btn btn-secondary w-full">
          <Icon name="chevron-left" size={14} />
          {t.health.title}
        </Link>
      </div>
    </div>
  );
}

function Scale({ label, value, onChange }: { label: string; value?: number; onChange: (v: 1 | 2 | 3 | 4 | 5 | undefined) => void }) {
  return (
    <section className="card">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium">{label}</p>
        {value && <span className="text-xs text-muted tabular-nums">{value}/5</span>}
      </div>
      <div className="mt-2.5 grid grid-cols-5 gap-2">
        {([1, 2, 3, 4, 5] as const).map((n) => (
          <button
            key={n}
            onClick={() => onChange(value === n ? undefined : n)}
            className={`rounded-xl border py-2.5 text-sm tabular-nums ${value === n ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
          >
            {n}
          </button>
        ))}
      </div>
    </section>
  );
}

function Multi({ label, opts, on, onToggle }: { label: string; opts: Record<string, string>; on: string[]; onToggle: (v: string) => void }) {
  return (
    <section className="card">
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {Object.keys(opts).map((k) => (
          <Chip key={k} on={on.includes(k)} onClick={() => onToggle(k)}>
            {opts[k]}
          </Chip>
        ))}
      </div>
    </section>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs ${on ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
    >
      {children}
    </button>
  );
}
