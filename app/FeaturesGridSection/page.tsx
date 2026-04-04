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
      {/* Subtle background glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#7355A4]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#1a1a2e]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1200px]">
        {/* Header */}
        <motion.div
          className="text-center mb-6 md:mb-10"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          <motion.p
            className="text-[11px] md:text-[13px] font-black text-[#3B79BD] uppercase tracking-[0.35em] mb-3"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
          >
            Services We Offer
          </motion.p>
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
              className="group relative rounded-[20px] md:rounded-[24px] p-4 md:p-6 bg-white border border-gray-100 hover:border-gray-200 overflow-hidden transition-all duration-500 shadow-[0_2px_16px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.08)]"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={i * 0.08 + 0.2}
              whileHover={{ y: -4, transition: { duration: 0.3, ease } }}
            >
              {/* Hover glow */}
              <div
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: s.accent }}
              />

              <div
                className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center mb-3 md:mb-4 transition-transform duration-400 group-hover:scale-110 group-hover:rotate-3"
                style={{ backgroundColor: s.bg, color: s.accent }}
              >
                {s.icon}
              </div>
              <h3 className="text-[13px] md:text-[17px] font-bold leading-[1.2] tracking-[-0.01em] text-gray-900 mb-1 md:mb-2">
                {s.title}
              </h3>
              <p className="text-gray-400 text-[11px] md:text-[13px] font-medium leading-relaxed">
                {s.description}
              </p>

              {/* Corner arrow on hover */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-1 group-hover:translate-y-0">
                <div className="w-7 h-7 rounded-full flex items-center justify-center border border-gray-100" style={{ color: s.accent }}>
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
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1a2e] text-white rounded-full text-[14px] font-bold shadow-xl hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Learn More About Our Services
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};


export default FeaturesGridSection;