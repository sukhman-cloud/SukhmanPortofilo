"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Photo, type Trip, type TripItem } from "@/lib/db";
import { dayKey, prettyDay, shortDay } from "@/lib/date";
import { getKeepOriginal, makeThumb, readPhotoMeta, resizeImage } from "@/lib/photos";
import { downloadBlob } from "@/lib/backup";
import { useObjectUrl, useToday } from "@/lib/hooks";
import { daysUntil, money, tripDays, tripStage } from "@/lib/tripPlan";
import { Filter, TabBar } from "@/components/trip/ui";
import Board from "@/components/trip/Board";
import Packing from "@/components/trip/Packing";
import Savings from "@/components/trip/Savings";
import Thumb from "@/components/Thumb";
import Icon from "@/components/Icon";
import { useT } from "@/lib/i18n";

const TRIP_TABS = ["overview", "outfits", "packing", "places", "poses", "budget", "photos"] as const;
type TripTab = (typeof TRIP_TABS)[number];

export default function TripPageWrapper() {
  return (
    <Suspense>
      <TripPage />
    </Suspense>
  );
}

function TripPage() {
  const { t } = useT();
  const id = Number(useSearchParams().get("id"));
  const router = useRouter();
  const trip = useLiveQuery(async () => (await db.trips.get(id)) ?? null, [id]);
  const photos = useLiveQuery(() => db.photos.where("tripId").equals(id).toArray(), [id]);
  const [busy, setBusy] = useState<string | null>(null);
  const [viewIndex, setViewIndex] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const items = useLiveQuery(() => db.tripItems.where("tripId").equals(id).toArray(), [id]);
  const today = useToday();
  const [tabState, setTabState] = useState<TripTab | null>(null);
  useEffect(() => {
    const saved = sessionStorage.getItem(`sukhman-trip-tab-${id}`) as TripTab | null;
    if (saved && TRIP_TABS.includes(saved)) setTabState(saved);
  }, [id]);

  const ordered = useMemo(
    () => [...(photos ?? [])].sort((a, b) => (a.takenAt ?? Infinity) - (b.takenAt ?? Infinity) || a.createdAt - b.createdAt),
    [photos],
  );
  const groups = useMemo(() => {
    const map = new Map<string, { photo: Photo; index: number }[]>();
    ordered.forEach((p, index) => {
      const k = p.takenAt ? dayKey(new Date(p.takenAt)) : "";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push({ photo: p, index });
    });
    return [...map.entries()];
  }, [ordered]);

  if (trip === undefined) return null;
  if (trip === null)
    return (
      <div className="card text-center">
        {t.travel.notFound} <Link href="/travel" className="text-accent underline">{t.common.back}</Link>
      </div>
    );

  async function addFiles(files: FileList) {
    const list = [...files];
    const keep = getKeepOriginal();
    const times: number[] = [];
    let firstId: number | null = null;
    for (let i = 0; i < list.length; i++) {
      setBusy(t.travel.saving(i + 1, list.length));
      const f = list[i];
      const meta = await readPhotoMeta(f);
      const image = keep ? f : await resizeImage(f).catch(() => f);
      const thumb = await makeThumb(f).catch(() => f);
      const pid = await db.photos.add({ tripId: id, image, thumb, ...meta, caption: "", original: keep || image === f, createdAt: Date.now() });
      firstId ??= pid ?? null;
      if (meta.takenAt) times.push(meta.takenAt);
    }
    const patch: Partial<Trip> = {};
    if (!trip!.coverPhotoId && firstId) patch.coverPhotoId = firstId;
    if (!trip!.startDate && times.length) {
      patch.startDate = dayKey(new Date(Math.min(...times)));
      patch.endDate = dayKey(new Date(Math.max(...times)));
    }
    if (Object.keys(patch).length) await db.trips.update(id, patch);
    setBusy(null);
  }

  async function deleteTrip() {
    if (!confirm(t.travel.confirmDeleteTrip(trip!.title))) return;
    await db.transaction("rw", db.trips, db.photos, db.tripItems, async () => {
      await db.photos.where("tripId").equals(id).delete();
      await db.tripItems.where("tripId").equals(id).delete();
      await db.trips.delete(id);
    });
    router.replace("/travel");
  }

  const stage = tripStage(trip, today ?? "9999-12-31");
  const until = today ? daysUntil(trip, today) : null;
  const tab: TripTab = tabState ?? (stage === "past" ? "photos" : "overview");
  const setTab = (x: TripTab) => {
    setTabState(x);
    sessionStorage.setItem(`sukhman-trip-tab-${id}`, x);
  };
  const of = (k: TripItem["kind"]) => (items ?? []).filter((i) => i.kind === k);
  const count = (k: TripItem["kind"]) => [of(k).filter((i) => i.done).length, of(k).length] as const;
  const P = t.plan;
  const days = tripDays(trip);
  const places = of("place");

  return (
    <div className="space-y-5">
      <Link href="/travel" className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {t.nav.travel}</Link>

      {editing ? (
        <TripEditor trip={trip} onDone={() => setEditing(false)} />
      ) : (
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-1">
              {trip.place && <Icon name="pin" size={12} />}
              {trip.place || t.travel.noPlace}
            </p>
            <h1 className="page-title mt-1.5">{trip.title}</h1>
            <p className="mt-1 text-sm text-muted">
              {trip.startDate ? prettyDay(trip.startDate, t.weekdays) : t.common.noDate}
              {trip.endDate && trip.endDate !== trip.startDate ? ` – ${prettyDay(trip.endDate, t.weekdays)}` : ""}
            </p>
            {stage !== "past" && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
                <Icon name="calendar" size={12} />
                {stage === "now" ? P.onTrip : until !== null ? P.inDays(until) : P.noDates}
              </span>
            )}
          </div>
          <button onClick={() => setEditing(true)} className="btn btn-secondary h-9! shrink-0 px-3!">
            <Icon name="edit" size={15} /> {t.common.edit}
          </button>
        </header>
      )}

      <TabBar
        value={tab}
        onChange={setTab}
        tabs={TRIP_TABS.map((x) => [x, P.tabs[x]] as [TripTab, string])}
      />

      {tab === "overview" && (
        <div className="space-y-5">
          <NotesBox trip={trip} placeholder={stage === "past" ? t.travel.notesPh : P.planNotesPh} />
          <div className="grid grid-cols-2 gap-3">
            <SummaryTile icon="shirt" label={P.tabs.outfits} value={P.sumOutfits(of("outfit").length)} onClick={() => setTab("outfits")} />
            <SummaryTile icon="bag" label={P.tabs.packing} value={P.sumPacking(...count("pack"))} onClick={() => setTab("packing")} />
            <SummaryTile icon="compass" label={P.tabs.places} value={P.sumPlaces(...count("place"))} onClick={() => setTab("places")} />
            <SummaryTile icon="camera" label={P.tabs.poses} value={P.sumPoses(...count("pose"))} onClick={() => setTab("poses")} />
            <SummaryTile
              icon="piggy"
              label={P.tabs.budget}
              value={P.sumBudget(money(of("saving").reduce((a, i) => a + (i.amount ?? 0), 0)), trip.budget ? money(trip.budget) : "")}
              onClick={() => setTab("budget")}
            />
            <SummaryTile icon="image" label={P.tabs.photos} value={t.travel.photos(photos?.length ?? 0)} onClick={() => setTab("photos")} />
          </div>
          <button onClick={deleteTrip} className="mx-auto flex items-center gap-1.5 pt-2 text-xs text-danger"><Icon name="trash" size={14} /> {t.travel.deleteTrip}</button>
        </div>
      )}

      {tab === "outfits" && (
        <Board tripId={id} kind="outfit" items={of("outfit")} groups={days.map((d, i) => [d, P.dayN(i + 1, shortDay(d).slice(0, -5))])} />
      )}
      {tab === "packing" && <Packing tripId={id} items={of("pack")} />}
      {tab === "places" && <Board tripId={id} kind="place" items={places} />}
      {tab === "poses" && (
        <Board tripId={id} kind="pose" items={of("pose")} presets={P.poseList} groups={places.map((p) => [String(p.id), p.title])} />
      )}
      {tab === "budget" && today && <Savings trip={trip} items={of("saving")} today={today} />}

      {tab === "photos" && (
        <div className="space-y-5">
      <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => e.target.files?.length && addFiles(e.target.files).finally(() => (e.target.value = ""))} />
      <button className="btn w-full" disabled={!!busy} onClick={() => fileRef.current?.click()}>
        {busy ?? (
          <>
            <Icon name="upload" size={16} /> {t.travel.addPhotos}
          </>
        )}
      </button>

      {groups.map(([k, items]) => (
        <section key={k || "none"}>
          <div className="mb-2 flex items-baseline justify-between">
            <p className="section-title">{k ? prettyDay(k, t.weekdays) : t.travel.undated}</p>
            <span className="text-xs text-muted">{items.length}</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {items.map(({ photo, index }) => (
              <button key={photo.id} onClick={() => setViewIndex(index)} className="relative aspect-square overflow-hidden rounded-md">
                <Thumb blob={photo.thumb} className="h-full w-full" />
                {photo.caption && <span className="absolute inset-x-0 bottom-0 truncate bg-black/40 px-1 text-[10px] text-white">{photo.caption}</span>}
              </button>
            ))}
          </div>
        </section>
      ))}
        </div>
      )}

      {viewIndex !== null && ordered[viewIndex] && (
        <Viewer
          photo={ordered[viewIndex]}
          trip={trip}
          hasPrev={viewIndex > 0}
          hasNext={viewIndex < ordered.length - 1}
          onMove={(n) => setViewIndex(viewIndex + n)}
          onClose={() => setViewIndex(null)}
        />
      )}
    </div>
  );
}

