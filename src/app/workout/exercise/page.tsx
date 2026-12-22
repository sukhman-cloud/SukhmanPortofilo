"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { LIB, dose, type FitProfile } from "@/lib/fit/plan";
import { entryText, sessionValue, valueText } from "@/lib/workout";
import { shortDay } from "@/lib/date";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { exKey } from "@/lib/fit/plan";
import { nextRung, prevRung, rungOf } from "@/lib/fit/ladder";
import Figure, { MovingFigure, fitBox } from "@/components/fit/Figure";
import { ART, type ExerciseArt } from "@/lib/fit/poses";
import { patchFitDay, emptyFitDay } from "@/components/fit/useFit";

export default function Wrapper() {
  return (
    <Suspense>
      <ExercisePage />
    </Suspense>
  );
}

function List({ title, items, icon, tone }: { title: string; items: string[]; icon: string; tone?: string }) {
  if (!items.length) return null;
  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <ul className="card space-y-2.5">
        {items.map((x, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
            <Icon name={icon} size={15} className={`mt-1 shrink-0 ${tone ?? "text-accent"}`} />
            {x}
          </li>
        ))}
      </ul>
    </section>
  );
}

function StepGuide({ steps, art }: { steps: string[]; art: ExerciseArt }) {
  const { t } = useT();
  const F = t.fit;
  const [i, setI] = useState(-1); // -1 = watch the whole move
  const frame = art.frames[art.steps[i] ?? 0] ?? art.frames[0];
  const box = fitBox(art.frames);
  return (
    <section className="card space-y-3">
      <div className="flex items-center justify-between">
        <p className="section-title">{i < 0 ? F.watchMove : F.stepOf(i + 1, steps.length)}</p>
        {i >= 0 && <button className="text-xs font-medium text-accent" onClick={() => setI(-1)}>{F.watchMove}</button>}
      </div>
      <div className="grid place-items-center rounded-xl bg-bg py-2">
        {i < 0 ? <MovingFigure frames={art.frames} size={260} /> : <Figure pose={frame} size={260} box={box} />}
      </div>
      {i >= 0 ? (
        <p className="flex min-h-12 gap-3 text-[15px] leading-relaxed">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-xs font-semibold text-white">{i + 1}</span>
          {steps[i]}
        </p>
      ) : (
        <p className="text-sm text-muted">{F.watchHint}</p>
      )}
      <div className="flex justify-center gap-1.5" aria-hidden>
        {steps.map((_, j) => (
          <span key={j} className={`h-1.5 rounded-full ${j === i ? "w-5 bg-ink" : "w-1.5 bg-line"}`} />
        ))}
      </div>
      <div className="flex gap-2">
        <button className="btn btn-secondary flex-1" disabled={i <= 0} onClick={() => setI(i - 1)}>
          <Icon name="chevron-left" size={16} /> {F.prevStep}
        </button>
        <button className="btn flex-1" disabled={i >= steps.length - 1} onClick={() => setI(i + 1)}>
          {i < 0 ? F.startSteps : F.nextStep} <Icon name="chevron-right" size={16} />
        </button>
      </div>
    </section>
  );
}

