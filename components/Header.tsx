"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Menu, Share2, X } from "lucide-react";
import { siteConfig, isExternalUrl } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SocialPlatformIcon } from "./SocialIcons";

const NAV_ITEMS = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

type CopyState = "idle" | "copied" | "error";

/** Clipboard write with a legacy fallback for restricted browsers. */
async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to the legacy path */
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function Header() {
  const { copy, locale } = useLanguage();
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const timerRef = useRef<number | null>(null);

  const activeSocials = siteConfig.socials.filter((social) =>
    isExternalUrl(social.url)
  );

  const handleShare = useCallback(async () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);

    const succeeded = await copyToClipboard(window.location.href);
    setCopyState(succeeded ? "copied" : "error");

    timerRef.current = window.setTimeout(() => setCopyState("idle"), 2200);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href)
    ).filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.15, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape and lock background scrolling.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shareLabel =
    copyState === "copied"
      ? copy.actions.copied
      : copyState === "error"
        ? copy.actions.copyFailed
        : copy.actions.share;

  return (
    <header className="sticky top-0 z-50 border-b border-subtle bg-[#080D17]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Minimal logo */}
        <a
          href="#top"
          aria-label={`${siteConfig.logoText} ${siteConfig.name[locale]}`}
          className="group inline-flex shrink-0 items-center justify-self-start rounded-lg text-[1.3rem] font-bold tracking-tight text-text-main transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <span>{siteConfig.logoText}</span>
          <span className="text-gradient transition-transform duration-200 group-hover:scale-125">.</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label={copy.nav.label}
          className="hidden items-center gap-0.5 justify-self-center md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                  isActive
                    ? "text-text-main"
                    : "text-text-muted hover:text-text-main"
                }`}
              >
                {copy.nav[item.key]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3.5 -bottom-[1px] h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center justify-self-end gap-2">
          <div className="sm:hidden">
            <LanguageSwitcher compact />
          </div>
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={handleShare}
            aria-label={
              copyState === "copied"
                ? copy.actions.copied
                : copyState === "error"
                  ? copy.actions.copyFailed
                  : copy.actions.share
            }
            className="hidden h-10 items-center gap-2 rounded-xl border border-subtle bg-bg-card/70 px-3 text-sm font-medium text-text-main transition-all hover:border-hover hover:bg-bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:inline-flex lg:px-3.5"
          >
            {copyState === "copied" ? (
              <Check className="h-4 w-4 text-accent-primary" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4 text-accent-primary" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{shareLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.menu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-subtle bg-bg-card/70 text-text-main transition-colors hover:border-hover hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-subtle bg-[#080D17]/[0.97] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label={copy.nav.label}
              className="mx-auto max-w-6xl px-4 py-5 sm:px-6"
            >
              <div className="grid gap-1">
                {NAV_ITEMS.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-text-main transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                  >
                    <span>{copy.nav[item.key]}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-text-muted/60"
                    >
                      0{index + 1}
                    </span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-4 py-3 text-sm font-medium text-text-main transition-colors hover:bg-accent-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                {copyState === "copied" ? (
                  <Check className="h-4 w-4 text-accent-primary" aria-hidden="true" />
                ) : (
                  <Share2 className="h-4 w-4 text-accent-primary" aria-hidden="true" />
                )}
                <span>{shareLabel}</span>
              </button>

              <div className="mt-5 border-t border-subtle pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                  {copy.hero.socials}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label}${
                        social.handle ? ` (${social.handle})` : ""
                      }`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-subtle bg-bg-card/70 text-text-muted transition-colors hover:border-hover hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                    >
                      <SocialPlatformIcon
                        platform={social.id}
                        className="h-4 w-4"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
