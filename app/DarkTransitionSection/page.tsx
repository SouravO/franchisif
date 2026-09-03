"use client";

import React, { useRef } from "react";
import { motion, useInView, UseInViewOptions } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Zap,
  Headphones,
  TrendingUp,
} from "lucide-react";

/* ─────────────────────── Animation Helpers ─────────────────────── */

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.12 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease, delay: i * 0.1 },
  }),
};

function useSection(
  opts: { once?: boolean; margin?: UseInViewOptions["margin"] } = {
    once: true,
    margin: "-15%",
  },
) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: opts.once,
    margin: opts.margin,
  });
  return { ref, inView };
}

/* ─────────────────────── Core Capabilities Data ─────────────────────── */

const capabilities = [
  {
    icon: <Building2 className="w-4 h-4 text-[#3B79BD]" />,
    label: "Model Development",
  },
  {
    icon: <ShieldCheck className="w-4 h-4 text-[#3B79BD]" />,
    label: "Legal Compliance",
  },
  {
    icon: <Zap className="w-4 h-4 text-[#3B79BD]" />,
    label: "Lead Generation",
  },
  {
    icon: <Headphones className="w-4 h-4 text-[#3B79BD]" />,
    label: "Ongoing Support",
  },
];

/* ─────────────────────── Main Section ─────────────────────── */

const DarkTransitionSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section relative h-[100svh] min-h-0 bg-[#1a1a2e] flex flex-col items-center justify-center overflow-hidden py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Visual Layering & Depth Background ── */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* Subtle grid pattern for structure */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Dynamic Dual Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3B79BD]/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-[#7355A4]/10 rounded-full blur-[100px]" />

        {/* Modern Accent Border Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] border border-white/[0.04] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] sm:w-[750px] sm:h-[750px] md:w-[1000px] md:h-[1000px] border border-white/[0.02] rounded-full" />
      </div>

      {/* ── Main Content Container ── */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Eyebrow Label */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
          className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md"
        >
          <TrendingUp className="w-3.5 h-3.5 text-[#3B79BD]" />
          
        </motion.div>

        {/* Main Headline */}
        <motion.h2
          className="text-[44px] sm:text-[68px] md:text-[88px] font-extrabold text-white leading-[0.95] tracking-tight mb-8"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={1}
        >
          Think franchise <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#3B79BD]">
            growth.
          </span>
        </motion.h2>

        {/* Body Text */}
        <motion.p
          className="text-slate-300 text-[16px] sm:text-[18px] md:text-[20px] max-w-[580px] font-normal leading-relaxed mb-12"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={2}
        >
          We create comprehensive franchise solutions — driving expansion with
          structured strategy, compliance, and sustained operational momentum.
        </motion.p>

        {/* Feature Pills / Core Capabilities Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={scaleIn}
        >
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.label}
              whileHover={{ y: -4, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md text-left cursor-default shadow-lg"
            >
              {cap.icon}
              <span className="text-xs font-semibold text-gray-200 tracking-wide">
                {cap.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Bottom Separator Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default DarkTransitionSection;
