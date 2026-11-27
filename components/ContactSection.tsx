"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  getWhatsAppUrl,
  isExternalUrl,
  siteConfig,
} from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { SocialPlatformIcon } from "./SocialIcons";

export function ContactSection() {
  const { copy } = useLanguage();

  const email = siteConfig.contact.email.trim();
  const whatsappUrl = getWhatsAppUrl(
    siteConfig.contact.whatsappPhone,
    siteConfig.contact.whatsappUsername
  );
  const linkedin = siteConfig.socials.find(
    (social) => social.id === "linkedin" && isExternalUrl(social.url)
  );

  const hasDirectContact = Boolean(email) || Boolean(whatsappUrl);

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-subtle py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-subtle bg-gradient-to-b from-bg-card to-bg-secondary/40 px-5 py-12 text-center shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9)] sm:px-10 sm:py-16">
          {/* Ambient decoration */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(151,183,220,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(151,183,220,0.06) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
                maskImage:
                  "radial-gradient(ellipse 70% 70% at 50% 0%, black 10%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 70% 70% at 50% 0%, black 10%, transparent 75%)",
              }}
            />
            <div className="absolute left-1/2 top-[-9rem] h-72 w-[36rem] max-w-[140%] -translate-x-1/2 rounded-full bg-accent-primary/[0.12] blur-[100px]" />
            <div
              className="aurora-blob absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-accent-secondary/[0.08] blur-[90px]"
              style={{ animationDelay: "-5s" }}
            />
            <div
              className="aurora-blob absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-accent-primary/[0.07] blur-[80px]"
              style={{ animationDelay: "-11s" }}
            />
          </div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-primary">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-gradient-to-r from-accent-primary/80 to-transparent"
              />
              {copy.contact.eyebrow}
            </span>

            <h2 className="mx-auto mt-3 max-w-2xl text-balance text-[1.9rem] font-semibold leading-tight tracking-tight text-text-main sm:text-4xl">
              {copy.contact.heading}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-text-muted sm:text-lg">
              {copy.contact.description}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              {email && (
                <a
                  href={`mailto:${email}`}
                  aria-label={copy.contact.emailAria}
                  className="btn-shine group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-[#6BDFFF] px-6 py-3.5 text-sm font-semibold text-[#04121E] shadow-[0_14px_34px_-16px_rgba(57,189,245,0.9)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.actions.sendEmail}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.contact.whatsappAria}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                    email
                      ? "border border-subtle bg-bg-secondary/70 text-text-main hover:border-hover hover:bg-bg-secondary"
                      : "bg-gradient-to-r from-accent-primary to-[#6BDFFF] text-[#04121E] shadow-[0_14px_34px_-16px_rgba(57,189,245,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                  }`}
                >
                  <SocialPlatformIcon
                    platform="whatsapp"
                    className={`h-4 w-4 ${email ? "text-accent-primary" : ""}`}
                  />
                  <span>{copy.actions.whatsapp}</span>
                </a>
              )}

              {!hasDirectContact && linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-[#6BDFFF] px-6 py-3.5 text-sm font-semibold text-[#04121E] shadow-[0_14px_34px_-16px_rgba(57,189,245,0.9)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                >
                  <SocialPlatformIcon
                    platform="linkedin"
                    className="h-4 w-4"
                  />
                  <span>{copy.actions.linkedin}</span>
                </a>
              )}
            </div>

            {!hasDirectContact && linkedin && (
              <p className="mt-4 text-sm text-text-muted">
                {copy.contact.fallback}
              </p>
            )}

            {hasDirectContact && linkedin && (
              <p className="mt-5 text-sm text-text-muted">
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded font-medium text-accent-primary transition-colors hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  <SocialPlatformIcon
                    platform="linkedin"
                    className="h-3.5 w-3.5"
                  />
                  <span>{copy.contact.orLinkedIn}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </p>
            )}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
