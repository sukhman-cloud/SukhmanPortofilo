"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useT } from "@/lib/i18n";
import { IDEAS } from "@/lib/biz/content";
import Icon from "@/components/Icon";
import { BackLink, Bullets, SourceList, toggleBizList, useBizList } from "@/components/biz/ui";

export default function Wrapper() {
  return (
    <Suspense>
      <IdeaPage />
    </Suspense>
  );
}

function IdeaPage() {
  const { t } = useT();
  const B = t.biz;
  const id = useSearchParams().get("id") ?? "";
  const saved = useBizList("bizSaved");
  const i = IDEAS.find((x) => x.id === id);
  if (!i) return <div className="card text-center">Not found.</div>;
  const on = saved.includes(i.id);
  const facts: [string, string][] = [
    [B.startCost, i.startCost],
    [B.firstIncome, i.firstIncome],
    [B.hoursWeek, i.hoursWeek],
    ["Risk", `${B.risk[i.risk]} · ${B.trend[i.trend]}`],
  ];
  return (
    <article className="space-y-6">
      <BackLink />
      <header className="space-y-2">
        <p className="eyebrow">{B.kinds[i.kind]}{i.rare ? ` · ${B.rareTag}` : ""}</p>
        <h1 className="page-title">{i.name}</h1>
        <p className="text-[15px] leading-relaxed">{i.what}</p>
      </header>
      <section className="card grid grid-cols-2 gap-3">
        {facts.map(([l, v]) => (
          <div key={l}>
            <p className="eyebrow text-[10px]!">{l}</p>
            <p className="mt-0.5 text-sm font-semibold">{v}</p>
          </div>
        ))}
      </section>
      <section className="card space-y-1.5">
        <p className="eyebrow">{B.money}</p>
        <p className="text-sm leading-relaxed">{i.money}</p>
      </section>
      <section className="card space-y-1.5">
        <p className="eyebrow">{B.whyNow}</p>
        <p className="text-sm leading-relaxed">{i.whyNow}</p>
      </section>
      <Bullets title={B.firstSteps} items={i.firstSteps} numbered />
      <section className="card space-y-1.5 border-accent/40">
        <p className="eyebrow">{B.example}</p>
        <p className="text-sm leading-relaxed">{i.example}</p>
      </section>
      <Bullets title={B.pitfalls} items={i.pitfalls} icon="x" tone="text-danger" />
      <section className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted">{B.skills}:</span>
        {i.skills.map((s) => <span key={s} className="rounded-full bg-surface px-2.5 py-0.5 text-xs ring-1 ring-line">{s}</span>)}
      </section>
      <section className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted">{B.where}:</span>
        {i.platforms.map((s) => <span key={s} className="rounded-full bg-surface px-2.5 py-0.5 text-xs ring-1 ring-line">{s}</span>)}
      </section>
      <button className={on ? "btn btn-secondary w-full" : "btn w-full"} onClick={() => toggleBizList("bizSaved", i.id)}>
        <Icon name="star" size={16} /> {on ? B.unsave : B.save}
      </button>
      <SourceList items={i.sources} />
    </article>
  );
}
