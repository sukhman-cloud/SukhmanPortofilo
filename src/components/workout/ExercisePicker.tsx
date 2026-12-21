"use client";

import { useState } from "react";
import { db, type ExCat, type ExKind } from "@/lib/db";
import type { ExInfo } from "@/lib/workout";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";

const CATS = ["all", "upper", "lower", "core", "full", "cardio", "yoga"] as const;
type CatFilter = (typeof CATS)[number];

/** Bottom sheet to choose exercises. multi = tick several (routines); otherwise one tap adds and closes. */
export default function ExercisePicker({
  map,
  selected,
  multi,
  onPick,
  onClose,
}: {
  map: Map<string, ExInfo>;
  selected: string[];
  multi?: boolean;
  onPick: (key: string) => void;
  onClose: () => void;
}) {
  const { t } = useT();
  const W = t.workout;
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CatFilter>("all");
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [newCat, setNewCat] = useState<ExCat>("lower");
  const [kind, setKind] = useState<ExKind>("reps");

  const list = [...map.values()].filter(
    (e) => (cat === "all" || e.cat === cat) && e.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const id = await db.exercises.add({ name: name.trim(), cat: newCat, kind, createdAt: Date.now() });
    onPick(`c:${id}`);
    setCreating(false);
    setName("");
    if (!multi) onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-[88vh] w-full max-w-md flex-col rounded-t-2xl bg-surface">
        <div className="space-y-3 border-b border-line p-4 pb-3">
          <div className="flex items-center justify-between">
            <p className="section-title">{W.addExercise}</p>
            <button onClick={onClose} className="text-muted" aria-label={t.travel.close}>
              <Icon name={multi ? "check" : "x"} size={20} />
            </button>
          </div>
          <input className="field" placeholder={W.search} aria-label={W.search} value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs ${cat === c ? "border-ink bg-ink text-white" : "border-line text-muted"}`}
              >
                {W.cats[c]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {list.map((e) => {
            const on = selected.includes(e.key);
            return (
              <button
                key={e.key}
                onClick={() => {
                  onPick(e.key);
                  if (!multi) onClose();
                }}
                className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{e.name}</span>
                  <span className="block text-xs text-muted">{W.cats[e.cat]} · {W.kinds[e.kind]}</span>
                </span>
                {multi ? (
                  <span className={`grid h-5.5 w-5.5 place-items-center rounded-md border ${on ? "border-ink bg-ink text-white" : "border-line"}`}>
                    {on && <Icon name="check" size={14} strokeWidth={2.4} />}
                  </span>
                ) : (
                  <Icon name="plus" size={18} className="text-faint" />
                )}
              </button>
            );
          })}

          <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {creating ? (
              <form onSubmit={create} className="space-y-2.5">
                <input className="field" placeholder={W.newName} aria-label={W.newName} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
                <select className="field" value={newCat} onChange={(e) => setNewCat(e.target.value as ExCat)} aria-label="Category">
                  {CATS.filter((c) => c !== "all").map((c) => (
                    <option key={c} value={c}>{W.cats[c]}</option>
                  ))}
                </select>
                <label className="block text-xs text-muted">
                  {W.kindLabel}
                  <select className="field mt-1" value={kind} onChange={(e) => setKind(e.target.value as ExKind)}>
                    {(["reps", "time", "cardio"] as const).map((k) => (
                      <option key={k} value={k}>{W.kinds[k]}</option>
                    ))}
                  </select>
                </label>
                <div className="flex gap-2">
                  <button className="btn flex-1" disabled={!name.trim()}>{t.common.create}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setCreating(false)}>{t.common.cancel}</button>
                </div>
              </form>
            ) : (
              <button onClick={() => { setCreating(true); setName(q); }} className="btn btn-secondary w-full">
                <Icon name="plus" size={16} /> {W.createExercise}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
