"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Trip } from "@/lib/db";
import { shortDay } from "@/lib/date";
import Thumb from "@/components/Thumb";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { useT } from "@/lib/i18n";
import { useToday } from "@/lib/hooks";
import { daysUntil, money, tripStage } from "@/lib/tripPlan";
import { Filter, Progress } from "@/components/trip/ui";

function tripDates(t: Trip) {
  if (!t.startDate) return "";
  if (!t.endDate || t.endDate === t.startDate) return shortDay(t.startDate);
  return `${shortDay(t.startDate)} – ${shortDay(t.endDate)}`;
}

function PlanCard({ trip, today }: { trip: Trip; today: string }) {
  const { t } = useT();
  const P = t.plan;
  const items = useLiveQuery(() => db.tripItems.where("tripId").equals(trip.id!).toArray(), [trip.id]) ?? [];
  const pack = items.filter((i) => i.kind === "pack");
  const saved = items.filter((i) => i.kind === "saving").reduce((a, i) => a + (i.amount ?? 0), 0);
  const until = daysUntil(trip, today);
  const now = tripStage(trip, today) === "now";
  return (
    <Link href={`/travel/trip?id=${trip.id}`} className="card block space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">{trip.title}</p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-muted">
            {trip.place && <Icon name="pin" size={14} />}
            {[trip.place, tripDates(trip)].filter(Boolean).join(" · ") || P.noDates}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
          {now ? P.onTrip : until !== null ? P.inDays(until) : P.noDates}
        </span>
      </div>
      {pack.length > 0 && <Progress value={pack.filter((i) => i.done).length} total={pack.length} label={P.sumPacking(pack.filter((i) => i.done).length, pack.length)} />}
      {(trip.budget ?? 0) > 0 && <Progress value={saved} total={trip.budget!} label={P.sumBudget(money(saved), money(trip.budget!))} />}
    </Link>
  );
}

function TripCard({ trip }: { trip: Trip }) {
  const { t } = useT();
  const cover = useLiveQuery(
    async () => {
      if (trip.coverPhotoId) {
        const p = await db.photos.get(trip.coverPhotoId);
        if (p) return p.thumb;
      }
      return (await db.photos.where("tripId").equals(trip.id!).first())?.thumb ?? null;
    },
    [trip.id, trip.coverPhotoId],
  );
  const count = useLiveQuery(() => db.photos.where("tripId").equals(trip.id!).count(), [trip.id]);
  return (
    <Link href={`/travel/trip?id=${trip.id}`} className="card block overflow-hidden p-0!">
      {cover ? (
        <Thumb blob={cover} className="aspect-[16/9] w-full" />
      ) : (
        <div className="grid aspect-[16/9] place-items-center bg-accent-soft text-accent">
          <Icon name="image" size={28} strokeWidth={1.3} />
        </div>
      )}
      <div className="flex items-end justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="truncate font-semibold">{trip.title}</p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-muted">
            {trip.place && <Icon name="pin" size={14} />}
            {[trip.place, tripDates(trip)].filter(Boolean).join(" · ") || t.common.noDate}
          </p>
        </div>
        <span className="shrink-0 text-xs text-muted">{t.travel.photos(count ?? 0)}</span>
      </div>
    </Link>
  );
}

export default function TravelPage() {
  const { t } = useT();
  const router = useRouter();
  const trips = useLiveQuery(() => db.trips.toArray());
  const [adding, setAdding] = useState(false);
  const today = useToday();
  const [form, setForm] = useState({ title: "", place: "", startDate: "", endDate: "", kind: "plan" as "plan" | "memory" });
  const [view, setView] = useState<"upcoming" | "memories" | null>(null);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) return;
    const id = await db.trips.add({ ...form, title: form.title.trim(), place: form.place.trim(), notes: "", coverPhotoId: null, createdAt: Date.now() });
    router.push(`/travel/trip?id=${id}`);
  }

  if (!today) return null;
  const all = trips ?? [];
  const upcoming = all
    .filter((x) => tripStage(x, today) !== "past")
    .sort((a, b) => (a.startDate || "9999").localeCompare(b.startDate || "9999") || a.createdAt - b.createdAt);
  const memories = all
    .filter((x) => tripStage(x, today) === "past")
    .sort((a, b) => (b.startDate || "0").localeCompare(a.startDate || "0") || b.createdAt - a.createdAt);
  const shown = view ?? (upcoming.length || !memories.length ? "upcoming" : "memories");
  const P = t.plan;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.travel.eyebrow}
        title={t.nav.travel}
        subtitle={t.travel.subtitle}
        action={
          !adding && (
            <button onClick={() => setAdding(true)} className="btn shrink-0">
              <Icon name="plus" size={16} /> {t.travel.trip}
            </button>
          )
        }
      />

      {adding && (
        <form onSubmit={create} className="card space-y-3">
          <p className="section-title">{t.travel.newTrip}</p>
          <Filter
            value={form.kind}
            onChange={(kind) => setForm({ ...form, kind })}
            options={[
              ["plan", P.typePlan],
              ["memory", P.typeMemory],
            ]}
          />
          <input className="field" placeholder={t.travel.namePh} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} autoFocus />
          <input className="field" placeholder={t.travel.placePh} value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs text-muted">
              {t.travel.start}
              <input type="date" className="field mt-1" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            </label>
            <label className="text-xs text-muted">
              {t.travel.end}
              <input type="date" className="field mt-1" value={form.endDate} min={form.startDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            </label>
          </div>
          {form.kind === "memory" && <p className="text-xs text-muted">{t.travel.datesHint}</p>}
          <div className="flex gap-2">
            <button className="btn flex-1" disabled={!form.title.trim()}>{t.common.create}</button>
            <button type="button" className="btn btn-secondary" onClick={() => setAdding(false)}>{t.common.cancel}</button>
          </div>
        </form>
      )}

      <Filter
        value={shown}
        onChange={setView}
        options={[
          ["upcoming", `${P.upcoming} ${upcoming.length}`],
          ["memories", `${P.memories} ${memories.length}`],
        ]}
      />

      {trips && (shown === "upcoming" ? upcoming : memories).length === 0 && !adding && (
        <div className="card flex flex-col items-center gap-3 py-10 text-center">
          <span className="icon-tile h-12! w-12!"><Icon name={shown === "upcoming" ? "bag" : "camera"} size={22} /></span>
          <p className="font-medium">{shown === "upcoming" ? P.noUpcoming : P.noMemories}</p>
          <p className="max-w-64 text-sm text-muted">{shown === "upcoming" ? P.noUpcomingHint : P.noMemoriesHint}</p>
        </div>
      )}
      <div className="space-y-3">
        {shown === "upcoming"
          ? upcoming.map((x) => <PlanCard key={x.id} trip={x} today={today} />)
          : memories.map((x) => <TripCard key={x.id} trip={x} />)}
      </div>
    </div>
  );
}
