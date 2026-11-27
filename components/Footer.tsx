"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { copy, locale } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-subtle bg-bg-secondary/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#top"
            aria-label={`${siteConfig.logoText} ${siteConfig.name[locale]}`}
            className="text-lg font-bold tracking-tight text-text-main transition-colors hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            {siteConfig.logoText}
            <span className="text-accent-primary">.</span>
          </a>
          <span
            aria-hidden="true"
            className="hidden h-8 w-px bg-subtle sm:block"
          />
          <div>
            <p className="text-sm text-text-muted">
              {copy.footer.rights(currentYear)}
            </p>
          </div>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-bg-card/70 px-3.5 py-2 text-sm font-medium text-text-muted transition-colors hover:border-hover hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <span>{copy.actions.backToTop}</span>
          <ArrowUp className="h-4 w-4 text-accent-primary" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
