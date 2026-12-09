"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { t as dict } from "@/data/i18n";

const LangContext = createContext({ lang: "az", t: dict.az, setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState("az");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved && dict[saved]) setLang(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  return <LangContext.Provider value={{ lang, t: dict[lang], setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
