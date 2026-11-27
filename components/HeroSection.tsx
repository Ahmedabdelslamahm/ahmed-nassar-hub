"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { siteConfig, isExternalUrl } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { SocialPlatformIcon } from "./SocialIcons";

/** Deterministic motes — identical on the server and the client. */
const PARTICLES = Array.from({ length: 20 }, (_, index) => ({
  left: `${(index * 37 + 9) % 100}%`,
  size: 2 + ((index * 5) % 4),
  delay: `${(index * 1.3) % 16}s`,
  duration: `${10 + ((index * 3) % 10)}s`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (14 + ((index * 7) % 46))}px`,
  opacity: 0.3 + (index % 4) * 0.16,
}));

/** Staggered CSS entrance — paints with the document instead of waiting for hydration. */
const enter = (delay: number, className = "") => ({
  className: `hero-enter ${className}`.trim(),
  style: { animationDelay: `${delay}s` },
});

/** Small magnetic pull for primary actions (mouse only). */
function Magnetic({
  children,
  className = "",
  strength = 9,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 230, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 230, damping: 18, mass: 0.4 });

  const handleMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * strength * 2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
}

/** Cycles the real role descriptors with a vertical flip. */
function RotatingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || roles.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [reduceMotion, roles.length]);

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-[1.45em] items-center overflow-hidden align-middle"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[index]}
          initial={{ y: "130%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-130%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroSection() {
  const { copy, locale } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const activeSocials = siteConfig.socials.filter((social) =>
    isExternalUrl(social.url)
  );

  const nameWords = siteConfig.name[locale].trim().split(/\s+/);
  const lastWordIndex = nameWords.length - 1;
  const roles = siteConfig.title[locale]
    .split("|")
    .map((role) => role.trim())
    .filter(Boolean);

  const handleSpotlight = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handleSpotlight}
      className="relative isolate overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-20"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div style={{ y: backdropY }} className="absolute inset-0">
          <div
            className="hero-grid absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(151,183,220,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(151,183,220,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse 65% 55% at 50% 0%, black 15%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 65% 55% at 50% 0%, black 15%, transparent 78%)",
            }}
          />
          <div className="aurora-blob absolute left-1/2 top-[-12rem] h-[28rem] w-[54rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-accent-primary/[0.09] blur-[120px]" />
          <div
            className="aurora-blob absolute -right-24 top-40 h-72 w-72 rounded-full bg-accent-secondary/[0.06] blur-[100px]"
            style={{ animationDelay: "-7s" }}
          />
          <div
            className="aurora-blob absolute -left-24 top-64 h-64 w-64 rounded-full bg-accent-primary/[0.05] blur-[90px]"
            style={{ animationDelay: "-12s" }}
          />

          {/* Floating motes */}
          {PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="particle"
              style={
                {
                  left: particle.left,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  animationDelay: particle.delay,
                  animationDuration: particle.duration,
                  opacity: particle.opacity,
                  "--drift": particle.drift,
                } as unknown as React.CSSProperties
              }
            />
          ))}
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg-primary" />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(620px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgba(57,189,245,0.13), transparent 62%)",
          }}
        />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        {/* Portrait */}
        <motion.div style={{ y: portraitY }} className="hero-pop relative mb-7">
          <div className="animate-float relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-accent-primary/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-2 rounded-full opacity-70 blur-[1px]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(57,189,245,0.7) 60deg, transparent 120deg, transparent 200deg, rgba(117,221,255,0.55) 260deg, transparent 320deg)",
              }}
            />
            <div className="relative rounded-full bg-gradient-to-tr from-accent-primary/70 via-white/10 to-accent-secondary/60 p-[2px] shadow-[0_0_60px_-16px_rgba(57,189,245,0.7)]">
              <div className="rounded-full bg-bg-primary p-1">
                <div className="relative h-32 w-32 overflow-hidden rounded-full bg-bg-card sm:h-40 sm:w-40">
                  {!imgError && siteConfig.profileImage ? (
                    <Image
                      src={siteConfig.profileImage}
                      alt={`${siteConfig.name[locale]} — portrait`}
                      fill
                      priority
                      sizes="(max-width: 640px) 128px, 160px"
                      className="object-cover"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div
                      className="flex h-full w-full select-none flex-col items-center justify-center bg-gradient-to-b from-[#132238] to-[#0B1320]"
                      role="img"
                      aria-label={`Portrait placeholder for ${siteConfig.name[locale]}`}
                    >
                      <span className="font-mono text-3xl font-bold tracking-wider text-text-main">
                        {siteConfig.logoText}
                        <span className="text-accent-primary">.</span>
                      </span>
                      <span className="mt-1 text-[10px] uppercase tracking-widest text-text-muted">
                        Portrait
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Orbiting satellites */}
            <div
              aria-hidden="true"
              className="orbit absolute -inset-3 rounded-full"
            >
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C7F2FF] shadow-[0_0_16px_5px_rgba(57,189,245,0.7)]" />
            </div>
            <div
              aria-hidden="true"
              className="orbit-slow absolute -inset-5 rounded-full"
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary shadow-[0_0_12px_4px_rgba(117,221,255,0.55)]" />
            </div>
          </div>
        </motion.div>

        {/* Name — one masked word at a time */}
        <h1 className="max-w-full text-balance text-[2.1rem] font-bold leading-[1.08] tracking-tight text-text-main sm:text-5xl lg:text-[3.5rem]">
          {nameWords.map((word, index) => (
            <React.Fragment key={`${word}-${index}`}>
              <span className="hero-word-mask">
                <span
                  className={`hero-word ${
                    index === lastWordIndex
                      ? "text-gradient text-gradient-animated"
                      : ""
                  }`}
                  style={{ animationDelay: `${0.05 + index * 0.1}s` }}
                >
                  {word}
                </span>
              </span>
              {index < nameWords.length - 1 ? " " : null}
            </React.Fragment>
          ))}
        </h1>

        {/* Professional title */}
        <p
          {...enter(
            0.3,
            "mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-accent-primary/20 bg-accent-primary/[0.06] px-4 py-1.5 font-mono text-[11px] font-medium tracking-wide text-accent-secondary sm:text-sm"
          )}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary shadow-[0_0_10px_2px_rgba(57,189,245,0.55)]"
          />
          <span className="sr-only">{siteConfig.title[locale]}</span>
          <RotatingRole roles={roles} />
        </p>

        {/* Biography */}
        <p
          {...enter(
            0.38,
            "mt-5 max-w-2xl text-balance text-base leading-relaxed text-text-muted sm:text-lg sm:leading-relaxed"
          )}
        >
          {siteConfig.bio[locale]}
        </p>

        {/* Location */}
        <div
          {...enter(
            0.44,
            "mt-5 inline-flex items-center gap-1.5 rounded-full border border-subtle bg-bg-card/50 px-3 py-1 text-sm font-medium text-text-muted"
          )}
        >
          <MapPin
            className="h-3.5 w-3.5 text-accent-primary"
            aria-hidden="true"
          />
          <span>{siteConfig.location[locale]}</span>
        </div>

        {/* Social accounts */}
        {activeSocials.length > 0 && (
          <div
            {...enter(
              0.5,
              "mt-7 flex max-w-xl flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            )}
            aria-label={copy.hero.socials}
          >
            {activeSocials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label}${
                  social.handle ? ` (${social.handle})` : ""
                }`}
                title={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-bg-card/70 text-text-muted transition-all duration-200 hover:-translate-y-1 hover:border-hover hover:bg-bg-card hover:text-accent-primary hover:shadow-[0_10px_24px_-10px_rgba(57,189,245,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-12 sm:w-12"
              >
                <SocialPlatformIcon
                  platform={social.id}
                  className="h-[18px] w-[18px] sm:h-5 sm:w-5"
                />
              </a>
            ))}
          </div>
        )}

        {/* Primary actions */}
        <div
          {...enter(
            0.56,
            "mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          )}
        >
          <Magnetic className="w-full sm:w-auto" strength={7}>
            <a
              href="#projects"
              className="btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-[#6BDFFF] px-6 py-3 text-sm font-semibold text-[#04121E] shadow-[0_14px_34px_-16px_rgba(57,189,245,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-14px_rgba(57,189,245,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary sm:w-auto"
            >
              <span>{copy.actions.viewProjects}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </a>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto" strength={7}>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-subtle bg-bg-card/60 px-6 py-3 text-sm font-semibold text-text-main transition-all duration-200 hover:-translate-y-0.5 hover:border-hover hover:bg-bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:w-auto"
            >
              {copy.actions.getInTouch}
            </a>
          </Magnetic>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          aria-label={copy.actions.scrollToAbout}
          className="hero-fade mt-10 inline-flex flex-col items-center gap-1.5 rounded-lg p-2 text-text-muted/60 transition-colors hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          style={{ animationDelay: "0.7s" }}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-[1.4rem] items-start justify-center rounded-full border border-text-muted/30 p-1.5"
          >
            <span className="h-1.5 w-1 animate-scroll-dot rounded-full bg-accent-primary" />
          </span>
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
