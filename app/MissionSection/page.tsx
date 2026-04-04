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
const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease, delay: i * 0.15 },
  }),
};
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.12 },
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
const MissionSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] dark-section flex items-center justify-center relative overflow-hidden"
    >
      {/* Gradient Ring */}
      <motion.div
        className="relative flex items-center justify-center"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={scaleIn}
        custom={0}
      >
        {/* Outer glow */}
        <div className="absolute w-[750px] h-[750px] bg-[#3B79BD]/5 blur-[80px] rounded-full pointer-events-none" />

        {/* SVG Ring with gradient */}
        <div className="relative w-[min(620px,85vw)] h-[min(620px,85vw)] flex items-center justify-center">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 620 620"
            fill="none"
          >
            <defs>
              <linearGradient
                id="ringGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#3B79BD" />
                <stop offset="50%" stopColor="#7355A4" />
                <stop offset="100%" stopColor="#3B79BD" />
              </linearGradient>
            </defs>
            <circle
              cx="310"
              cy="310"
              r="280"
              stroke="url(#ringGradient)"
              strokeWidth="55"
              fill="none"
              opacity="0.9"
            />
          </svg>

          {/* Inner content */}
          <div className="relative z-10 text-center px-8 md:px-16 max-w-[420px]">
            <motion.h3
              className="text-[22px] sm:text-[26px] md:text-[30px] font-bold text-white leading-[1.25] mb-5"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={1}
            >
              To democratize business ownership by making franchising accessible,
              transparent, and profitable for all.
            </motion.h3>
            {/* <motion.p
              className="text-white/40 text-[13px] md:text-[15px] leading-relaxed font-medium"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={2}
            >
              We are committed to meticulous market research, data-driven strategy
              development, and personalized consulting that creates a thriving
              franchise ecosystem across India.
            </motion.p> */}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MissionSection;