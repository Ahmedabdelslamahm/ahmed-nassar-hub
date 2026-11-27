"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { siteConfig, type Locale } from "@/data/site";
import { ui, type UIStrings } from "@/data/ui";

const STORAGE_KEY = "an-locale";

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  copy: UIStrings;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [ready, setReady] = useState(false);

  // Read the saved preference after mount (keeps server and client HTML in sync).
  useEffect(() => {
    try {
      const fromQuery = new URLSearchParams(window.location.search).get("lang");
      if (fromQuery === "ar" || fromQuery === "en") {
        setLocaleState(fromQuery);
      } else {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "ar" || stored === "en") {
          setLocaleState(stored);
        }
      }
    } catch {
      /* storage can be unavailable in private mode */
    }
    setReady(true);
  }, []);

  // Apply language, direction and document metadata.
  useEffect(() => {
    if (!ready) return;

    const root = document.documentElement;
    const dir = locale === "ar" ? "rtl" : "ltr";

    root.lang = locale;
    root.dir = dir;
    root.dataset.locale = locale;

    document.title =
      locale === "ar" ? siteConfig.seo.titleAr : siteConfig.seo.title;

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (description) {
      description.content =
        locale === "ar"
          ? siteConfig.seo.descriptionAr
          : siteConfig.seo.description;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, ready]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => (current === "en" ? "ar" : "en"));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      copy: ui[locale],
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}
