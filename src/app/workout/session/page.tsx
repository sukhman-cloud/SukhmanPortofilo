"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type ExKind, type WorkSet, type Workout } from "@/lib/db";
import { UNKNOWN, blankSet, entryText, exerciseMap, lastSets } from "@/lib/workout";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import ExercisePicker from "@/components/workout/ExercisePicker";
import { Filter } from "@/components/trip/ui";
import { LIB, burned, type FitProfile } from "@/lib/fit/plan";
import { coachTip } from "@/lib/fit/coach";
import { nextRung } from "@/lib/fit/ladder";
import { ART } from "@/lib/fit/poses";
import { MovingFigure } from "@/components/fit/Figure";

export default function SessionWrapper() {
  return (
    <Suspense>
      <Session />
    </Suspense>
  );
}

function Session() {
  const { t } = useT();
  const W = t.workout;
  const router = useRouter();
  const id = Number(useSearchParams().get("id"));
  const [w, setW] = useState<Workout | null | undefined>(undefined);
  const [picking, setPicking] = useState(false);
  const [saved, setSaved] = useState(false);
  const [restEnd, setRestEnd] = useState<{ end: number; total: number } | null>(null);
  const [now, setNow] = useState(Date.now());
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? null);
  useEffect(() => {
    if (!restEnd) return;
    const iv = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= restEnd.end) {
        navigator.vibrate?.(300);
        setRestEnd(null);
      }
    }, 250);
    return () => clearInterval(iv);
  }, [restEnd]);
  const custom = useLiveQuery(() => db.exercises.toArray()) ?? [];
  const all = useLiveQuery(() => db.workouts.toArray()) ?? [];
  const map = exerciseMap(custom);

  useEffect(() => {
    db.workouts.get(id).then((x) => setW(x ?? null));
  }, [id]);

  if (w === undefined) return null;
  if (w === null)
    return (
      <div className="card text-center">
        Not found. <Link href="/workout" className="text-accent underline">{t.common.back}</Link>
      </div>
    );

  const update = (patch: Partial<Workout>) => {
    setW({ ...w, ...patch });
    db.workouts.update(id, patch);
  };
  const setEntries = (entries: Workout["entries"]) => update({ entries });
  const setSet = (ei: number, si: number, patch: Partial<WorkSet>) => {
    if (patch.done && !w.entries[ei].sets[si].done) {
      const total = w.entries[ei].rest ?? 60;
      if (total > 0) setRestEnd({ end: Date.now() + total * 1000, total });
    }
    setEntries2(ei, si, patch);
  };
  const setEntries2 = (ei: number, si: number, patch: Partial<WorkSet>) =>
    setEntries(w.entries.map((e, i) => (i !== ei ? e : { ...e, sets: e.sets.map((s, j) => (j !== si ? s : { ...s, ...patch })) })));

  function addExercise(ex: string) {
    const kind = (map.get(ex) ?? UNKNOWN).kind;
    const last = lastSets(all, ex, id);
    const sets = last ? last.map((s) => ({ ...s, done: false })) : Array.from({ length: kind === "reps" ? 3 : 1 }, () => blankSet(kind));
    setEntries([...w!.entries, { ex, sets }]);
  }

  async function remove() {
    if (!confirm(W.confirmDelete)) return;
    await db.workouts.delete(id);
    router.replace("/workout");
  }

  return (
    <div className="space-y-5">
      <Link href="/workout" className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {W.title}</Link>

      <section className="card space-y-3">
        <input
          className="w-full bg-transparent font-serif text-2xl font-semibold outline-none placeholder:text-faint"
          placeholder={W.titlePh}
          aria-label={W.titlePh}
          value={w.title}
          onChange={(e) => update({ title: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-2">
          <label className="text-xs text-muted">
            {W.date}
            <input type="date" className="field mt-1" value={w.day} onChange={(e) => e.target.value && update({ day: e.target.value })} />
          </label>
          <label className="text-xs text-muted">
            {W.duration}
            <input
              className="field mt-1"
              inputMode="numeric"
              value={w.minutes ?? ""}
              onChange={(e) => update({ minutes: Number(e.target.value.replace(/\D/g, "")) || null })}
            />
          </label>
        </div>
      </section>

      {w.entries.length === 0 && <p className="card text-center text-sm text-muted">{W.emptySession}</p>}

      {w.entries.map((e, ei) => {
        const info = map.get(e.ex) ?? UNKNOWN;
        const last = lastSets(all, e.ex, id);
        return (
          <section key={ei} className="card space-y-3 p-3.5!">
            <div className="flex items-start justify-between gap-2">
              {(() => {
                const art = ART[LIB.get(e.ex)?.name ?? ""];
                return art ? (
                  <Link href={`/workout/exercise?key=${e.ex}`} className="shrink-0 rounded-lg bg-bg" aria-label={`${info.name} info`}>
                    <MovingFigure frames={art.frames} size={72} />
                  </Link>
                ) : null;
              })()}
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 font-semibold">
                  {info.name}
                  {LIB.has(e.ex) && (
                    <Link href={`/workout/exercise?key=${e.ex}`} className="text-faint" aria-label={`${info.name} info`}>
                      <Icon name="question" size={15} />
                    </Link>
                  )}
                </p>
                {e.target && <p className="text-xs font-medium text-accent">{e.target}{e.rest ? ` · ${t.fit.restS(e.rest)}` : ""}</p>}
                <p className="text-xs text-muted">{last ? W.lastTime(entryText(info.kind, last)) : W.cats[info.cat]}</p>
                {(() => {
                  const up = profile ? nextRung(e.ex, profile.equip) : undefined;
                  const tip = coachTip(info.kind, last, e.target, !(LIB.get(e.ex)?.equip.length), t.fit.coach, up ? up.name : up === null ? null : undefined);
                  return tip ? <p className="mt-1 flex gap-1.5 text-xs text-ink"><Icon name="sparkle" size={12} className="mt-0.5 shrink-0 text-accent" />{tip}</p> : null;
                })()}
              </div>
              <button
                onClick={() => setEntries(w.entries.filter((_, i) => i !== ei))}
                className="grid h-8 w-8 place-items-center rounded-lg text-faint"
                aria-label={`${W.removeExercise} ${info.name}`}
              >
                <Icon name="x" size={16} />
              </button>
            </div>

            <SetTable kind={info.kind} bodyweight={!(LIB.get(e.ex)?.equip.length)} sets={e.sets} name={info.name} onSet={(si, p) => setSet(ei, si, p)} onRemove={(si) => setEntries(w.entries.map((x, i) => (i !== ei ? x : { ...x, sets: x.sets.filter((_, j) => j !== si) })))} />

            <button
              onClick={() => {
                const prev = e.sets[e.sets.length - 1];
                setEntries(w.entries.map((x, i) => (i !== ei ? x : { ...x, sets: [...x.sets, prev ? { ...prev, done: false } : blankSet(info.kind)] })));
              }}
              className="flex w-full items-center justify-center gap-1 rounded-lg bg-bg py-2 text-xs font-medium text-muted"
            >
              <Icon name="plus" size={14} /> {W.addSet}
            </button>
          </section>
        );
      })}

      <button className="btn btn-secondary w-full" onClick={() => setPicking(true)}>
        <Icon name="plus" size={16} /> {W.addExercise}
      </button>

      <section className="card space-y-3">
        <p className="text-sm text-muted">{W.feel}</p>
        <Filter
          value={w.feel === null ? "" : String(w.feel)}
          onChange={(v) => update({ feel: Number(v) })}
          options={W.feels.map((f, i) => [String(i), f] as [string, string])}
        />
        <textarea className="field min-h-20 resize-none" placeholder={W.notePh} aria-label={W.notePh} value={w.note} onChange={(e) => update({ note: e.target.value })} />
      </section>

      {profile && w.minutes ? (
        <p className="text-center text-sm text-muted">
          ~{burned(
            w.entries.length ? w.entries.reduce((a, e) => a + (LIB.get(e.ex)?.met ?? 4), 0) / w.entries.length : 4,
            profile.weight,
            w.minutes,
          )} kcal
        </p>
      ) : null}

      <div className="space-y-2">
        <button className="btn w-full" onClick={() => router.push("/workout")}>
          <Icon name="check" size={16} /> {W.finish}
        </button>
        {w.entries.length > 0 && (
          <button
            className="btn btn-secondary w-full"
            disabled={saved}
            onClick={async () => {
              await db.routines.add({ name: w.title.trim() || W.workoutTitle, exs: w.entries.map((e) => e.ex), createdAt: Date.now() });
              setSaved(true);
            }}
          >
            {saved ? W.savedRoutine : W.saveAsRoutine}
          </button>
        )}
      </div>
      <button onClick={remove} className="mx-auto flex items-center gap-1.5 pt-2 text-xs text-danger"><Icon name="trash" size={14} /> {W.deleteWorkout}</button>

      {restEnd && (
        <div className="fixed inset-x-0 bottom-[4.5rem] z-40 mx-auto max-w-md px-4">
          <div className="card flex items-center gap-3 border-ink/10 p-3! shadow-lg">
            <span className="font-serif text-2xl font-semibold tabular-nums">{Math.max(0, Math.ceil((restEnd.end - now) / 1000))}s</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(0, ((restEnd.end - now) / (restEnd.total * 1000)) * 100)}%` }} />
            </div>
            <button onClick={() => setRestEnd(null)} className="text-sm font-medium text-muted">Skip</button>
          </div>
        </div>
      )}

      {picking && <ExercisePicker map={map} selected={w.entries.map((e) => e.ex)} onPick={addExercise} onClose={() => setPicking(false)} />}
    </div>
  );
}

function Num({ value, onChange, label, decimal }: { value: number | null | undefined; onChange: (v: number | null) => void; label: string; decimal?: boolean }) {
  const [text, setText] = useState(value != null ? String(value) : "");
  useEffect(() => {
    if ((value ?? null) !== (text === "" ? null : Number(text))) setText(value != null ? String(value) : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <input
      className="h-9 w-full min-w-0 rounded-lg border border-line bg-bg text-center text-sm outline-none focus:border-accent"
      inputMode={decimal ? "decimal" : "numeric"}
      aria-label={label}
      value={text}
      onChange={(e) => {
        const v = e.target.value.replace(decimal ? /[^\d.]/g : /\D/g, "");
        setText(v);
        onChange(v === "" || v === "." ? null : Number(v));
      }}
    />
  );
}

function SetTable({
  bodyweight,
  kind,
  sets,
  name,
  onSet,
  onRemove,
}: {
  kind: ExKind;
  bodyweight: boolean;
  sets: WorkSet[];
  name: string;
  onSet: (i: number, p: Partial<WorkSet>) => void;
  onRemove: (i: number) => void;
}) {
  const { t } = useT();
  const W = t.workout;
  // Bodyweight moves have no weight to log, so we don't ask for one.
  const noKg = kind === "reps" && bodyweight;
  const cols = kind === "reps" ? (noKg ? [W.reps, ""] : [W.kg, W.reps]) : kind === "time" ? [W.min, W.sec] : [W.min, W.km];
  const grid = noKg ? "grid-cols-[2rem_1fr_2.25rem_1.5rem]" : "grid-cols-[2rem_1fr_1fr_2.25rem_1.5rem]";
  return (
    <div className="space-y-1.5">
      <div className={`grid ${grid} items-center gap-2 text-[10px] font-medium tracking-wide text-faint uppercase`}>
        <span>{W.set}</span>
        <span className="text-center">{cols[0]}</span>
        {!noKg && <span className="text-center">{cols[1]}</span>}
        <span />
        <span />
      </div>
      {sets.map((s, i) => (
        <div key={i} className={`grid ${grid} items-center gap-2 ${s.done ? "opacity-70" : ""}`}>
          <span className="text-sm text-muted">{i + 1}</span>
          {kind === "reps" && (
            <>
              {!noKg && <Num decimal value={s.kg} label={`${name} ${W.set} ${i + 1} ${W.kg}`} onChange={(v) => onSet(i, { kg: v })} />}
              <Num value={s.reps} label={`${name} ${W.set} ${i + 1} ${W.reps}`} onChange={(v) => onSet(i, { reps: v })} />
            </>
          )}
          {kind === "time" && (
            <>
              <Num value={s.sec != null ? Math.floor(s.sec / 60) : null} label={`${name} ${W.set} ${i + 1} ${W.min}`} onChange={(v) => onSet(i, { sec: (v ?? 0) * 60 + ((s.sec ?? 0) % 60) || null })} />
              <Num value={s.sec != null ? s.sec % 60 : null} label={`${name} ${W.set} ${i + 1} ${W.sec}`} onChange={(v) => onSet(i, { sec: Math.floor((s.sec ?? 0) / 60) * 60 + Math.min(59, v ?? 0) || null })} />
            </>
          )}
          {kind === "cardio" && (
            <>
              <Num decimal value={s.min} label={`${name} ${W.set} ${i + 1} ${W.min}`} onChange={(v) => onSet(i, { min: v })} />
              <Num decimal value={s.km} label={`${name} ${W.set} ${i + 1} ${W.km}`} onChange={(v) => onSet(i, { km: v })} />
            </>
          )}
          <button
            onClick={() => onSet(i, { done: !s.done })}
            aria-pressed={s.done}
            aria-label={`${name} ${W.set} ${i + 1} done`}
            className={`grid h-9 w-9 place-items-center rounded-lg border ${s.done ? "border-fertile bg-fertile text-white" : "border-line text-faint"}`}
          >
            <Icon name="check" size={16} strokeWidth={2.2} />
          </button>
          <button onClick={() => onRemove(i)} className="text-faint" aria-label={`${name} remove ${W.set} ${i + 1}`}>
            <Icon name="x" size={14} />
          </button>
        </div>
      ))}
      {/* Reps in reserve on the last set. With bodyweight there is no kg to add, so this
          is the signal the progression engine uses to decide "harder version next time". */}
      {kind === "reps" && sets.some((s) => s.done) && (
        <div className="pt-1">
          <p className="text-[11px] text-muted">{W.rirQ}</p>
          <div className="mt-1.5 flex gap-1.5">
            {[0, 1, 2, 3].map((v) => {
              const li = sets.length - 1;
              const on = sets[li]?.rir === v;
              return (
                <button
                  key={v}
                  onClick={() => onSet(li, { rir: on ? null : v })}
                  className={`h-10 flex-1 rounded-lg border text-sm transition ${on ? "border-accent bg-accent-soft font-semibold" : "border-line text-muted"}`}
                >
                  {v === 3 ? "3+" : v}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
