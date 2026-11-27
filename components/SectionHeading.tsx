"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Section heading with a drawn eyebrow rule and a word-by-word mask reveal.
 * Every word is wrapped in an overflow-hidden span, so the title rises into
 * place instead of simply fading.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const words = title.trim().split(/\s+/);

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-primary ${
          centered ? "justify-center" : ""
        }`}
      >
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="h-px w-7 origin-left bg-gradient-to-r from-accent-primary/80 to-transparent rtl:origin-right"
        />
        {eyebrow}
      </motion.span>

      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        transition={{ staggerChildren: 0.055, delayChildren: 0.06 }}
        className="mt-3 text-[1.65rem] font-semibold leading-tight tracking-tight text-text-main sm:text-3xl lg:text-[2.15rem]"
      >
        {words.map((word, index) => (
          <React.Fragment key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden pb-[0.16em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "118%", opacity: 0 },
                  visible: { y: 0, opacity: 1 },
                }}
                transition={{ duration: 0.75, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.6,
            delay: 0.16 + words.length * 0.04,
            ease: EASE,
          }}
          className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
