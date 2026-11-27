"use client";

import React from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

/**
 * Desktop: segmented EN / AR control.
 * Compact: single button that toggles to the other language.
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, copy } = useLanguage();

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => setLocale(locale === "en" ? "ar" : "en")}
        aria-label={`${locale === "en" ? "AR" : "EN"} — ${copy.language.switchTo}`}
        className="inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-xl border border-subtle bg-bg-card/70 px-2.5 text-sm font-semibold text-text-main transition-colors hover:border-hover hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
      >
        <Languages className="h-4 w-4 text-accent-primary" aria-hidden="true" />
        <span>{locale === "en" ? "AR" : "EN"}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={copy.language.label}
      className="inline-flex items-center gap-1 rounded-xl border border-subtle bg-bg-card/60 p-1"
    >
      <Languages
        className="mx-1 h-3.5 w-3.5 text-text-muted"
        aria-hidden="true"
      />
      <button
        type="button"
        lang="en"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
          locale === "en"
            ? "bg-accent-primary/15 text-accent-secondary"
            : "text-text-muted hover:text-text-main"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        lang="ar"
        onClick={() => setLocale("ar")}
        aria-pressed={locale === "ar"}
        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
          locale === "ar"
            ? "bg-accent-primary/15 text-accent-secondary"
            : "text-text-muted hover:text-text-main"
        }`}
      >
        AR
      </button>
    </div>
  );
}
