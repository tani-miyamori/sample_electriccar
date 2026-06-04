"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

type CounterProps = {
  to: number;
  decimals?: number;
  duration?: number;
};

/**
 * Digital count-up. Fires exactly once when scrolled into view.
 * Drives a local string via animate()'s onUpdate (cheap, isolated node).
 */
export default function Counter({
  to,
  decimals = 0,
  duration = 1.8,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, to, decimals, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
