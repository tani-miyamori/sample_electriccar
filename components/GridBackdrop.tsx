"use client";

import { motion, useTransform } from "motion/react";
import type { PointerField } from "@/lib/useMousePosition";

/**
 * Perspective grid floor that drifts opposite to the pointer — the deepest
 * parallax layer, giving the hero its sense of 3D space.
 */
export default function GridBackdrop({ pointer }: { pointer: PointerField }) {
  const tx = useTransform(pointer.x, [-0.5, 0.5], [30, -30]);
  const ty = useTransform(pointer.y, [-0.5, 0.5], [20, -20]);
  const rotateX = useTransform(pointer.y, [-0.5, 0.5], [-4, 8]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: "600px" }}
    >
      <motion.div
        style={{
          x: tx,
          y: ty,
          rotateX,
          transformOrigin: "center 80%",
          willChange: "transform",
          backgroundImage:
            "linear-gradient(rgba(226,232,240,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(226,232,240,0.10) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 70%, black 10%, transparent 75%)",
        }}
        className="absolute -inset-[20%] bottom-0"
      />
    </div>
  );
}
