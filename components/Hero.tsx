"use client";

import Image from "next/image";
import { motion, useTransform } from "motion/react";
import { usePointerField } from "@/lib/useMousePosition";
import GridBackdrop from "./GridBackdrop";

export default function Hero() {
  const pointer = usePointerField();

  // foreground vehicle drifts WITH the pointer (closer layer)
  const imgX = useTransform(pointer.x, [-0.5, 0.5], [-24, 24]);
  const imgY = useTransform(pointer.y, [-0.5, 0.5], [-16, 16]);
  const imgRotateY = useTransform(pointer.x, [-0.5, 0.5], [-3, 3]);
  const imgRotateX = useTransform(pointer.y, [-0.5, 0.5], [2, -2]);

  // headline tilts slightly, nearest layer
  const titleX = useTransform(pointer.x, [-0.5, 0.5], [12, -12]);
  const titleY = useTransform(pointer.y, [-0.5, 0.5], [8, -8]);

  return (
    <section
      id="top"
      className="relative flex h-svh min-h-[680px] w-full items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <GridBackdrop pointer={pointer} />

      {/* foreground EV visual */}
      <motion.div
        style={{
          x: imgX,
          y: imgY,
          rotateX: imgRotateX,
          rotateY: imgRotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=80"
          alt="夜の街を走る近未来EV"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover opacity-70"
        />
        {/* obsidian vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-obsidian/80" />
      </motion.div>

      {/* lightning scanline */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px overflow-hidden">
        <div
          className="h-1/3 w-px bg-gradient-to-b from-transparent via-lightning to-transparent"
          style={{ animation: "scan 4.5s ease-in-out infinite" }}
        />
      </div>

      {/* headline */}
      <motion.div
        style={{ x: titleX, y: titleY, willChange: "transform" }}
        className="relative z-20 px-6 text-center"
      >
        <p className="mb-6 font-mono text-xs tracking-[0.5em] text-lightning">
          ELECTRIC · INTELLIGENT · ZERO WASTE
        </p>
        <h1 className="text-balance text-6xl font-semibold leading-[0.95] tracking-tight text-titanium sm:text-7xl md:text-8xl">
          DRIVE THE
          <br />
          <span className="bg-gradient-to-b from-titanium to-aluminium bg-clip-text text-transparent">
            CURRENT
          </span>
        </h1>
        <p className="mx-auto mt-8 max-w-md text-balance text-sm leading-relaxed text-aluminium">
          無駄を、知性で削ぎ落とす。
          <br />
          次世代スマートEV「VOLTA」— 電気の走りを、その指先に。
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="#reserve"
            className="rounded-full bg-titanium px-7 py-3 font-mono text-xs tracking-widest text-obsidian transition-transform duration-200 hover:scale-105"
          >
            事前予約する
          </a>
          <a
            href="#performance"
            className="rounded-full border border-lightning/20 px-7 py-3 font-mono text-xs tracking-widest text-titanium transition-colors duration-200 hover:border-lightning/60"
          >
            SPECS ↓
          </a>
        </div>
      </motion.div>

      {/* bottom edge fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent" />
    </section>
  );
}
