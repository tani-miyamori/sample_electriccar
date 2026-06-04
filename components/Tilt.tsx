"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

type TiltProps = {
  children: ReactNode;
  /** max rotation in degrees */
  intensity?: number;
  className?: string;
};

/**
 * Reusable 3D tilt wrapper. Tracks the pointer relative to the element's own
 * bounds and maps it to rotateX/rotateY. All work happens on MotionValues —
 * no React state, no re-renders, no per-card window listeners.
 */
export default function Tilt({
  children,
  intensity = 8,
  className,
}: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  // pointer position within element, normalized [-0.5, 0.5]
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const config = { stiffness: 150, damping: 20, mass: 0.5 };
  const rotateX = useSpring(
    useTransform(py, [-0.5, 0.5], [intensity, -intensity]),
    config
  );
  const rotateY = useSpring(
    useTransform(px, [-0.5, 0.5], [-intensity, intensity]),
    config
  );

  // subtle metallic highlight that follows the pointer
  const glowX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={className}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) =>
              `radial-gradient(circle at ${gx} ${gy}, rgba(226,232,240,0.14), transparent 55%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
}
