"use client";

import React from "react";
import { siteConfig } from "@/data/site";

/**
 * Two opposing infinite tickers. Decorative: the same skills are announced in
 * the About section, so the whole strip is hidden from assistive technology.
 */
export function TechMarquee() {
  const skills = siteConfig.about.skills;
  const reversed = [...skills].reverse();

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-subtle bg-bg-secondary/25 py-4"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-bg-primary to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-bg-primary to-transparent" />

      {/* Row 1 — forward */}
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copyIndex) => (
          <ul key={copyIndex} className="flex shrink-0 items-center gap-7 pe-7">
            {skills.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-7 whitespace-nowrap font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-text-main/80"
              >
                <span>{skill}</span>
                <span className="text-accent-primary/60">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* Row 2 — reverse, quieter */}
      <div className="marquee-track-reverse mt-2.5 flex w-max items-center">
        {[0, 1].map((copyIndex) => (
          <ul key={copyIndex} className="flex shrink-0 items-center gap-7 pe-7">
            {reversed.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-7 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] text-text-muted/70"
              >
                <span>{skill}</span>
                <span className="h-1 w-1 rounded-full bg-accent-secondary/60" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
