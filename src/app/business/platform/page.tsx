"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useT } from "@/lib/i18n";
import { PLATFORMS } from "@/lib/biz/content";
import { SectionTitle } from "@/components/PageHeader";
import { BackLink, Bullets, SourceList } from "@/components/biz/ui";

export default function Wrapper() {
  return (
    <Suspense>
      <PlatformPage />
    </Suspense>
  );
}

function PlatformPage() {
  const { t } = useT();
  const B = t.biz;
  const id = useSearchParams().get("id") ?? "";
  const p = PLATFORMS.find((x) => x.id === id);
  if (!p) return <div className="card text-center">Not found.</div>;
  return (
    <article className="space-y-6">
      <BackLink />
      <header className="space-y-2">
        <h1 className="page-title">{p.name}</h1>
        <p className="text-[15px] leading-relaxed">{p.oneLine}</p>
      </header>
      <Bullets title={B.howPays} items={p.howPays} icon="wallet" />
      <section>
        <SectionTitle>{B.rules}</SectionTitle>
        <div className="card divide-y divide-line p-0!">
          {p.rules.map((r) => (
            <div key={r.label} className="space-y-0.5 px-4 py-2.5">
              <p className="text-xs text-muted">{r.label}</p>
              <p className="text-sm font-medium leading-relaxed">{r.value}</p>
            </div>
          ))}
        </div>
      </section>
      <Bullets title={B.works} items={p.works} icon="check" tone="text-fertile" />
      <Bullets title={B.avoidP} items={p.avoid} icon="x" tone="text-danger" />
      <Bullets title={B.plan30} items={p.plan30} numbered />
      <Bullets title={B.goodFor} items={p.goodFor} icon="star" />
      <SourceList items={p.sources} />
    </article>
  );
}
