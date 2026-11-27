"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar that tracks reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent-primary via-accent-secondary to-[#A7EBFF] shadow-[0_0_12px_rgba(57,189,245,0.65)] rtl:origin-right"
    />
  );
}
