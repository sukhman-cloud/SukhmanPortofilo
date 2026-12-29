"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import ExpressionCard from "@/components/english/Expression";
import { useT } from "@/lib/i18n";
import { packOf, scriptById, scriptsOf } from "@/lib/english/content";
import type { Line } from "@/lib/english/types";

export default function Page() {
  return (
    <Suspense fallback={<div className="card h-24 animate-pulse" />}>
      <ScriptPage />
    </Suspense>
  );
}

function ScriptPage() {
  const { t } = useT();
  const E = t.english;
  const id = useSearchParams().get("id") ?? "";
  const s = scriptById(id);

  if (!s) {
    return (
      <div className="space-y-4 pb-4">
        <PageHeader eyebrow={E.eyebrow} title={E.title} />
        <Link href="/english" className="btn btn-secondary w-full">{E.title}</Link>
      </div>
    );
  }

  const pack = packOf(s.packId);
  const siblings = scriptsOf(s.packId);
  const next = siblings[siblings.findIndex((x) => x.id === s.id) + 1];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader eyebrow={pack?.title ?? E.eyebrow} title={s.title} />

      <section className="card">
        <p className="eyebrow">{E.setting}</p>
        <p className="mt-1.5 text-sm leading-relaxed">{s.setting}</p>
        <p className="mt-2.5 border-t border-line pt-2 text-xs leading-relaxed text-muted">{E.readBoth}</p>
      </section>

      <Conversation lines={s.lines} />

      {s.twist && (
        <section>
          <p className="section-title mb-2.5">{E.twist}</p>
          <p className="card text-sm leading-relaxed">{s.twist.setup}</p>
          <div className="mt-2.5">
            <Conversation lines={s.twist.lines} />
          </div>
        </section>
      )}

      <section>
        <p className="section-title mb-2.5">{E.keys}</p>
        <div className="space-y-2.5">
          {s.keys.map((x, i) => (
            <ExpressionCard key={i} x={x} />
          ))}
        </div>
      </section>

      <section>
        <p className="section-title mb-2.5">{E.avoid}</p>
        <div className="space-y-2.5">
          {s.avoid.map((a, i) => (
            <div key={i} className="card">
              <p className="text-[11px] font-medium tracking-wide text-faint uppercase">{E.insteadOf}</p>
              <p className="mt-1 text-sm text-muted line-through decoration-faint">{a.wrong}</p>
              <p className="mt-2.5 text-[11px] font-medium tracking-wide text-accent uppercase">{E.say}</p>
              <p className="mt-1 text-sm font-medium">{a.better}</p>
              <p className="mt-2 border-t border-line pt-2 text-xs leading-relaxed text-muted">{a.why}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="card text-xs leading-relaxed text-muted">{E.cannotHear}</p>

      <div className="space-y-2">
        <Link href="/english/log" className="btn w-full">{E.addMistake}</Link>
        {next && (
          <Link href={`/english/script?id=${next.id}`} className="btn btn-secondary w-full">
            {next.title}
            <Icon name="chevron-right" size={14} />
          </Link>
        )}
        <Link href="/english" className="btn btn-secondary w-full">
          <Icon name="chevron-left" size={14} />
          {E.title}
        </Link>
      </div>
    </div>
  );
}

/** Both sides, visibly different, so she can read one part aloud and still follow the other. */
function Conversation({ lines }: { lines: Line[] }) {
  const { t } = useT();
  const E = t.english;
  return (
    <div className="space-y-2">
      {lines.map((l, i) => (
        <div key={i} className={`card ${l.who === "you" ? "border-accent/40 bg-accent-soft/30" : ""}`}>
          <p className={`text-[11px] font-medium tracking-wide uppercase ${l.who === "you" ? "text-accent" : "text-faint"}`}>
            {l.who === "you" ? E.you : E.them}
          </p>
          <p className="mt-1 text-sm leading-relaxed">{l.en}</p>
          {l.note && <p className="mt-2 border-t border-line pt-2 text-xs leading-relaxed text-muted">{l.note}</p>}
        </div>
      ))}
    </div>
  );
}
