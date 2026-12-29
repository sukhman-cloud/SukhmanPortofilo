"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";
import { useHealth } from "@/components/health/useHealth";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { headline } from "@/lib/health/engine";
import type { Guidance, RedFlag, Signal } from "@/lib/health/types";

/**
 * One dashboard. No chapters, no lesson list, no completion bar.
 *
 * Order on screen is the order of urgency: warning signs, then what is happening, then what
 * to do, then the one thing she has to write herself. Every explanation is folded away
 * until she taps it, so the screen stays calm.
 */
export default function HealthHome() {
  const { t } = useT();
  const H = t.health;
  const today = useToday();
  const state = useHealth(today);

  if (!state.ready) {
    return (
      <div className="space-y-6 pb-4">
        <PageHeader eyebrow={H.eyebrow} title={H.title} subtitle={H.sub} />
        <div className="card h-24 animate-pulse" />
      </div>
    );
  }

  const { read } = state;

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={H.eyebrow} title={H.title} subtitle={H.sub} />

      <section className="card">
        <p className="eyebrow">{H.now}</p>
        <p className="mt-1.5 font-serif text-xl leading-snug font-semibold">{headline(read)}</p>
      </section>

      {read.flags.length > 0 && (
        <section>
          <SectionTitle>{H.attention}</SectionTitle>
          <div className="space-y-2.5">
            {read.flags.map((f) => (
              <FlagCard key={f.id} flag={f} />
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionTitle>{H.state}</SectionTitle>
        <div className="space-y-2.5">
          {read.signals.map((s) => (
            <SignalCard key={s.id} signal={s} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{H.doNext}</SectionTitle>
        {read.guidance.length === 0 ? (
          <p className="card text-sm text-muted">{H.noGuidance}</p>
        ) : (
          <div className="space-y-2.5">
            {read.guidance.map((g) => (
              <GuidanceCard key={g.id} g={g} />
            ))}
          </div>
        )}
      </section>

      <section className="card space-y-2.5">
        <div className="flex items-start gap-3">
          <span className="icon-tile shrink-0"><Icon name="edit" size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="font-serif text-lg leading-tight font-semibold">{H.journal}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">{H.journalSub}</p>
          </div>
        </div>
        <Link href="/health/note" className="btn w-full">
          {read.logged.body ? H.editJournal : H.openJournal}
        </Link>
      </section>

      <section className="card space-y-2">
        <p className="text-xs leading-relaxed text-muted">{H.goWorkout}.</p>
        <p className="text-xs leading-relaxed text-muted">{H.goCycle}.</p>
      </section>

      <div className="space-y-2 px-1">
        <p className="text-[11px] leading-relaxed text-faint">{H.safety}</p>
        <p className="text-[11px] leading-relaxed text-faint">{H.noAi}</p>
      </div>
    </div>
  );
}

function FlagCard({ flag }: { flag: RedFlag }) {
  const { t } = useT();
  const H = t.health;
  return (
    <div className="card border-danger/40">
      <div className="flex items-start gap-3">
        <span className="shrink-0 text-danger"><Icon name="shield" size={18} /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{flag.text}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{flag.because}</p>
          <p className="mt-2 inline-block rounded-full bg-bg px-2.5 py-1 text-[11px] text-danger">{H.urgency[flag.urgency]}</p>
        </div>
      </div>
    </div>
  );
}

function SignalCard({ signal }: { signal: Signal }) {
  const { t } = useT();
  const H = t.health;
  const [open, setOpen] = useState(false);
  return (
    <div className={`card ${signal.empty ? "opacity-70" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{signal.text}</p>
          <p className="mt-1 text-[11px] text-faint" title={H.certaintyHelp[signal.certainty]}>
            {H.certainty[signal.certainty]}
          </p>
        </div>
        {signal.value && <span className="shrink-0 text-sm text-muted tabular-nums">{signal.value}</span>}
      </div>
      {signal.why && (
        <>
          <button className="mt-2 flex items-center gap-1 text-xs text-accent" onClick={() => setOpen(!open)}>
            {H.understand}
            <Icon name={open ? "chevron-up" : "chevron-down"} size={12} />
          </button>
          {open && <p className="mt-2 border-t border-line pt-2 text-xs leading-relaxed text-muted">{signal.why}</p>}
        </>
      )}
    </div>
  );
}

function GuidanceCard({ g }: { g: Guidance }) {
  const { t } = useT();
  const H = t.health;
  const [open, setOpen] = useState(false);
  return (
    <div className="card">
      <p className="text-sm font-medium">{g.action}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">{g.because}</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] text-accent" title={H.strengthHelp[g.strength]}>
          {H.strength[g.strength]}
        </span>
        <button className="flex items-center gap-1 text-xs text-accent" onClick={() => setOpen(!open)}>
          {H.understand}
          <Icon name={open ? "chevron-up" : "chevron-down"} size={12} />
        </button>
      </div>

      {open && (
        <div className="mt-3 space-y-3 border-t border-line pt-3">
          <p className="text-xs leading-relaxed">{g.why}</p>
          {g.how && g.how.length > 0 && (
            <div>
              <p className="text-[11px] font-medium tracking-wide text-faint uppercase">{H.howTo}</p>
              <ul className="mt-1 space-y-1">
                {g.how.map((h, i) => (
                  <li key={i} className="flex gap-2 text-xs leading-relaxed text-muted">
                    <span className="text-faint">·</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {g.limit && (
            <div>
              <p className="text-[11px] font-medium tracking-wide text-faint uppercase">{H.limit}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{g.limit}</p>
            </div>
          )}
          {g.sources.length > 0 && (
            <div>
              <p className="text-[11px] font-medium tracking-wide text-faint uppercase">{H.sources}</p>
              <ul className="mt-1 space-y-1">
                {g.sources.map((s) => (
                  <li key={s.url} className="text-[11px] leading-relaxed text-faint">
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
