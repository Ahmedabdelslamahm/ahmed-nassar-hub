"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

export function SkipLink() {
  const { copy } = useLanguage();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:border focus:border-accent-primary/50 focus:bg-bg-card focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-text-main focus:outline-none focus:ring-2 focus:ring-accent-primary"
    >
      {copy.skipToContent}
    </a>
  );
}
