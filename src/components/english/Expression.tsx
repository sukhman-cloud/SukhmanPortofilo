"use client";

import { useT } from "@/lib/i18n";
import type { Expression } from "@/lib/english/types";

/** One expression, shown the way she asked: meaning, when, casual, professional, careful. */
export default function ExpressionCard({ x }: { x: Expression }) {
  const { t } = useT();
  const E = t.english;
  return (
    <div className="card">
      <p className="font-serif text-base leading-snug font-semibold">{x.en}</p>
      <p className="mt-1 text-sm text-muted">{x.pa}</p>
      {x.usage && (
        <span className="mt-2 inline-block rounded-full bg-bg px-2.5 py-1 text-[11px] text-faint">{E.usage[x.usage]}</span>
      )}
      <div className="mt-2.5 space-y-2 border-t border-line pt-2.5">
        <Row label={E.when} text={x.when} />
        {x.casual && <Row label={E.casual} text={x.casual} />}
        {x.formal && <Row label={E.formal} text={x.formal} />}
        {x.near && x.near.length > 0 && <Row label={E.near} text={x.near.join(" · ")} />}
        {x.careful && <Row label={E.careful} text={x.careful} warn />}
      </div>
    </div>
  );
}

function Row({ label, text, warn }: { label: string; text: string; warn?: boolean }) {
  return (
    <div>
      <p className={`text-[11px] font-medium tracking-wide uppercase ${warn ? "text-danger" : "text-faint"}`}>{label}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-muted">{text}</p>
    </div>
  );
}
