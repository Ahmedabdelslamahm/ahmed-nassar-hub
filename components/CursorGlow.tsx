"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Desktop-only cursor companion: a small dot with a trailing ring that swells
 * over interactive elements. Disabled on touch devices and for
 * `prefers-reduced-motion`, and it never captures pointer events.
 */
export function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.35 });

  useEffect(() => {
    if (reduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const handleOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setActive(
        Boolean(
          target?.closest(
            "a, button, [role='button'], input, textarea, select, summary"
          )
        )
      );
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
    };
  }, [reduceMotion, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[70]"
      >
        <span className="block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C7F2FF] shadow-[0_0_10px_2px_rgba(57,189,245,0.85)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[70]"
      >
        <motion.span
          animate={{
            scale: active ? 1.9 : 1,
            opacity: active ? 0.95 : 0.45,
          }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="block h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-primary/70 bg-accent-primary/[0.06]"
        />
      </motion.div>
    </>
  );
}
