"use client";

import { useT } from "@/lib/i18n";

/** Small "Based on: ..." line under advice. */
export default function Sources({ list }: { list: string[] }) {
  const { t } = useT();
  return <p className="text-[10px] leading-relaxed text-faint">{t.fit.basedOn}: {list.join(" · ")}</p>;
}
