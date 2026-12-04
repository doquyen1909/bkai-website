import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { TRANSLATIONS, type Locale, type Messages } from "@/lib/translations";

export type { Locale, Messages };

const STORAGE_KEY = "bkai-lang";

type I18nContextValue = {
  lang: Locale;
  setLang: (next: Locale) => void;
  toggleLang: () => void;
  t: Messages;
};

const I18nContext = createContext<I18nContextValue>({
  lang: "vi",
  setLang: () => {},
  toggleLang: () => {},
  t: TRANSLATIONS.vi,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  // Mặc định "vi" khi SSR để tránh lệch hydration; sau khi mount mới đọc localStorage
  const [lang, setLangState] = useState<Locale>("vi");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "vi") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Locale) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "vi" ? "en" : "vi");

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t: TRANSLATIONS[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
