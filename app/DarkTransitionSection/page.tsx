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

const DarkTransitionSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] dark-section flex items-center justify-center relative"
    >
      {/* Concentric Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-white/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-[500px] h-[500px] md:w-[650px] md:h-[650px] border border-white/[0.03] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-[700px] h-[700px] md:w-[900px] md:h-[900px] border border-white/[0.02] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Text */}
      <div className="text-center z-10 px-4">
        <motion.h2
          className="text-[40px] sm:text-[60px] md:text-[96px] font-bold text-white leading-[0.9] tracking-[-0.04em]"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          Think franchise
          <br />
          <span className="text-white/60">growth</span>
        </motion.h2>
        <motion.p
          className="mt-8 text-white/30 text-[15px] md:text-[17px] max-w-[440px] mx-auto font-medium leading-relaxed"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={1}
        >
          We create comprehensive franchise solutions — from model development
          and legal compliance to lead generation and ongoing support.
        </motion.p>
      </div>

      {/* Subtle ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#3B79BD]/5 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
};
export default DarkTransitionSection;