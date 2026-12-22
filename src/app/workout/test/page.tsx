"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";
import { dayKey } from "@/lib/date";
import { DEFAULT_PROFILE, whtr, type FitProfile } from "@/lib/fit/plan";
import { TEST_ITEMS, TEST_SOURCES, bandOf, emptyTest, filledCount, type FitTest, type TestKey } from "@/lib/fit/test";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";

export default function TestDay() {
  const { t } = useT();
  const T = t.fit.test;
  const router = useRouter();
  const today = dayKey();
  const [test, setTest] = useState<FitTest | null>(null);
  const [profile, setProfile] = useState<FitProfile | null>(null);
  const [prev, setPrev] = useState<FitTest | null>(null);
  const [waist, setWaist] = useState<number | null>(null);
  const [open, setOpen] = useState<TestKey | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    (async () => {
      const [p, mine, all, bodies] = await Promise.all([
        db.meta.get("fitProfile"),
        db.fitTests.get(today),
        db.fitTests.toArray(),
        db.bodyLogs.orderBy("day").reverse().limit(30).toArray(),
      ]);
      setProfile((p?.value as FitProfile) ?? DEFAULT_PROFILE);
      setTest(mine ?? emptyTest(today));
      const older = all.filter((x) => x.day < today && filledCount(x) > 0).sort((a, b) => b.day.localeCompare(a.day));
      setPrev(older[0] ?? null);
      setWaist(bodies.find((b) => b.waist != null)?.waist ?? null);
      setStarted(!!mine && filledCount(mine) > 0);
    })();
  }, [today]);

  if (!test || !profile) return null;

  const set = (k: TestKey, v: number | null) => setTest({ ...test, [k]: v });

  async function save() {
    await db.fitTests.put({ ...test!, createdAt: test!.createdAt || Date.now() });
    router.push("/workout");
  }

  const wh = waist != null && profile.height ? whtr(waist, profile.height) : null;

  if (!started) {
    return (
      <div className="space-y-5 pb-4">
        <PageHeader eyebrow={T.title} title={T.title} subtitle={T.sub} />
        <section className="card space-y-3">
          <p className="text-sm leading-relaxed">{T.why}</p>
          <p className="text-xs leading-relaxed text-muted">{T.doctor}</p>
        </section>
        <section className="card space-y-2">
          <p className="section-title">{T.before}</p>
          <ul className="space-y-2">
            {T.beforeList.map((x, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed">
                <Icon name="check" size={14} className="mt-1 shrink-0 text-accent" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </section>
        <button className="btn w-full" onClick={() => setStarted(true)}>{T.cta}</button>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-4">
      <PageHeader eyebrow={T.title} title={T.title} subtitle={T.sub} />

      {!prev && <p className="card bg-accent-soft! text-sm leading-relaxed">{T.firstNote}</p>}

      {TEST_ITEMS.map((item) => {
        const I = T.items[item.key];
        const v = test[item.key];
        const last = prev?.[item.key] ?? null;
        const band = v != null && v > 0 ? bandOf(item.key, v, profile.age) : null;
        const note = "note" in I ? I.note : null;
        return (
          <section key={item.key} className="card space-y-3">
            <div>
              <p className="font-serif text-lg font-semibold">{I.name}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{I.measures}</p>
            </div>

            <button
              className="flex w-full items-center justify-between gap-2 rounded-lg bg-bg px-3 py-2 text-left text-xs font-medium"
              onClick={() => setOpen(open === item.key ? null : item.key)}
            >
              <span>{T.howTo}</span>
              <Icon name={open === item.key ? "chevron-up" : "chevron-down"} size={14} />
            </button>
            {open === item.key && (
              <div className="space-y-2">
                <p className="text-sm leading-relaxed">{I.how}</p>
                {note && <p className="text-xs leading-relaxed text-muted">{note}</p>}
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                className="field w-28 text-center tabular-nums"
                type="number"
                inputMode="numeric"
                min={0}
                max={item.max}
                value={v ?? ""}
                placeholder="–"
                onChange={(e) => {
                  const n = e.target.value === "" ? null : Math.min(item.max, Math.max(0, Math.round(Number(e.target.value))));
                  set(item.key, Number.isFinite(n as number) ? n : null);
                }}
              />
              <span className="text-sm text-muted">{I.unit}</span>
              {v != null && (
                <button className="ml-auto text-xs text-faint underline" onClick={() => set(item.key, null)}>{T.skip}</button>
              )}
            </div>

            {last != null && <p className="text-xs text-muted">{T.yourLast(`${last} ${I.unit}`)}</p>}

            {band && (
              <p className={`text-xs font-medium ${band === "strong" ? "text-fertile" : band === "typical" ? "text-accent" : "text-period"}`}>
                {("bands" in I ? I.bands : T.bands)[band]}
              </p>
            )}
          </section>
        );
      })}

      <section className="card space-y-1">
        <p className="section-title">{T.whtr}</p>
        {wh ? (
          <>
            <p className="font-serif text-2xl font-semibold tabular-nums">{wh.value.toFixed(2)}</p>
            <p className="text-xs text-muted">{t.fit.whtrBands[wh.band]} · {T.whtrFrom}</p>
          </>
        ) : (
          <p className="text-sm text-muted">{T.whtrNone}</p>
        )}
      </section>

      {TEST_ITEMS.some((i) => !i.hasBand) && (
        <p className="px-1 text-[11px] leading-relaxed text-faint">
          <b>{TEST_ITEMS.filter((i) => !i.hasBand).map((i) => T.items[i.key].name).join(" · ")}:</b> {T.noBandNote}
        </p>
      )}

      <button className="btn w-full" onClick={save} disabled={filledCount(test) === 0}>{T.save}</button>

      <p className="text-[11px] leading-relaxed text-faint">
        {T.sources}: {TEST_SOURCES.join(" · ")}
      </p>
    </div>
  );
}
