"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, UseInViewOptions } from "framer-motion";
import {
  Building2,
  MapPin,
  TrendingUp,
  Users,
  Shield,
  Zap,
  BarChart3,
  Globe,
  ArrowRight,
} from "lucide-react";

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
const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease, delay: i * 0.15 },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.12 },
  }),
};
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/*
  Styling-only pass over the original section — no copy, icons, or accent
  hex values were changed. Summary of changes:

  1. Background: the two blob glows were raised from 5% to a visible-but-
     still-subtle opacity and a third (brand blue) blob was added; a soft
     dot-grid (matching the hero) was layered underneath for cohesion —
     the previous background was effectively plain white.
  2. Eyebrow: same "Services We Offer" text, restyled from tracked-out
     all-caps into a small rule + dot marker with sentence case, since a
     tracked all-caps label is the most common generic "AI eyebrow" tell.
  3. Cards: added a colored top edge and swapped the icon chip from an
     8%-opacity tint to a fully filled accent color (white icon), so each
     card's assigned color actually reads instead of nearly disappearing.
     Card background now carries a faint diagonal gradient into its own
     accent tint instead of flat white.
  4. Hover: replaced the generic grey card shadow with a soft shadow
     tinted to that card's own accent color, and the corner-arrow chip is
     now filled with the accent color instead of a plain outline.
  5. CTA button: same label, added a subtle diagonal sheen sweep on hover
     alongside the existing arrow-slide, so it doesn't feel static next
     to the more animated grid above it.
*/

const FeaturesGridSection = () => {
  const { ref, inView } = useSection();

  const services = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Franchise Model Development",
      description: "High ROI-driven systems, unit-level P&L structuring, and breakeven analysis.",
      accent: "#1a1a2e",
      bg: "#1a1a2e08",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Legal Support",
      description: "End-to-end documentation, agreements, and full legal compliance.",
      accent: "#7355A4",
      bg: "#7355A408",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "Lead Generation & Franchise Selling",
      description: "Targeted marketing to attract and convert the right franchise partners.",
      accent: "#2D9B7A",
      bg: "#2D9B7A08",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Operational Strategies",
      description: "Step-by-step guidance for brand consistency and scalable operations.",
      accent: "#3B79BD",
      bg: "#3B79BD08",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Franchise Design & Visuals",
      description: "Brand-aligned systems ensuring operational consistency across India.",
      accent: "#7355A4",
      bg: "#7355A408",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Market & Territory Analysis",
      description: "Data-driven market insights to identify prime locations and opportunities.",
      accent: "#1a1a2e",
      bg: "#1a1a2e08",
    },
  ];

  return (
    <section
      ref={ref}
      className="snap-section bg-white flex flex-col items-center justify-center relative overflow-hidden px-4 sm:px-6 md:px-12 lg:px-16 py-10 md:py-16"
    >
      {/* Ambient background: dot grid + brand-colored glows (previously near-invisible) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#7355A4]/[0.09] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#1a1a2e]/[0.06] blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-[#3B79BD]/[0.06] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1200px]">
        {/* Header */}
        <motion.div
          className="text-center mb-6 md:mb-10"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          <motion.div
            className="inline-flex items-center gap-2.5 mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
          >
            <span className="w-6 h-[2px] rounded-full bg-[#3B79BD]" />
            <span className="text-[12px] md:text-[14px] font-bold text-[#3B79BD] tracking-[0.02em]">
              Services We Offer
            </span>
            <span className="w-6 h-[2px] rounded-full bg-[#3B79BD]" />
          </motion.div>
          <h2 className="text-[28px] sm:text-[38px] md:text-[56px] font-bold leading-[0.9] tracking-[-0.03em] text-black">
            Comprehensive <span className="text-[#3B79BD]">Franchise</span> Solutions
          </h2>
          <p className="text-gray-400 text-[13px] md:text-[17px] font-medium mt-3 max-w-[520px] mx-auto leading-relaxed">
            Everything you need to build, launch, and scale a successful franchise — under one roof.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="group relative rounded-[20px] md:rounded-[24px] p-4 md:p-6 pt-5 md:pt-7 bg-white border border-gray-100 hover:border-gray-200 overflow-hidden transition-all duration-500 shadow-[0_2px_16px_-4px_rgba(0,0,0,0.04)]"
              style={{
                backgroundImage: `linear-gradient(150deg, #ffffff 55%, ${s.bg.slice(0, 7)}14 100%)`,
              }}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={i * 0.08 + 0.2}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 48px -14px ${s.accent}40`,
                transition: { duration: 0.3, ease },
              }}
            >
              {/* Colored top edge — carries this card's accent instead of a generic shared shadow */}
              <span
                className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[20px] md:rounded-t-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ backgroundColor: s.accent }}
              />

              {/* Hover glow */}
              <div
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: s.accent }}
              />

              <div
                className="w-9 h-9 md:w-11 md:h-11 rounded-xl flex items-center justify-center mb-3 md:mb-4 text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.15)] transition-transform duration-400 group-hover:scale-110 group-hover:-rotate-3"
                style={{ backgroundColor: s.accent }}
              >
                {s.icon}
              </div>
              <h3 className="text-[13px] md:text-[17px] font-bold leading-[1.2] tracking-[-0.01em] text-gray-900 mb-1 md:mb-2">
                {s.title}
              </h3>
              <p className="text-gray-400 text-[11px] md:text-[13px] font-medium leading-relaxed">
                {s.description}
              </p>

              {/* Corner arrow on hover — filled with the card's accent instead of a plain outline */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-1 group-hover:translate-y-0">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: s.accent }}
                >
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-8 text-center"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0.8}
        >
          <motion.button
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-[#1a1a2e] text-white rounded-full text-[14px] font-bold shadow-xl hover:shadow-2xl transition-all overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
              style={{
                background:
                  "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)",
              }}
            />
            <span className="relative">Learn More About Our Services</span>
            <ArrowRight className="relative w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesGridSection;