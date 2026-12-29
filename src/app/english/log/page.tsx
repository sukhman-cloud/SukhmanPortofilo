"use client";

import Link from "next/link";
import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import { CRITERIA } from "@/lib/english/content";

/**
 * Her mistake log and her own scores.
 *
 * The brief wanted the coach to remember her mistakes. With no AI and no listener, the honest
 * version is this: she writes it, the app keeps it and brings it back. The page says that
 * rather than implying the app noticed anything.
 *
 * The score is explicitly a self-assessment everywhere it appears, and only ever shown next
 * to her previous one — a single number on its own would be meaningless.
 */
export default function LogPage() {
  const { t } = useT();
  const E = t.english;
  const today = useToday();
  const notes = useLiveQuery(() => db.engNotes.orderBy("day").reverse().toArray());

  const [said, setSaid] = useState("");
  const [better, setBetter] = useState("");
  const [where, setWhere] = useState("");
  const [scoring, setScoring] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>({});

  const mistakes = (notes ?? []).filter((n) => n.kind === "mistake");
  const pastScores = (notes ?? []).filter((n) => n.kind === "score");
  const last = pastScores[0];
  const lastTotal = last?.scores ? Object.values(last.scores).reduce((a, b) => a + b, 0) : null;

  const addMistake = async () => {
    if (!today || !said.trim() || !better.trim()) return;
    await db.engNotes.add({ day: today, kind: "mistake", said: said.trim(), better: better.trim(), where: where.trim() || undefined, createdAt: Date.now() });
    setSaid("");
    setBetter("");
    setWhere("");
  };

  const saveScore = async () => {
    if (!today) return;
    await db.engNotes.add({ day: today, kind: "score", scores, createdAt: Date.now() });
    setScoring(false);
    setScores({});
  };

  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={E.eyebrow} title={E.log} subtitle={E.logSub} />

      <section className="card space-y-2.5">
        <p className="eyebrow">{E.addMistake}</p>
        <div>
          <label className="text-xs text-muted">{E.said}</label>
          <input className="field mt-1" value={said} onChange={(e) => setSaid(e.target.value)} placeholder="I am agree with you" />
        </div>
        <div>
          <label className="text-xs text-muted">{E.better}</label>
          <input className="field mt-1" value={better} onChange={(e) => setBetter(e.target.value)} placeholder="I agree with you" />
        </div>
        <div>
          <label className="text-xs text-muted">{E.where}</label>
          <input className="field mt-1" value={where} onChange={(e) => setWhere(e.target.value)} placeholder={E.whereP} />
        </div>
        <button className="btn w-full" onClick={addMistake} disabled={!said.trim() || !better.trim()}>
          {E.save}
        </button>
      </section>

      <section>
        <SectionTitle meta={mistakes.length || undefined}>{E.log}</SectionTitle>
        {mistakes.length === 0 ? (
          <p className="card text-sm text-muted">{E.noMistakes}</p>
        ) : (
          <div className="space-y-2.5">
            {mistakes.map((n) => (
              <div key={n.id} className="card">
                <p className="text-sm text-muted line-through decoration-faint">{n.said}</p>
                <p className="mt-1.5 text-sm font-medium">{n.better}</p>
                <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-2">
                  <span className="text-[11px] text-faint">{n.day}{n.where ? ` · ${n.where}` : ""}</span>
                  <div className="flex items-center gap-3">
                    <button
                      className={`text-[11px] ${n.fixed ? "text-fertile" : "text-faint"}`}
                      onClick={() => db.engNotes.update(n.id!, { fixed: !n.fixed })}
                    >
                      {E.fixed}
                    </button>
                    <button className="text-[11px] text-danger" onClick={() => db.engNotes.delete(n.id!)}>
                      {E.delete}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card space-y-2.5">
        <p className="eyebrow">{E.selfScore}</p>
        <p className="text-xs leading-relaxed text-muted">{E.selfScoreSub}</p>
        {lastTotal != null && last && <p className="text-sm font-medium">{E.lastScore(last.day, lastTotal)}</p>}
        {!scoring ? (
          <button className="btn w-full" onClick={() => setScoring(true)}>{E.scoreNow}</button>
        ) : (
          <div className="space-y-3">
            {CRITERIA.map((c) => (
              <div key={c.id}>
                <div className="flex items-baseline justify-between">
                  <p className="text-sm">{c.title}</p>
                  <span className="text-xs text-muted tabular-nums">{scores[c.id] ?? "—"}</span>
                </div>
                <div className="mt-1.5 grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      onClick={() => setScores({ ...scores, [c.id]: n })}
                      className={`rounded-md border py-1.5 text-[11px] tabular-nums ${scores[c.id] === n ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-baseline justify-between border-t border-line pt-2.5">
              <p className="text-sm font-medium">{E.total}</p>
              <span className="text-sm tabular-nums">{total} / 100</span>
            </div>
            <button className="btn w-full" onClick={saveScore} disabled={Object.keys(scores).length < CRITERIA.length}>
              {E.save}
            </button>
          </div>
        )}
      </section>

      <Link href="/english" className="btn btn-secondary w-full">
        <Icon name="chevron-left" size={14} />
        {E.title}
      </Link>

      <p className="px-1 text-[11px] leading-relaxed text-faint">{E.cannotHear}</p>
    </div>
  );
}