function ExercisePage() {
  const { t } = useT();
  const F = t.fit;
  const key = useSearchParams().get("key") ?? "";
  const today = useToday();
  const e = LIB.get(key);
  const profile = useLiveQuery(async () => ((await db.meta.get("fitProfile"))?.value as FitProfile | undefined) ?? null);
  const workouts = useLiveQuery(() => db.workouts.toArray()) ?? [];
  const fitDay = useLiveQuery(async () => (today ? ((await db.fitDays.get(today)) ?? emptyFitDay(today)) : null), [today]);
  const [added, setAdded] = useState(false);

  if (!e)
    return (
      <div className="card text-center">
        Not found. <Link href="/workout" className="text-accent underline">{t.common.back}</Link>
      </div>
    );

  const d = profile ? dose(e, profile) : null;
  const mine = profile?.pain.filter((p) => e.avoid.includes(p)) ?? [];
  const sessions = workouts
    .filter((w) => w.entries.some((x) => x.ex === key))
    .sort((a, b) => b.day.localeCompare(a.day))
    .map((w) => ({ day: w.day, sets: w.entries.find((x) => x.ex === key)!.sets }))
    .filter((s) => sessionValue(e.kind, s.sets) > 0);
  const best = sessions.reduce((a, s) => Math.max(a, sessionValue(e.kind, s.sets)), 0);
  const isAdded = added || !!fitDay?.extra.includes(key);

  return (
    <div className="space-y-6">
      <button onClick={() => history.back()} className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {t.common.back}</button>

      <header className="space-y-3">
        <p className="eyebrow">{F.parts[e.part]}</p>
        <h1 className="page-title">{e.name}</h1>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-accent">{F.levels[e.level - 1]}</span>
          <span className="rounded-full bg-surface px-2.5 py-1 text-muted ring-1 ring-line">
            {e.equip.length ? e.equip.map((q) => F.equip[q]).join(", ") : F.noEquip}
          </span>
          {e.muscles.map((m) => (
            <span key={m} className="rounded-full bg-surface px-2.5 py-1 text-muted ring-1 ring-line">{m}</span>
          ))}
        </div>
      </header>

      <section className="card flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow text-[10px]!">{F.suggested}</p>
          <p className="mt-1 font-semibold">{d ? `${d.sets} × ${d.reps}` : e.reps}</p>
          {d && d.rest > 0 && <p className="text-xs text-muted">{F.restS(d.rest)}</p>}
        </div>
        {sessions.length > 0 && (
          <div className="text-right">
            <p className="eyebrow text-[10px]!">{F.yourBest}</p>
            <p className="mt-1 font-semibold">{valueText(e.kind, best, sessions.flatMap((s) => s.sets))}</p>
          </div>
        )}
      </section>

      {mine.length > 0 && (
        <p className="flex gap-2 rounded-xl bg-period-soft px-3.5 py-3 text-sm text-period">
          <Icon name="heart" size={16} className="mt-0.5 shrink-0" />
          {F.avoidFor(mine.map((p) => F.pain[p].toLowerCase()).join(", "))}
        </p>
      )}

      {ART[e.name] && <StepGuide steps={e.steps} art={ART[e.name]} />}

      <section>
        <SectionTitle>{ART[e.name] ? F.allSteps : F.howTo}</SectionTitle>
        <ol className="card space-y-3">
          {e.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-semibold text-white">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </section>

      <List title={F.formTips} items={e.tips} icon="check" />
      <List title={F.mistakes} items={e.mistakes} icon="x" tone="text-danger" />

      {(() => {
        const r = rungOf(key);
        if (!r) return null;
        const have = profile?.equip ?? [];
        const up = nextRung(key, have);
        const down = prevRung(key, have);
        const L = F.ladder;
        return (
          <section>
            <SectionTitle>{L.title}</SectionTitle>
            <div className="card space-y-3">
              <p className="text-xs text-muted">{L.where(r.step, r.total)}</p>
              <ol className="space-y-1.5">
                {r.names.map((n, i) => {
                  const here = i + 1 === r.step;
                  return (
                    <li key={n} className="flex items-center gap-2.5">
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${here ? "bg-ink text-white" : "bg-bg text-faint"}`}>{i + 1}</span>
                      {here ? (
                        <span className="text-sm font-semibold">{n}</span>
                      ) : (
                        <Link href={`/workout/exercise?key=${exKey(n)}`} className="text-sm text-muted">{n}</Link>
                      )}
                    </li>
                  );
                })}
              </ol>
              <div className="space-y-1.5 border-t border-line pt-3 text-sm leading-relaxed">
                {up ? <p><span className="font-medium">{L.up}:</span> {up.name}</p> : <p className="text-muted">{L.atTop}</p>}
                {down && <p><span className="font-medium">{L.down}:</span> {down.name}</p>}
              </div>
              <p className="text-[11px] leading-relaxed text-faint">{L.note}</p>
            </div>
          </section>
        );
      })()}

      <section>
        <SectionTitle>{F.safety}</SectionTitle>
        <div className="card space-y-2 text-sm leading-relaxed">
          <p>{e.avoid.length ? F.avoidFor(e.avoid.map((p) => F.pain[p].toLowerCase()).join(", ")) : F.safeFor}</p>
          {e.easier && <p><span className="font-medium">{F.easier}:</span> {e.easier}</p>}
          {e.harder && <p><span className="font-medium">{F.harder}:</span> {e.harder}</p>}
        </div>
      </section>

      {sessions.length > 0 && (
        <section>
          <SectionTitle>{t.workout.tabs.history}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {sessions.slice(0, 8).map((s, i) => (
              <div key={i} className="flex justify-between px-4 py-2.5 text-sm">
                <span className="text-muted">{shortDay(s.day)}</span>
                <span>{entryText(e.kind, s.sets)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {today && (
        <button
          className="btn w-full"
          disabled={isAdded}
          onClick={async () => {
            await patchFitDay(today, { extra: [...new Set([...(fitDay?.extra ?? []), key])] });
            setAdded(true);
          }}
        >
          <Icon name={isAdded ? "check" : "plus"} size={16} /> {isAdded ? F.added : F.addToToday}
        </button>
      )}
    </div>
  );
}
