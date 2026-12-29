"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";

export default function MorePage() {
  const { t } = useT();
  const items = [
    { href: "/business", icon: "briefcase", title: t.biz.title, sub: t.biz.more },
    { href: "/growth", icon: "star", title: t.growth.title, sub: t.growth.sub },
    { href: "/career", icon: "compass", title: t.career.title, sub: t.career.sub },
    { href: "/health", icon: "heart", title: t.health.title, sub: t.health.sub },
    { href: "/english", icon: "chat", title: t.english.title, sub: t.english.sub },
    { href: "/workout", icon: "dumbbell", title: t.workout.title, sub: t.more.workout },
    { href: "/news", icon: "news", title: t.news.title, sub: t.more.news },
    { href: "/settings", icon: "settings", title: t.nav.settings, sub: t.more.settings },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title={t.more.title} subtitle={t.more.subtitle} />
      <div className="card divide-y divide-line p-0!">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="flex items-center gap-3.5 px-4 py-3.5">
            <span className="icon-tile"><Icon name={it.icon} size={18} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{it.title}</span>
              <span className="block text-xs text-muted">{it.sub}</span>
            </span>
            <Icon name="chevron-right" size={16} className="text-faint" />
          </Link>
        ))}
      </div>
    </div>
  );
}
