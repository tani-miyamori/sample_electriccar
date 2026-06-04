"use client";

import { useEffect } from "react";
import {
  useMotionValue,
  useSpring,
  type MotionValue,
} from "motion/react";

export type PointerField = {
  /** normalized pointer offset from viewport center, range ~[-0.5, 0.5] */
  x: MotionValue<number>;
  y: MotionValue<number>;
};

/**
 * Single, global pointer tracker.
 *
 * - Attaches exactly ONE `pointermove` listener on `window` (passive).
 * - Writes straight into MotionValues — never triggers a React re-render.
 * - Returns spring-smoothed values so every consumer gets buttery, lag-free
 *   parallax without doing its own listener/RAF bookkeeping.
 */
export function usePointerField(): PointerField {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // hard, fast-but-fluid metal feel
  const x = useSpring(rawX, { stiffness: 120, damping: 30, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const handle = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", handle, { passive: true });
    return () => window.removeEventListener("pointermove", handle);
  }, [rawX, rawY]);

  return { x, y };
}
