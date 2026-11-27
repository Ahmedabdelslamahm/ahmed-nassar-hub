"use client";

import React from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Vertical offset before the reveal. */
  y?: number;
  /** Horizontal offset before the reveal. */
  x?: number;
  /** Starting scale. */
  scale?: number;
  /** Starting blur in px (0 disables the filter entirely). */
  blur?: number;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered entrance. Runs once per element and respects the user's
 * reduced-motion preference through the shared MotionConfig.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 30,
  x = 0,
  scale = 1,
  blur = 0,
}: RevealProps) {
  const from = {
    opacity: 0,
    y,
    x,
    scale,
    ...(blur > 0 ? { filter: `blur(${blur}px)` } : {}),
  };
  const to = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    ...(blur > 0 ? { filter: "blur(0px)" } : {}),
  };

  return (
    <motion.div
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
