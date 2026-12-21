"use client";

import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useT } from "@/lib/i18n";
import Icon from "./Icon";
import { SectionTitle } from "./PageHeader";

/** What she has at home for her period. "Pads" goes down automatically as pads are logged. */
export default function PeriodKit({ avgPads, soon }: { avgPads: number; soon: boolean }) {
  const { t } = useT();
  const K = t.kit;
  const items = useLiveQuery(() => db.supplies.orderBy("id").toArray());
  const [name, setName] = useState("");
  if (!items) return null;

  const names = new Set(items.map((i) => i.name.toLowerCase()));
  const hasPadsItem = items.some((i) => i.kind === "pads");

  async function add(n: string, isPads: boolean) {
    const clean = n.trim();
    if (!clean) return;
    await db.supplies.add({ name: clean, count: 0, lowAt: isPads ? 6 : 2, kind: isPads && !hasPadsItem ? "pads" : null, createdAt: Date.now() });
    setName("");
  }
  const change = (id: number, count: number) => db.supplies.update(id, { count: Math.max(0, count) });

  const pads = items.find((i) => i.kind === "pads");
  const padsShort = pads && avgPads > 0 && (pads.count < avgPads || (soon && pads.count < avgPads * 1.2));

  return (
    <section>
      <SectionTitle>{K.title}</SectionTitle>
      <div className="card space-y-3">
        <p className="text-xs text-muted">{K.sub}</p>

        {padsShort && pads && (
          <p className="flex gap-2 rounded-lg bg-period-soft p-3 text-sm leading-relaxed">
            <Icon name="bottle" size={16} className="mt-0.5 shrink-0 text-period" />
            <span>
              {K.padsNeed(avgPads, pads.count)} {K.buyMore}
            </span>
          </p>
        )}

        {items.length > 0 && (
          <div className="divide-y divide-line">
            {items.map((it) => {
              const low = it.count <= it.lowAt;
              return (
                <div key={it.id} className="flex items-center gap-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{it.name}</p>
                    <p className={`text-xs ${low ? "text-period" : "text-muted"}`}>{low ? `${K.low} · ${K.left(it.count)}` : K.left(it.count)}</p>
                  </div>
                  <div className="flex items-center overflow-hidden rounded-lg border border-line">
                    <button onClick={() => change(it.id!, it.count - 1)} className="grid h-8 w-9 place-items-center text-muted" aria-label={`${it.name} -`}>−</button>
                    <input
                      inputMode="numeric"
                      className="h-8 w-11 border-x border-line text-center text-sm font-semibold outline-none"
                      value={it.count}
                      onChange={(e) => change(it.id!, Number(e.target.value.replace(/\D/g, "")) || 0)}
                      aria-label={it.name}
                    />
                    <button onClick={() => change(it.id!, it.count + 1)} className="grid h-8 w-9 place-items-center text-muted" aria-label={`${it.name} +`}>+</button>
                  </div>
                  <button onClick={() => confirm(K.confirmDelete(it.name)) && db.supplies.delete(it.id!)} className="text-faint" aria-label="Delete">
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {K.presets
            .filter((p) => !names.has(p.toLowerCase()))
            .map((p, i) => (
              <button key={p} onClick={() => add(p, i === 0)} className="flex items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-sm text-muted">
                <Icon name="plus" size={12} /> {p}
              </button>
            ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            add(name, false);
          }}
        >
          <input className="field" placeholder={K.namePh} value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
          <button className="btn shrink-0" disabled={!name.trim()}>{K.add}</button>
        </form>
        {hasPadsItem && <p className="text-[11px] text-faint">{K.auto}</p>}
      </div>
    </section>
  );
}
