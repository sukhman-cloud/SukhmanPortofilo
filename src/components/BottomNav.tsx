"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useT } from "@/lib/i18n";

const ITEMS = [
  { href: "/", key: "today", icon: "home" },
  { href: "/habits", key: "habits", icon: "habits" },
  { href: "/journal", key: "journal", icon: "journal" },
  { href: "/cycle", key: "cycle", icon: "cycle" },
  { href: "/travel", key: "travel", icon: "camera" },
  { href: "/more", key: "more", icon: "grid" },
];
const MORE = ["/more", "/business", "/growth", "/news", "/workout", "/settings"];

export default function BottomNav() {
  const path = usePathname();
  const { t } = useT();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="mx-auto flex max-w-md justify-around px-1">
        {ITEMS.map((it) => {
          const active = it.href === "/" ? path === "/" : it.href === "/more" ? MORE.some((p) => path.startsWith(p)) : path.startsWith(it.href);
          return (
            <li key={it.href}>
              <Link href={it.href} className={`relative flex flex-col items-center gap-1 px-1.5 pt-2.5 pb-2 text-[11px] font-medium transition ${active ? "text-ink" : "text-faint"}`}>
                {active && <span className="absolute top-0 h-0.5 w-6 rounded-full bg-accent" />}
                <Icon name={it.icon} size={22} strokeWidth={active ? 1.9 : 1.5} />
                {t.nav[it.key as keyof typeof t.nav]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
