"use client";

import { motion } from "motion/react";
import Tilt from "./Tilt";
import Counter from "./Counter";

type Spec = {
  id: string;
  label: string;
  jp: string;
  value: number;
  decimals?: number;
  unit: string;
  /** bar fill ratio 0..1 */
  fill: number;
};

const SPECS: Spec[] = [
  { id: "accel", label: "0–100 KM/H", jp: "加速", value: 2.8, decimals: 1, unit: "s", fill: 0.92 },
  { id: "top", label: "TOP SPEED", jp: "最高速度", value: 260, unit: "km/h", fill: 0.78 },
  { id: "range", label: "RANGE", jp: "航続距離", value: 720, unit: "km", fill: 0.86 },
  { id: "power", label: "PEAK OUTPUT", jp: "最高出力", value: 580, unit: "kW", fill: 0.7 },
];

export default function Specs() {
  return (
    <section
      id="performance"
      className="relative mx-auto max-w-7xl px-6 py-32"
      style={{ perspective: "1200px" }}
    >
      <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.5em] text-lightning">
            PERFORMANCE
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-titanium sm:text-5xl">
            計算された、瞬発力。
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-aluminium">
          Dual-motor intelligent torque vectoring. すべての数値は、無駄なく路面へ。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SPECS.map((spec, i) => (
          <Tilt
            key={spec.id}
            intensity={6}
            className="group relative overflow-hidden rounded-2xl border border-lightning/10 bg-graphite/60 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-lightning/30"
          >
            <div className="relative z-20" style={{ transform: "translateZ(40px)" }}>
              <div className="flex items-baseline justify-between font-mono text-[10px] tracking-widest text-aluminium">
                <span>{spec.label}</span>
                <span>0{i + 1}</span>
              </div>

              <div className="mt-8 flex items-baseline gap-1.5">
                <span className="text-5xl font-semibold tracking-tight text-titanium">
                  <Counter to={spec.value} decimals={spec.decimals} />
                </span>
                <span className="font-mono text-sm text-aluminium">
                  {spec.unit}
                </span>
              </div>

              <p className="mt-2 text-xs text-aluminium">{spec.jp}</p>

              {/* lightning progress bar */}
              <div className="mt-6 h-px w-full overflow-hidden bg-lightning/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-aluminium to-lightning"
                  style={{
                    originX: 0,
                    boxShadow: "0 0 8px rgba(226,232,240,0.6)",
                  }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: spec.fill }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{
                    duration: 1.4,
                    delay: 0.2 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  // animate width via scaleX from the left edge
                  // (origin set inline below)
                />
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
