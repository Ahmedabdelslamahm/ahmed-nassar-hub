"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Pause,
  Play,
} from "lucide-react";
import {
  isExternalUrl,
  siteConfig,
  type ProjectItem,
} from "@/data/site";
import type { FilterKey } from "@/data/ui";
import { useLanguage } from "./LanguageProvider";
import { ProjectArtwork } from "./ProjectArtwork";
import { SectionHeading } from "./SectionHeading";

const FILTERS: FilterKey[] = ["All", "Software", "Engineering", "Business"];

interface LivePreviewProps {
  project: ProjectItem;
  url: string;
  domain: string;
  categoryLabel: string;
  typeLabel: string;
  label: string;
}

/** Real, lazy-loaded website preview with a branded skeleton underneath. */
function LivePreview({
  project,
  url,
  domain,
  categoryLabel,
  typeLabel,
  label,
}: LivePreviewProps) {
  const [loaded, setLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Create the iframe only once it is near the viewport. This keeps the page
  // light and — crucially — guarantees the load listener is attached before
  // the browser starts fetching, so a fast site can never "load invisibly".
  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  // Safety net: if the load event is ever swallowed, reveal the frame anyway.
  useEffect(() => {
    if (!shouldLoad || loaded) return;
    const timer = window.setTimeout(() => setLoaded(true), 6000);
    return () => window.clearTimeout(timer);
  }, [shouldLoad, loaded]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#0A1422]">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      >
        <ProjectArtwork
          project={project}
          categoryLabel={categoryLabel}
          typeLabel={typeLabel}
        />
      </div>

      {shouldLoad && (
        <iframe
          ref={frameRef}
          src={url}
          title={`${project.title.en} — live website preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms"
          onLoad={() => setLoaded(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Legibility veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D17]/80 via-[#080D17]/5 to-transparent"
      />

      <span className="absolute end-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080D17]/75 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#7CFFB2] backdrop-blur">
        <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7CFFB2] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7CFFB2]" />
        </span>
        {label}
      </span>

      <span className="absolute bottom-3 start-3 z-20 font-mono text-[10px] tracking-wide text-white/85">
        {domain}
      </span>

      {/* Mouse-only shortcut; the accessible link lives in the card footer. */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 z-30"
      />
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  index?: number;
}

function ProjectCard({ project, className = "", index = 0 }: ProjectCardProps) {
  const { copy, locale } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [7, -7]), {
    stiffness: 220,
    damping: 24,
    mass: 0.4,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-9, 9]), {
    stiffness: 220,
    damping: 24,
    mass: 0.4,
  });

  const liveUrl = isExternalUrl(project.liveUrl)
    ? project.liveUrl.trim()
    : null;
  const repoUrl = isExternalUrl(project.repoUrl)
    ? project.repoUrl.trim()
    : null;
  const projectUrl = liveUrl ?? repoUrl;

  let domain: string | null = null;
  if (liveUrl) {
    try {
      domain = new URL(liveUrl).hostname.replace(/^www\./, "");
    } catch {
      domain = null;
    }
  }

  const categoryLabel = copy.projects.filters[project.category];
  const typeLabel = project.type[locale];

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    pointerX.set(x);
    pointerY.set(y);
    event.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    event.currentTarget.style.setProperty("--my", `${y * 100}%`);
  };

  const resetTilt = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.article
      data-project-card
      initial={{ opacity: 0, y: 34, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-subtle bg-gradient-to-b from-bg-card to-[#0C1626] transition-colors duration-300 hover:border-hover hover:shadow-[0_34px_70px_-30px_rgba(57,189,245,0.6)] ${className}`}
    >
      {/* Rotating gradient border on hover */}
      <span
        aria-hidden="true"
        className="ring-border pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Visual */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-subtle bg-[#0A1422]">
        {liveUrl && domain ? (
          <LivePreview
            project={project}
            url={liveUrl}
            domain={domain}
            categoryLabel={categoryLabel}
            typeLabel={typeLabel}
            label={copy.projects.livePreview}
          />
        ) : project.image && !imageError ? (
          <Image
            src={project.image}
            alt={`${project.title[locale]} — project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImageError(true)}
          />
        ) : (
          <ProjectArtwork
            project={project}
            categoryLabel={categoryLabel}
            typeLabel={typeLabel}
          />
        )}

        {/* Cursor-following sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(57,189,245,0.18), transparent 58%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-text-muted">
          {typeLabel}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-text-main sm:text-xl">
          {project.title[locale]}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-[15px] sm:leading-relaxed">
          {project.description[locale]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-subtle bg-bg-secondary/60 px-2 py-0.5 text-[11px] font-medium text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-bg-secondary/50 px-2.5 py-1 font-mono text-[10px] font-medium text-text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-primary/80"
              />
              {project.status[locale]}
            </span>

            {projectUrl ? (
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.actions.viewProject}: ${project.title[locale]}`}
                className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-accent-primary transition-colors hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                <span>{copy.actions.viewProject}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {copy.projects.privateProject}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { copy } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef(1);
  const inViewRef = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const counts = useMemo(() => {
    return FILTERS.reduce<Record<FilterKey, number>>(
      (accumulator, filter) => {
        accumulator[filter] =
          filter === "All"
            ? siteConfig.projects.length
            : siteConfig.projects.filter(
                (project) => project.category === filter
              ).length;
        return accumulator;
      },
      { All: 0, Software: 0, Engineering: 0, Business: 0 }
    );
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter(
          (project) => project.category === activeFilter
        );

  const getCards = useCallback(() => {
    const track = trackRef.current;
    return track
      ? Array.from(
          track.querySelectorAll<HTMLElement>("[data-project-card]")
        )
      : [];
  }, []);

  const getCurrentIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;

    const cards = getCards();
    if (!cards.length) return 0;

    const trackRect = track.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });

    return best;
  }, [getCards]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const card = getCards()[index];
      if (!track || !card) return;

      const trackRect = track.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const delta =
        cardRect.left - trackRect.left - (trackRect.width - cardRect.width) / 2;

      track.scrollBy({
        left: delta,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [getCards, reduceMotion]
  );

  const pauseTemporarily = useCallback(() => {
    if (!isMobile) return;

    setIsPaused(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setIsPaused(false), 6500);
  }, [isMobile]);

  // Enable carousel behaviour only below the md breakpoint.
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Autoplay only while the track is actually visible.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.2 }
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Keep the counter in sync with manual swipes.
  useEffect(() => {
    if (!isMobile) return;

    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActiveIndex(getCurrentIndex()));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isMobile, getCurrentIndex]);

  // Ping-pong autoplay: advances to the end, then walks back.
  useEffect(() => {
    if (!isMobile || isPaused || userPaused || reduceMotion) return;
    if (filteredProjects.length < 2) return;

    const interval = window.setInterval(() => {
      if (!inViewRef.current || document.hidden) return;

      const cards = getCards();
      if (cards.length < 2) return;

      const current = getCurrentIndex();
      let next = current + directionRef.current;

      if (next >= cards.length) {
        directionRef.current = -1;
        next = cards.length - 2;
      } else if (next < 0) {
        directionRef.current = 1;
        next = 1;
      }

      scrollToIndex(next);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [
    isMobile,
    isPaused,
    userPaused,
    reduceMotion,
    filteredProjects.length,
    getCards,
    getCurrentIndex,
    scrollToIndex,
  ]);

  // Reset the carousel whenever the filter changes.
  useEffect(() => {
    directionRef.current = 1;
    setActiveIndex(0);
    const track = trackRef.current;
    if (track) track.scrollTo({ left: 0, behavior: "auto" });
  }, [activeFilter]);

  useEffect(() => {
    return () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const goTo = (step: -1 | 1) => {
    const cards = getCards();
    if (!cards.length) return;

    const next = (getCurrentIndex() + step + cards.length) % cards.length;
    scrollToIndex(next);
    pauseTemporarily();
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-accent-primary/[0.04] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
          <SectionHeading
            eyebrow={copy.projects.eyebrow}
            title={copy.projects.heading}
            subtitle={copy.projects.subtitle}
            className="xl:max-w-xl"
          />

          <div
            role="group"
            aria-label={copy.projects.filtersLabel}
            className="flex flex-wrap gap-2 xl:shrink-0"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                    isSelected
                      ? "border-accent-primary/45 bg-accent-primary/15 text-accent-secondary"
                      : "border-subtle bg-bg-card/50 text-text-muted hover:border-hover hover:text-text-main"
                  }`}
                >
                  <span>{copy.projects.filters[filter]}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? "bg-accent-primary/15 text-accent-secondary"
                        : "bg-white/[0.04] text-text-muted"
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile carousel controls (above the cards so they are visible at once) */}
        <div className="mt-6 flex items-center justify-between gap-3 md:hidden">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              <span dir="ltr">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredProjects.length).padStart(2, "0")}
              </span>
            </p>
            <p className="mt-0.5 text-[10px] leading-tight text-text-muted">
              {copy.projects.swipeHint}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((paused) => !paused)}
                aria-pressed={userPaused}
                aria-label={
                  userPaused
                    ? copy.projects.playAutoplay
                    : copy.projects.pauseAutoplay
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-subtle bg-bg-card/70 text-text-muted transition-colors hover:border-hover hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                {userPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => goTo(-1)}
              aria-label={copy.projects.prevProject}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-subtle bg-bg-card/70 text-text-muted transition-colors hover:border-hover hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
            >
              <ChevronLeft
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => goTo(1)}
              aria-label={copy.projects.nextProject}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-subtle bg-bg-card/70 text-text-muted transition-colors hover:border-hover hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
            >
              <ChevronRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-label={copy.projects.carouselLabel}
          onPointerDown={pauseTemporarily}
          onTouchStart={pauseTemporarily}
          onWheel={pauseTemporarily}
          onFocusCapture={pauseTemporarily}
          className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                className="w-[86%] shrink-0 snap-center sm:w-[68%] md:w-auto md:shrink"
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
