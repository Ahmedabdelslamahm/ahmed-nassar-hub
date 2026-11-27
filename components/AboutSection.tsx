"use client";

import React from "react";
import { motion } from "framer-motion";
import { Boxes, Code2, RadioTower } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function FocusIcon({ icon }: { icon: "systems" | "software" | "product" }) {
  switch (icon) {
    case "systems":
      return <RadioTower className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "software":
      return <Code2 className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "product":
      return <Boxes className="h-[18px] w-[18px]" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { copy, locale } = useLanguage();

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-t border-subtle bg-bg-secondary/40 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-accent-primary/[0.04] blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <Reveal x={-26}>
            <SectionHeading
              eyebrow={copy.about.eyebrow}
              title={siteConfig.about.heading[locale]}
            />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg sm:leading-relaxed">
              {siteConfig.about.description[locale]}
            </p>

            <div className="mt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">
                {copy.about.skills}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {siteConfig.about.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-lg border border-subtle bg-bg-card/70 px-3 py-1.5 text-sm font-medium text-text-main/90 transition-colors hover:border-hover hover:text-accent-secondary"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} x={26} blur={8} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent-primary/20 via-transparent to-transparent opacity-60"
            />
            <div className="relative rounded-2xl border border-subtle bg-gradient-to-b from-bg-card to-bg-secondary/50 p-5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] sm:p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-primary">
                {copy.about.focusHeading}
              </p>

              <ul className="mt-4 divide-y divide-white/[0.06]">
                {siteConfig.about.focus.map((item, index) => (
                  <motion.li
                    key={item.icon}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-bg-secondary text-accent-primary">
                      <FocusIcon icon={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-text-main">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-muted">
                        {item.description[locale]}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
