"use client";

import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { EMPTY_INTAKE, intakeNotes, limitsOf, needsDoctor, type Intake } from "@/lib/fit/intake";
import type { FitProfile } from "@/lib/fit/plan";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";

/**
 * On the Today tab: either an invitation to do the consultation, or — once it is done —
 * the handful of lines it produced, which is the part a dietitian would actually hand over.
 */
export default function ConsultCard({ profile }: { profile: FitProfile }) {
  const { t } = useT();
  const I = t.fit.intake;
  const row = useLiveQuery(() => db.meta.get("fitIntake"));
  if (row === undefined) return null;
  const intake = (row?.value as Intake) ?? EMPTY_INTAKE;

  if (!intake.done) {
    return (
      <Link href="/workout/consult" className="card flex items-center gap-3 border-accent/40 bg-accent-soft/30">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface text-accent">
          <Icon name="clipboard" size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium">{intake.step > 0 ? I.title : I.cta}</span>
          <span className="block text-xs text-muted">{intake.step > 0 ? I.step(intake.step + 1, 7) : I.ctaSub}</span>
        </span>
        <Icon name="chevron-right" size={18} className="text-faint" />
      </Link>
    );
  }

  const notes = intakeNotes(intake, profile);
  const limits = limitsOf(intake, profile);

  return (
    <section className="card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{I.doneTitle}</p>
          <p className="mt-0.5 text-sm text-muted">{I.doneSub}</p>
        </div>
        <Link href="/workout/consult" className="shrink-0 text-xs text-accent">{I.redo}</Link>
      </div>

      {needsDoctor(intake) && (
        <p className="mt-3 rounded-lg bg-period-soft/50 p-3 text-xs leading-relaxed text-period">{I.flagged}</p>
      )}

      <ul className="mt-3 space-y-2">
        {notes.map((n) => (
          <li key={n.key} className="flex gap-2 text-xs leading-relaxed">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.tone === "care" ? "bg-period" : n.tone === "food" ? "bg-accent" : "bg-fertile"}`} />
            <span>{I.notes[n.key as keyof typeof I.notes]}</span>
          </li>
        ))}
      </ul>

      {limits.reasons.length > 0 && (
        <p className="mt-3 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
          <span className="font-medium">{I.limitTitle}:</span>{" "}
          {limits.reasons.map((r) => I.limits[r as keyof typeof I.limits]).filter(Boolean).join(" · ")}
        </p>
      )}
      <p className="mt-2 text-[11px] leading-relaxed text-faint">{I.boundary}</p>
      <p className="mt-1 text-[11px] text-faint">{I.sources}</p>
    </section>
  );
}
