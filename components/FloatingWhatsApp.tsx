"use client";

import React from "react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { SocialPlatformIcon } from "./SocialIcons";

/**
 * Persistent WhatsApp action.
 * Brand-green so it is instantly recognisable against the cyan/navy palette.
 */
export function FloatingWhatsApp() {
  const { copy } = useLanguage();
  const whatsappUrl = getWhatsAppUrl(
    siteConfig.contact.whatsappPhone,
    siteConfig.contact.whatsappUsername
  );

  if (!whatsappUrl) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.actions.whatsappFloat}
      className="group fixed bottom-5 end-4 z-50 inline-flex items-center gap-0 rounded-full bg-[#25D366] py-2 ps-2 pe-2 text-[#052E16] shadow-[0_16px_40px_-12px_rgba(37,211,102,0.65)] ring-1 ring-white/20 transition-all duration-300 hover:gap-2 hover:pe-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary sm:bottom-6 sm:end-6"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      {/* Soft pulse halo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366]/45 wa-pulse"
      />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
        <SocialPlatformIcon
          platform="whatsapp"
          className="h-6 w-6 text-white"
        />
        <span
          aria-hidden="true"
          className="absolute -end-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#25D366] bg-[#7CFFB2]"
        />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-300 group-hover:max-w-[11rem] group-hover:opacity-100 group-focus-visible:max-w-[11rem] group-focus-visible:opacity-100">
        {copy.actions.whatsappFloat}
      </span>
    </a>
  );
}