function SummaryTile({ icon, label, value, onClick }: { icon: string; label: string; value: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="card flex flex-col items-start gap-2.5 p-3.5! text-left">
      <span className="icon-tile h-9! w-9!"><Icon name={icon} size={17} /></span>
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-xs text-muted">{value}</span>
      </span>
    </button>
  );
}

function TripEditor({ trip, onDone }: { trip: Trip; onDone: () => void }) {
  const { t } = useT();
  const [f, setF] = useState({ title: trip.title, place: trip.place, startDate: trip.startDate, endDate: trip.endDate, kind: trip.kind ?? "memory" });
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!f.title.trim()) return;
    await db.trips.update(trip.id!, { ...f, title: f.title.trim(), place: f.place.trim() });
    onDone();
  }
  return (
    <form onSubmit={save} className="card space-y-2">
      <Filter
        value={f.kind}
        onChange={(kind) => setF({ ...f, kind })}
        options={[
          ["plan", t.plan.typePlan],
          ["memory", t.plan.typeMemory],
        ]}
      />
      <input className="field" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder={t.travel.name} />
      <input className="field" value={f.place} onChange={(e) => setF({ ...f, place: e.target.value })} placeholder={t.travel.place} />
      <div className="grid grid-cols-2 gap-2">
        <input type="date" className="field" value={f.startDate} onChange={(e) => setF({ ...f, startDate: e.target.value })} />
        <input type="date" className="field" value={f.endDate} min={f.startDate} onChange={(e) => setF({ ...f, endDate: e.target.value })} />
      </div>
      <div className="flex gap-2">
        <button className="btn flex-1">{t.common.save}</button>
        <button type="button" className="btn btn-secondary" onClick={onDone}>{t.common.cancel}</button>
      </div>
    </form>
  );
}

