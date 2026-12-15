import { createContext, useContext, useCallback, type ReactNode } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { TRANSLATIONS, type Locale, type Messages } from "@/lib/translations";
import { keepViPhrasesDeep } from "@/lib/vi-wrap";
import { basePath, localeFromPath, localePath } from "@/lib/seo";

export type { Locale, Messages };

// Nội dung tiếng Việt đã được giữ cụm từ (không ngắt dòng giữa "doanh nghiệp", "quy trình"...)
const MESSAGES: Record<Locale, Messages> = {
  vi: keepViPhrasesDeep(TRANSLATIONS.vi),
  en: TRANSLATIONS.en,
};

type I18nContextValue = {
  lang: Locale;
  setLang: (next: Locale) => void;
  toggleLang: () => void;
  t: Messages;
  /** "/giai-phap" → "/en/giai-phap" khi đang ở bản EN */
  lp: (path: string) => string;
  /** Đường dẫn của trang hiện tại ở ngôn ngữ kia */
  altHref: (next: Locale) => string;
};

const I18nContext = createContext<I18nContextValue>({
  lang: "vi",
  setLang: () => {},
  toggleLang: () => {},
  t: MESSAGES.vi,
  lp: (p) => p,
  altHref: (l) => localePath("/", l),
});

/** Ngôn ngữ lấy từ URL (/en/... = EN, còn lại = VI) nên SSR trả đúng ngôn ngữ ngay trong HTML. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const lang = localeFromPath(pathname);

  const lp = useCallback((path: string) => localePath(path, lang), [lang]);
  const altHref = useCallback((next: Locale) => localePath(basePath(pathname), next), [pathname]);

  const setLang = (next: Locale) => {
    if (next === lang) return;
    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    void navigate({ to: altHref(next), ...(hash ? { hash } : {}) });
  };
  const toggleLang = () => setLang(lang === "vi" ? "en" : "vi");

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t: MESSAGES[lang], lp, altHref }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
