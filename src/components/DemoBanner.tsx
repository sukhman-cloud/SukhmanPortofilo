"use client";

import { useEffect, useState } from "react";
import { exitDemo, isDemo, resetDemo } from "@/lib/demo";
import { ensureDemoSeed } from "@/lib/demoData";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";

/**
 * The DEMO strip. Renders nothing at all in normal use.
 *
 * It is also where the demo data gets filled in, because this component only ever mounts in
 * demo mode — so the seeding code can never run against her own database.
 */
export default function DemoBanner() {
  const { t } = useT();
  const D = t.demo;
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isDemo()) return;
    setOn(true);
    ensureDemoSeed().catch(() => {
      /* a half-filled demo is still usable; never block the app over sample data */
    });
  }, []);

  if (!on) return null;

  return (
    <div className="sticky top-0 z-40 border-b border-line bg-accent-soft/90 backdrop-blur">
      <div className="mx-auto flex max-w-md items-center gap-2.5 px-4 py-2">
        <Icon name="question" size={15} className="shrink-0 text-accent" />
        <p className="min-w-0 flex-1 text-[11px] leading-tight">
          <span className="font-semibold tracking-wide text-accent">{D.label}</span>
          <span className="block text-muted">{D.sub}</span>
        </p>
        <button
          onClick={async () => {
            if (!confirm(D.confirmReset)) return;
            setBusy(true);
            try {
              await resetDemo();
            } finally {
              setBusy(false);
            }
          }}
          disabled={busy}
          className="shrink-0 rounded-lg border border-line bg-surface px-2 py-1 text-[11px] disabled:opacity-50"
        >
          {D.reset}
        </button>
        <button onClick={exitDemo} className="shrink-0 rounded-lg bg-ink px-2 py-1 text-[11px] text-white">
          {D.exit}
        </button>
      </div>
    </div>
  );
}
