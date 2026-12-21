"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { useT } from "@/lib/i18n";
import Icon from "./Icon";
import { SectionTitle } from "./PageHeader";

export interface ReminderMeta {
  enabled: boolean;
  daysBefore: number;
  lang: string;
}

type PeriodicSyncReg = ServiceWorkerRegistration & {
  periodicSync?: { register: (tag: string, o: { minInterval: number }) => Promise<void>; unregister: (tag: string) => Promise<void> };
};

/** Turns the period reminder on/off. The check itself runs in the service worker, fully offline. */
export default function ReminderSettings() {
  const { t, lang } = useT();
  const R = t.reminder;
  const [meta, setMeta] = useState<ReminderMeta>({ enabled: false, daysBefore: 2, lang });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    db.meta.get("reminder").then((m) => m && setMeta(m.value as ReminderMeta));
  }, []);

  async function save(next: ReminderMeta) {
    setMeta(next);
    await db.meta.put({ key: "reminder", value: { ...next, lang } });
    // wait until the offline worker is running (first visit: it may still be installing)
    const reg = (await Promise.race([navigator.serviceWorker?.ready, new Promise((r) => setTimeout(r, 4000))])) as PeriodicSyncReg | undefined;
    if (next.enabled) {
      reg?.active?.postMessage("check-reminder");
      // daily background check (installed app on Android). If not available, the app still checks each time it opens.
      reg?.periodicSync?.register("cycle-reminder", { minInterval: 12 * 60 * 60 * 1000 }).catch(() => {});
    } else {
      reg?.periodicSync?.unregister("cycle-reminder").catch(() => {});
    }
  }

  async function toggle() {
    setMsg("");
    if (meta.enabled) return save({ ...meta, enabled: false });
    if (!("Notification" in window) || !("serviceWorker" in navigator)) return setMsg(R.unsupported);
    const perm = await Notification.requestPermission();
    if (perm !== "granted") return setMsg(R.denied);
    await save({ ...meta, enabled: true });
  }

  return (
    <section>
      <SectionTitle>{R.title}</SectionTitle>
      <div className="card space-y-3">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-period-soft text-period">
            <Icon name="calendar" size={18} />
          </span>
          <p className="flex-1 text-sm">{R.sub}</p>
          <button
            role="switch"
            aria-checked={meta.enabled}
            aria-label={R.title}
            onClick={toggle}
            className={`relative h-6 w-10 shrink-0 rounded-full transition ${meta.enabled ? "bg-period" : "bg-line"}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${meta.enabled ? "left-[18px]" : "left-0.5"}`} />
          </button>
        </div>
        {meta.enabled && (
          <div className="grid grid-cols-3 overflow-hidden rounded-lg border border-line">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                onClick={() => save({ ...meta, daysBefore: n })}
                className={`border-r border-line py-2 text-xs last:border-r-0 ${meta.daysBefore === n ? "bg-ink text-white" : "text-muted"}`}
              >
                {R.before(n)}
              </button>
            ))}
          </div>
        )}
        {msg && <p className="text-sm text-danger">{msg}</p>}
        <p className="text-[11px] leading-relaxed text-faint">{R.how}</p>
      </div>
    </section>
  );
}
