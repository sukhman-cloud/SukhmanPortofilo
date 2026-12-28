"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SECTORS, familyOf, sectorOf } from "@/lib/career/content";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { BackLink, SourceList, toggleBizList, useBizList } from "@/components/biz/ui";

export default function Wrapper() {
  return (
    <Suspense>
      <SectorPage />
    </Suspense>
  );
}

function SectorPage() {
  const { t } = useT();
  const C = t.career;
  const id = useSearchParams().get("id") ?? "";
  const s = sectorOf(id);
  const read = useBizList("careerRead");

  if (!s) {
    return (
      <div className="space-y-4">
        <BackLink />
        <Link href="/career" className="btn w-full">
          {C.title}
        </Link>
      </div>
    );
  }

  const isRead = read.includes(s.id);
  const family = familyOf(s.id);
  const idx = SECTORS.findIndex((x) => x.id === s.id);
  const next = SECTORS[idx + 1];

  return (
    <div className="space-y-6 pb-4">
      <BackLink />

      <header>
        {family && <p className="eyebrow">{family.title}</p>}
        <h1 className="page-title mt-1.5">{s.name}</h1>
        <p className="mt-1 text-sm text-muted">{s.oneLine}</p>
      </header>

      <section className="card space-y-3">
        {s.what.map((para, i) => (
          <p key={i} className="text-sm leading-relaxed">
            {para}
          </p>
        ))}
      </section>

      <section>
        <SectionTitle>{C.howMoney}</SectionTitle>
        <div className="card">
          <p className="text-sm leading-relaxed">{s.money}</p>
        </div>
      </section>

      {s.confusedWith && s.confusedWith.length > 0 && (
        <section>
          <SectionTitle>{C.mixedUp}</SectionTitle>
          <div className="card space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {s.confusedWith.map((cid) => {
                const other = sectorOf(cid);
                if (!other) return null;
                return (
                  <Link key={cid} href={`/career/sector?id=${cid}`} className="rounded-lg bg-bg px-2 py-1 text-xs text-muted">
                    {other.name}
                  </Link>
                );
              })}
            </div>
            {s.diff && (
              <p className="border-t border-line pt-2.5 text-sm leading-relaxed">
                <span className="font-medium">{C.theDiff}: </span>
                {s.diff}
              </p>
            )}
          </div>
        </section>
      )}

      <button
        onClick={() => toggleBizList("careerRead", s.id)}
        className={isRead ? "btn btn-secondary w-full" : "btn w-full"}
      >
        <Icon name={isRead ? "check" : "book-open"} size={16} className="mr-1.5" />
        {isRead ? C.marked : C.markRead}
      </button>

      {next && (
        <Link href={`/career/sector?id=${next.id}`} className="flex items-center justify-between gap-3 px-1 text-sm text-muted">
          <span className="min-w-0 truncate">{next.name}</span>
          <Icon name="chevron-right" size={16} className="shrink-0 text-faint" />
        </Link>
      )}

      <SourceList items={s.sources} />
    </div>
  );
}
