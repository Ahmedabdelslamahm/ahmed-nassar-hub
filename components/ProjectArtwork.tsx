import React from "react";
import { Briefcase, Code2, Cpu } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/data/site";

function CategoryIcon({ category }: { category: ProjectCategory }) {
  switch (category) {
    case "Software":
      return <Code2 className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "Engineering":
      return <Cpu className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "Business":
      return <Briefcase className="h-[18px] w-[18px]" aria-hidden="true" />;
  }
}

function Motif({ category }: { category: ProjectCategory }) {
  const shared =
    "h-12 w-24 text-accent-primary/60 transition-transform duration-500 group-hover:scale-[1.04]";

  if (category === "Software") {
    return (
      <svg
        viewBox="0 0 120 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className={shared}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="118"
          height="58"
          rx="9"
          strokeOpacity="0.28"
        />
        <path
          d="M12 16h34M12 25h56M12 34h44M12 43h26"
          strokeOpacity="0.3"
          strokeLinecap="round"
        />
        <path
          d="M82 17l9 9-9 9"
          strokeOpacity="0.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="101" cy="41" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (category === "Engineering") {
    return (
      <svg
        viewBox="0 0 120 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className={shared}
        aria-hidden="true"
      >
        <path
          d="M4 32c10 0 10-18 20-18s10 34 20 34 10-34 20-34 10 18 20 18h32"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <circle cx="24" cy="14" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="64" cy="48" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="104" cy="32" r="2.4" fill="currentColor" stroke="none" />
        <path d="M4 48h112" strokeOpacity="0.16" strokeDasharray="2 5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={shared}
      aria-hidden="true"
    >
      <path d="M4 56h112" strokeOpacity="0.22" />
      <rect x="16" y="34" width="14" height="22" rx="3" strokeOpacity="0.45" />
      <rect x="40" y="26" width="14" height="30" rx="3" strokeOpacity="0.55" />
      <rect x="64" y="16" width="14" height="40" rx="3" strokeOpacity="0.7" />
      <rect
        x="88"
        y="8"
        width="14"
        height="48"
        rx="3"
        fill="currentColor"
        fillOpacity="0.12"
        strokeOpacity="0.9"
      />
      <path d="M12 18l18-6 20 4 22-8 24-3" strokeOpacity="0.5" />
    </svg>
  );
}

interface ProjectArtworkProps {
  project: ProjectItem;
  categoryLabel: string;
  typeLabel: string;
}

/**
 * Deliberately abstract, branded placeholder artwork.
 * It is never presented as a real product screenshot. Add a real
 * `image` path in data/site.ts to replace it.
 */
export function ProjectArtwork({
  project,
  categoryLabel,
  typeLabel,
}: ProjectArtworkProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0A1422] p-5 sm:p-6">
      {/* Fine technical grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(151,183,220,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(151,183,220,0.055) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 70% 30%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 70% 30%, black 30%, transparent 75%)",
        }}
      />
      {/* Soft blue lighting */}
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-14 h-44 w-44 rounded-full bg-accent-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-accent-secondary/10 blur-3xl"
      />

      <div className="relative flex items-start justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <CategoryIcon category={project.category} />
        </span>
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted">
          {categoryLabel}
        </span>
      </div>

      <div className="relative flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-gradient text-4xl font-bold leading-none tracking-tight sm:text-[2.6rem]">
            {project.monogram}
          </p>
          <p className="mt-2 truncate font-mono text-[11px] text-text-muted">
            {typeLabel}
          </p>
        </div>
        <Motif category={project.category} />
      </div>
    </div>
  );
}
