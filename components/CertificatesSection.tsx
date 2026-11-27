"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { isExternalUrl, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function CertificatesSection() {
  const { copy } = useLanguage();

  if (!siteConfig.certificates.length) return null;

  return (
    <section
      id="learning"
      className="scroll-mt-24 border-t border-subtle bg-bg-secondary/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={copy.certificates.eyebrow}
          title={copy.certificates.heading}
          subtitle={copy.certificates.subtitle}
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {siteConfig.certificates.map((certificate, index) => {
            const hasVerifyUrl = isExternalUrl(certificate.verifyUrl);

            return (
              <Reveal
                key={certificate.id}
                delay={index * 0.1}
                x={index % 2 === 0 ? -22 : 22}
                scale={0.97}
                blur={6}
              >
                <article className="group flex h-full items-start gap-4 rounded-2xl border border-subtle bg-bg-card/70 p-5 transition-colors duration-200 hover:border-hover sm:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-primary/20 bg-accent-primary/[0.07] font-mono text-[11px] font-bold tracking-tight text-accent-secondary">
                  {certificate.issuer.slice(0, 3).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-primary">
                    {copy.certificates.credential}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold leading-snug text-text-main">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    {certificate.issuer} · {certificate.platform}
                  </p>

                  {hasVerifyUrl && (
                    <a
                      href={certificate.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.actions.verify}: ${certificate.title}`}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-bg-secondary/70 px-2.5 py-1.5 text-xs font-semibold text-accent-primary transition-colors hover:border-hover hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                    >
                      <span>{copy.actions.verify}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