function NotesBox({ trip, placeholder }: { trip: Trip; placeholder: string }) {
  const [notes, setNotes] = useState(trip.notes);
  useEffect(() => setNotes(trip.notes), [trip.id, trip.notes]);
  return (
    <textarea
      className="field min-h-20 resize-none leading-relaxed"
      placeholder={placeholder}
      aria-label={placeholder}
      value={notes}
      onChange={(e) => setNotes(e.target.value)}
      onBlur={() => notes !== trip.notes && db.trips.update(trip.id!, { notes })}
    />
  );
}

function Viewer({
  photo,
  trip,
  hasPrev,
  hasNext,
  onMove,
  onClose,
}: {
  photo: Photo;
  trip: Trip;
  hasPrev: boolean;
  hasNext: boolean;
  onMove: (n: number) => void;
  onClose: () => void;
}) {
  const { t } = useT();
  const url = useObjectUrl(photo.image);
  const [caption, setCaption] = useState(photo.caption);
  useEffect(() => setCaption(photo.caption), [photo.id, photo.caption]);
  const saveCaption = () => caption !== photo.caption && db.photos.update(photo.id!, { caption });

  async function remove() {
    if (!confirm(t.travel.confirmDeletePhoto)) return;
    if (trip.coverPhotoId === photo.id) await db.trips.update(trip.id!, { coverPhotoId: null });
    await db.photos.delete(photo.id!);
    onClose();
  }

  const ext = photo.image.type.split("/")[1] ?? "jpg";
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white">
      <div className="flex items-center justify-between p-3 text-sm">
        <button onClick={() => { saveCaption(); onClose(); }} className="flex items-center gap-1 px-2 py-1"><Icon name="x" size={18} /> {t.travel.close}</button>
        <span className="text-white/60">{photo.takenAt ? new Date(photo.takenAt).toLocaleString() : ""}</span>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {url && <img src={url} alt={photo.caption} className="max-h-full max-w-full object-contain" />}
        {hasPrev && <button onClick={() => { saveCaption(); onMove(-1); }} className="absolute left-0 top-0 h-full w-1/4 text-left pl-2 text-white/60"><Icon name="chevron-left" size={28} /></button>}
        {hasNext && <button onClick={() => { saveCaption(); onMove(1); }} className="absolute right-0 top-0 h-full w-1/4 text-right pr-2 text-white/60 flex justify-end items-center"><Icon name="chevron-right" size={28} /></button>}
      </div>
      <div className="space-y-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <input
          className="w-full rounded-xl bg-white/10 px-3 py-2 text-sm outline-none placeholder:text-white/40"
          placeholder={t.travel.captionPh}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          onBlur={saveCaption}
        />
        {photo.lat !== null && photo.lng !== null && (
          <p className="flex items-center gap-1 text-[11px] text-white/50"><Icon name="pin" size={12} /> {t.travel.locationSaved} ({photo.lat.toFixed(3)}, {photo.lng.toFixed(3)})</p>
        )}
        <div className="flex gap-2 text-xs">
          <button onClick={() => db.trips.update(trip.id!, { coverPhotoId: photo.id! })} className="flex-1 rounded-lg bg-white/10 py-2.5">
            {trip.coverPhotoId === photo.id ? t.travel.coverPhoto : t.travel.makeCover}
          </button>
          <button onClick={() => downloadBlob(photo.image, `${trip.title}-${photo.id}.${ext}`)} className="flex-1 rounded-lg bg-white/10 py-2.5">{t.travel.download}</button>
          <button onClick={remove} className="flex-1 rounded-lg bg-white/10 py-2.5 text-red-300">{t.common.delete}</button>
        </div>
      </div>
    </div>
  );
}
