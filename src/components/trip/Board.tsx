"use client";

import { useRef, useState } from "react";
import { db, type TripItem } from "@/lib/db";
import { prepareImage } from "@/lib/tripPlan";
import { useT } from "@/lib/i18n";
import { useObjectUrl } from "@/lib/hooks";
import Icon from "@/components/Icon";
import Thumb from "@/components/Thumb";
import { Filter } from "./ui";

type Kind = "outfit" | "place" | "pose";
type Show = "all" | "todo" | "done";
const ICON: Record<Kind, string> = { outfit: "shirt", place: "compass", pose: "camera" };

/** Outfits, places to visit and photo ideas: cards with an optional picture of her own. */
export default function Board({
  tripId,
  kind,
  items,
  groups,
  presets,
}: {
  tripId: number;
  kind: Kind;
  items: TripItem[];
  groups?: [string, string][]; // value, label
  presets?: string[];
}) {
  const { t } = useT();
  const P = t.plan;
  const L = P[kind];
  const [show, setShow] = useState<Show>("all");
  const [open, setOpen] = useState<TripItem | "new" | null>(null);
  const [ideas, setIdeas] = useState(false);

  const done = items.filter((i) => i.done).length;
  const order = new Map((groups ?? []).map(([v], i) => [v, i]));
  const visible = items
    .filter((i) => (show === "all" ? true : show === "done" ? i.done : !i.done))
    .sort((a, b) => (order.get(a.group) ?? 999) - (order.get(b.group) ?? 999) || a.createdAt - b.createdAt);
  const groupLabel = (v: string) => groups?.find(([g]) => g === v)?.[1] ?? "";
  const have = new Set(items.map((i) => i.title.toLowerCase()));

  return (
    <div className="space-y-4">
      <button className="btn w-full" onClick={() => setOpen("new")}>
        <Icon name="plus" size={16} /> {L.add}
      </button>

      {presets && (
        <div>
          <button onClick={() => setIdeas(!ideas)} className="flex items-center gap-1 text-xs font-medium text-accent">
            <Icon name="sparkle" size={13} /> {P.poseIdeas}
            <Icon name="chevron-right" size={13} className={ideas ? "rotate-90" : ""} />
          </button>
          {ideas && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {presets
                .filter((s) => !have.has(s.toLowerCase()))
                .map((s) => (
                  <button
                    key={s}
                    onClick={() => db.tripItems.add({ tripId, kind, title: s, note: "", done: false, group: "", createdAt: Date.now() })}
                    className="rounded-full border border-dashed border-line px-3 py-1 text-xs"
                  >
                    + {s}
                  </button>
                ))}
            </div>
          )}
        </div>
      )}

      {items.length > 0 && (
        <Filter
          value={show}
          onChange={setShow}
          options={[
            ["all", `${P.all} ${items.length}`],
            ["todo", `${L.todo} ${items.length - done}`],
            ["done", `${L.done} ${done}`],
          ]}
        />
      )}

      {items.length === 0 && (
        <div className="card flex flex-col items-center gap-2 py-8 text-center">
          <span className="icon-tile"><Icon name={ICON[kind]} size={20} /></span>
          <p className="max-w-64 text-sm text-muted">{L.empty}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {visible.map((i) => (
          <div key={i.id} className="card overflow-hidden p-0!">
            <button onClick={() => setOpen(i)} className="block w-full text-left" aria-label={i.title}>
              {i.thumb ? (
                <Thumb blob={i.thumb} className="aspect-[4/5] w-full" alt={i.title} />
              ) : (
                <div className="grid aspect-[4/5] place-items-center bg-accent-soft text-accent/70">
                  <Icon name={ICON[kind]} size={26} strokeWidth={1.3} />
                </div>
              )}
              <div className="px-3 pt-2.5">
                {groups && i.group && <p className="eyebrow truncate text-[10px]!">{groupLabel(i.group)}</p>}
                <p className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug">{i.title}</p>
              </div>
            </button>
            <button
              onClick={() => db.tripItems.update(i.id!, { done: !i.done })}
              aria-pressed={i.done}
              className={`m-3 mt-2 flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${i.done ? "bg-fertile-soft text-fertile" : "bg-bg text-muted"}`}
            >
              {i.done && <Icon name="check" size={12} strokeWidth={2.4} />}
              {i.done ? L.done : L.todo}
            </button>
          </div>
        ))}
      </div>

      {open && <ItemSheet tripId={tripId} kind={kind} item={open === "new" ? null : open} groups={groups} onClose={() => setOpen(null)} />}
    </div>
  );
}

function ItemSheet({
  tripId,
  kind,
  item,
  groups,
  onClose,
}: {
  tripId: number;
  kind: Kind;
  item: TripItem | null;
  groups?: [string, string][];
  onClose: () => void;
}) {
  const { t } = useT();
  const P = t.plan;
  const L = P[kind];
  const [title, setTitle] = useState(item?.title ?? "");
  const [note, setNote] = useState(item?.note ?? "");
  const [group, setGroup] = useState(item?.group ?? "");
  const [pic, setPic] = useState<{ image: Blob | null; thumb: Blob | null }>({ image: item?.image ?? null, thumb: item?.thumb ?? null });
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const url = useObjectUrl(pic.image);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const data = { title: title.trim(), note, group, image: pic.image, thumb: pic.thumb };
    if (item) await db.tripItems.update(item.id!, data);
    else await db.tripItems.add({ tripId, kind, done: false, createdAt: Date.now(), ...data });
    onClose();
  }

  async function remove() {
    if (!item || !confirm(P.confirmDeleteItem)) return;
    await db.tripItems.delete(item.id!);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <form
        onSubmit={save}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md space-y-3 overflow-y-auto rounded-t-2xl bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center justify-between">
          <p className="section-title">{item ? t.common.edit : L.add}</p>
          <button type="button" onClick={onClose} className="text-muted" aria-label={t.travel.close}>
            <Icon name="x" size={20} />
          </button>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            setBusy(true);
            setPic(await prepareImage(f));
            setBusy(false);
          }}
        />
        {url ? (
          <div className="space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt={title} className="max-h-72 w-full rounded-xl bg-bg object-contain" />
            <div className="flex gap-2 text-xs">
              <button type="button" className="btn btn-secondary h-9! flex-1" onClick={() => fileRef.current?.click()}>{P.changeImage}</button>
              <button type="button" className="btn btn-secondary h-9! flex-1 text-danger!" onClick={() => setPic({ image: null, thumb: null })}>{P.removeImage}</button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => fileRef.current?.click()}
            className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-dashed border-line py-6 text-sm text-muted"
          >
            <Icon name="image" size={22} strokeWidth={1.4} />
            {busy ? "..." : P.addImage}
          </button>
        )}
        <p className="text-[11px] text-faint">{P.imageNote}</p>

        <input className="field" placeholder={L.titlePh} aria-label={L.titlePh} value={title} onChange={(e) => setTitle(e.target.value)} autoFocus={!item} />
        <textarea className="field min-h-20 resize-none" placeholder={L.notePh} aria-label={L.notePh} value={note} onChange={(e) => setNote(e.target.value)} />
        {groups && groups.length > 0 && (
          <label className="block text-xs text-muted">
            {L.groupLabel}
            <select className="field mt-1" value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="">{L.anyGroup}</option>
              {groups.map(([v, label]) => (
                <option key={v} value={v}>{label}</option>
              ))}
            </select>
          </label>
        )}

        <div className="flex gap-2 pt-1">
          <button className="btn flex-1" disabled={!title.trim() || busy}>{t.common.save}</button>
          {item && (
            <button type="button" className="btn btn-secondary px-3!" onClick={remove} aria-label={t.common.delete}>
              <Icon name="trash" size={16} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
