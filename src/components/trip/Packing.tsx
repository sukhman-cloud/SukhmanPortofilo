"use client";

import { useState } from "react";
import { db, type TripItem } from "@/lib/db";
import { PACK_GROUPS, type PackGroup } from "@/lib/planStrings";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { Filter, Progress } from "./ui";

type Show = "all" | "todo" | "done";

export default function Packing({ tripId, items }: { tripId: number; items: TripItem[] }) {
  const { t } = useT();
  const P = t.plan;
  const [show, setShow] = useState<Show>("all");
  const [name, setName] = useState("");
  const [group, setGroup] = useState<PackGroup>("clothes");
  const [quick, setQuick] = useState(false);

  const packed = items.filter((i) => i.done).length;
  const have = new Set(items.map((i) => i.title.trim().toLowerCase()));

  const add = (title: string, g: string) =>
    db.tripItems.add({ tripId, kind: "pack", title: title.trim(), note: "", done: false, group: g, createdAt: Date.now() });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    await add(name, group);
    setName("");
  }

  const visible = items.filter((i) => (show === "all" ? true : show === "done" ? i.done : !i.done));
  const groups = PACK_GROUPS.map((g) => ({ g, list: visible.filter((i) => (i.group || "other") === g) })).filter((x) => x.list.length);

  return (
    <div className="space-y-4">
      {items.length > 0 && <Progress value={packed} total={items.length} label={P.sumPacking(packed, items.length)} />}

      <form onSubmit={submit} className="card space-y-2.5 p-3!">
        <div className="flex gap-2">
          <input className="field flex-1" placeholder={P.itemPh} value={name} onChange={(e) => setName(e.target.value)} aria-label={P.itemPh} />
          <button className="btn shrink-0 px-3!" disabled={!name.trim()} aria-label={t.common.add}>
            <Icon name="plus" size={18} />
          </button>
        </div>
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
          {PACK_GROUPS.map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => setGroup(g)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs ${group === g ? "border-ink bg-ink text-white" : "border-line text-muted"}`}
            >
              {P.groups[g]}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setQuick(!quick)} className="flex items-center gap-1 text-xs font-medium text-accent">
          <Icon name="sparkle" size={13} /> {P.quickAdd}
          <Icon name={quick ? "chevron-left" : "chevron-right"} size={13} className={quick ? "rotate-90" : ""} />
        </button>
        {quick && (
          <div className="flex flex-wrap gap-1.5">
            {P.suggestions[group]
              .filter((s) => !have.has(s.toLowerCase()))
              .map((s) => (
                <button type="button" key={s} onClick={() => add(s, group)} className="rounded-full border border-dashed border-line px-3 py-1 text-xs text-ink">
                  + {s}
                </button>
              ))}
          </div>
        )}
      </form>

      {items.length > 0 && (
        <Filter
          value={show}
          onChange={setShow}
          options={[
            ["all", `${P.all} ${items.length}`],
            ["todo", `${P.packTodo} ${items.length - packed}`],
            ["done", `${P.packDone} ${packed}`],
          ]}
        />
      )}

      {items.length === 0 && <p className="card text-center text-sm text-muted">{P.packEmpty}</p>}

      {groups.map(({ g, list }) => (
        <section key={g}>
          <p className="eyebrow mb-1.5 px-1">{P.groups[g]}</p>
          <div className="card divide-y divide-line p-0!">
            {list.map((i) => (
              <div key={i.id} className="flex items-center gap-3 px-3.5 py-2.5">
                <button
                  role="checkbox"
                  aria-checked={i.done}
                  aria-label={i.title}
                  onClick={() => db.tripItems.update(i.id!, { done: !i.done })}
                  className={`grid h-5.5 w-5.5 shrink-0 place-items-center rounded-md border ${i.done ? "border-fertile bg-fertile text-white" : "border-line"}`}
                >
                  {i.done && <Icon name="check" size={14} strokeWidth={2.4} />}
                </button>
                <span className={`flex-1 text-sm ${i.done ? "text-faint line-through" : ""}`}>{i.title}</span>
                <button onClick={() => db.tripItems.delete(i.id!)} className="text-faint" aria-label={`${t.common.delete} ${i.title}`}>
                  <Icon name="x" size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
