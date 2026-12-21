"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DICTS, type Dict, type Lang } from "./strings";
import { db } from "./db";

const KEY = "sukhman-lang";
const HTML_LANG: Record<Lang, string> = { en: "en", pa: "pa-Latn", hi: "hi-Latn" };

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "pa" || saved === "hi") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(KEY, l);
    setLangState(l);
    // keep the offline reminder's language in step
    db.meta.get("reminder").then((m) => m && db.meta.put({ key: "reminder", value: { ...(m.value as object), lang: l } }));
  };

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useT(): { t: Dict; lang: Lang; setLang: (l: Lang) => void } {
  const { lang, setLang } = useContext(Ctx);
  return { t: DICTS[lang], lang, setLang };
}
