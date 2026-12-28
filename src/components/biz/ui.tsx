"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { useT } from "@/lib/i18n";
import type { Source } from "@/lib/biz/types";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

type ListKey = "bizLessons" | "bizSaved" | "growthLessons" | "careerRead";

export function useBizList(key: ListKey) {
  return useLiveQuery(async () => ((await db.meta.get(key))?.value as string[] | undefined) ?? []) ?? [];
}

export async function toggleBizList(key: ListKey, id: string, on?: boolean) {
  const cur = ((await db.meta.get(key))?.value as string[] | undefined) ?? [];
  const want = on ?? !cur.includes(id);
  await db.meta.put({ key, value: want ? [...new Set([...cur, id])] : cur.filter((x) => x !== id) });
}

export function Bullets({ title, items, icon = "check", tone = "text-accent", numbered }: { title: string; items: string[]; icon?: string; tone?: string; numbered?: boolean }) {
  if (!items?.length) return null;
  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <ul className="card space-y-2.5">
        {items.map((x, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
            {numbered ? (
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-[10px] font-semibold text-white">{i + 1}</span>
            ) : (
              <Icon name={icon} size={15} className={`mt-1 shrink-0 ${tone}`} />
            )}
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Sources as plain text (the app opens no outside links). */
export function SourceList({ items }: { items: Source[] }) {
  const { t } = useT();
  if (!items?.length) return null;
  return (
    <section className="px-1">
      <p className="eyebrow mb-1.5 text-[10px]!">{t.biz.sources}</p>
      <ul className="space-y-1 text-[11px] leading-relaxed text-faint">
        {items.map((s) => (
          <li key={s.url}>
            {s.label} <span className="break-all">— {s.url}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BackLink() {
  const { t } = useT();
  return (
    <button onClick={() => history.back()} className="inline-flex items-center gap-1 text-sm text-muted">
      <Icon name="chevron-left" size={16} /> {t.common.back}
    </button>
  );
}
