"use client";

import { useState } from "react";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import type { FitProfile, Phase, Targets } from "@/lib/fit/plan";
import type { Vec } from "@/lib/fit/nutrition";
import { PHASE_NOTE, bodyNeeds, phaseNeeds, todayGaps, type Need } from "@/lib/fit/needs";
import { NUT_MAP } from "@/lib/fit/micro";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

const TAG: Record<Need["kind"], string> = {
  phase: "bg-period-soft text-period",
  body: "bg-accent-soft text-accent",
  today: "bg-bg text-muted",
};

/**
 * "What your body needs now" — the cycle phase first, then the standing needs of
 * her body and diet, then whatever today's logged food is actually short on.
 */
export default function NeedsCard({ profile, phase, totals, targets, logged }: { profile: FitProfile; phase: Phase; totals: Vec; targets: Targets; logged: boolean }) {
  const { t } = useT();
  const A = t.fit.az;
  const [open, setOpen] = useState<string | null>(null);

  const note = PHASE_NOTE[phase];
  const list: Need[] = [...phaseNeeds(phase), ...bodyNeeds(profile), ...todayGaps(totals, targets, logged)];
  // one row per nutrient; the earliest (most specific) reason wins
  const seen = new Set<string>();
  const rows = list.filter((n) => !seen.has(n.nut) && seen.add(n.nut));

  return (
    <section>
      <SectionTitle>{A.needsTitle}</SectionTitle>
      <div className={`card space-y-3 ${phase === "period" || phase === "pre" ? "border-period/30" : phase === "post" ? "border-fertile/30" : ""}`}>
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Icon name={phase === "post" ? "sparkle" : phase === "none" || phase === "mid" ? "leaf" : "drop"} size={15} className={phase === "post" ? "text-fertile" : "text-period"} />
            {note.heading}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{note.body}</p>
          {note.honest && (
            <p className="mt-2 rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">
              <span className="font-medium">{A.honest}: </span>{note.honest}
            </p>
          )}
        </div>

        <div className="divide-y divide-line border-t border-line">
          {rows.map((n) => {
            const info = NUT_MAP.get(n.nut);
            const title = info ? info.name : n.title;
            const on = open === n.nut;
            return (
              <div key={n.nut}>
                <button onClick={() => setOpen(on ? null : n.nut)} className="flex w-full items-center gap-2 py-2.5 text-left">
                  <span className="flex-1 text-sm font-medium">{title}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${TAG[n.kind]}`}>{A.tag[n.kind]}</span>
                  <Icon name={on ? "chevron-up" : "chevron-down"} size={15} className="text-faint" />
                </button>
                {on && (
                  <div className="space-y-2 pb-3">
                    <p className="text-sm leading-relaxed text-muted">{n.why}</p>
                    <div>
                      <p className="eyebrow text-[10px]!">{A.eatToday}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {n.eat.map((x) => (
                          <span key={x} className="rounded-full bg-bg px-2.5 py-1 text-xs">{x}</span>
                        ))}
                      </div>
                    </div>
                    {info && (
                      <Link href={`/workout/nutrient?m=${n.nut}`} className="inline-flex items-center gap-1 text-xs text-accent">
                        {A.readMore(info.name)} <Icon name="chevron-right" size={13} />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Link href="/workout/nutrients" className="btn btn-secondary h-9! w-full text-xs">{A.seeAll}</Link>
      </div>
    </section>
  );
}
