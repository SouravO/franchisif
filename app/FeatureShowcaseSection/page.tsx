"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Users,
  BarChart3,
  Globe,
} from "lucide-react";

/* ─────────────────────── Corner Jump Animation Variants ─────────────────────── */

// Using vw/vh ensures the cards always fly from off-screen regardless of device size
const cornerVariants = {
  hidden: (corner: "tl" | "tr" | "bl" | "br") => {
    switch (corner) {
      case "tl":
        return { opacity: 0, x: "-40vw", y: "-40vh", scale: 0.4, rotate: -15 };
      case "tr":
        return { opacity: 0, x: "40vw", y: "-40vh", scale: 0.4, rotate: 15 };
      case "bl":
        return { opacity: 0, x: "-40vw", y: "40vh", scale: 0.4, rotate: -15 };
      case "br":
        return { opacity: 0, x: "40vw", y: "40vh", scale: 0.4, rotate: 15 };
      default:
        return { opacity: 0 };
    }
  },
  visible: (custom: { delay: number }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 65,
      damping: 14,
      mass: 1,
      delay: custom.delay,
    },
  }),
};

/* ─────────────────────── Feature Card Component ─────────────────────── */

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  sub: string;
  corner: "tl" | "tr" | "bl" | "br";
  delay: number;
  inView: boolean;
  theme?: "light" | "dark";
}

const FeatureCard = ({
  icon,
  title,
  value,
  sub,
  corner,
  delay,
  inView,
  theme = "light",
}: FeatureCardProps) => {
  const isLight = theme === "light";

  return (
    <motion.div
      custom={{ delay }}
      variants={cornerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="relative w-full max-w-[160px] sm:max-w-[220px] lg:max-w-[280px]"
    >
      {/* Continuous Subtle Float Idle Animation */}
      <motion.div
        animate={
          inView
            ? { y: [0, -6, 0] }
            : {}
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 0.8,
        }}
        whileHover={{ scale: 1.04, y: -8, transition: { duration: 0.2 } }}
        className={`relative p-4 sm:p-5 lg:p-7 rounded-[20px] lg:rounded-[28px] select-none cursor-default backdrop-blur-2xl border transition-all duration-300 shadow-xl lg:shadow-2xl ${
          isLight
            ? "bg-white/95 text-gray-900 border-white/40 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.25)] lg:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)]"
            : "bg-[#1f1f33]/90 text-white border-white/10 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.5)] lg:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Subtle glowing accent line on top edge */}
        <div
          className={`absolute top-0 left-4 right-4 lg:left-8 lg:right-8 h-[2px] rounded-full ${
            isLight
              ? "bg-gradient-to-r from-transparent via-[#3B79BD]/50 to-transparent"
              : "bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
          }`}
        />

        {/* Responsive Icon with radial glow */}
        <div className="relative mb-3 lg:mb-5">
          <div
            className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl flex items-center justify-center relative z-10 ${
              isLight
                ? "bg-[#3B79BD]/10 text-[#3B79BD]"
                : "bg-indigo-500/15 text-indigo-400"
            }`}
          >
            {icon}
          </div>
          <div
            className={`absolute inset-0 blur-md lg:blur-lg rounded-full opacity-60 ${
              isLight ? "bg-[#3B79BD]/20" : "bg-indigo-500/20"
            }`}
          />
        </div>

        {/* Content */}
        <p
          className={`text-[9px] sm:text-[10px] lg:text-[12px] font-bold uppercase tracking-wider mb-0.5 lg:mb-1 ${
            isLight ? "text-gray-400" : "text-gray-400"
          }`}
        >
          {title}
        </p>
        <p className="text-[22px] sm:text-[28px] lg:text-[34px] font-black tracking-tight leading-none mb-1 lg:mb-2">
          {value}
        </p>
        <p
          className={`text-[8px] sm:text-[9px] lg:text-[11px] font-medium whitespace-nowrap overflow-hidden text-ellipsis ${
            isLight ? "text-gray-500" : "text-gray-400"
          }`}
        >
          {sub}
        </p>
      </motion.div>
    </motion.div>
  );
};

/* ─────────────────────── Main Section ─────────────────────── */

const FeatureShowcaseSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Triggers when 25% of section enters viewport (more forgiving for mobile heights)
  const inView = useInView(sectionRef, {
    once: false,
    amount: 0.25,
  });

  return (
    <section
      ref={sectionRef}
      className="snap-section relative min-h-[100svh] bg-[#0c0c14] flex flex-col items-center justify-center overflow-hidden py-12 lg:py-16 px-4 sm:px-10 snap-start snap-always"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Background Aesthetics ── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Subtle technical dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] lg:[background-size:32px_32px]" />

        {/* Ambient Corner Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[300px] lg:w-[450px] h-[300px] lg:h-[450px] bg-[#3B79BD]/10 blur-[100px] lg:blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[300px] lg:w-[450px] h-[300px] lg:h-[450px] bg-indigo-600/10 blur-[100px] lg:blur-[140px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] lg:w-[700px] h-[400px] lg:h-[700px] bg-[#3B79BD]/8 blur-[100px] lg:blur-[160px] rounded-full" />

        {/* Radar Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[500px] md:w-[700px] h-[280px] sm:h-[500px] md:h-[700px] border border-white/[0.04] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[750px] md:w-[1000px] h-[400px] sm:h-[750px] md:h-[1000px] border border-white/[0.02] border-dashed rounded-full" />
      </div>

      {/* ── Responsive Grid Container ── */}
      {/* 
        Mobile: 2 Columns, 3 Rows (Top cards, Center Text, Bottom Cards)
        Desktop: 3 Columns, 2 Rows 
      */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-3 sm:gap-6 md:gap-4 items-center justify-between h-full min-h-[500px] lg:min-h-[650px]">
        
        {/* Top-Left Card */}
        <div className="w-full flex justify-start items-end md:items-center col-span-1 md:col-start-1 md:row-start-1">
          <FeatureCard
            corner="tl"
            theme="light"
            icon={<Building2 className="w-4 h-4 lg:w-6 lg:h-6" />}
            title="Franchise Models"
            value="40+"
            sub="Brands across India"
            delay={0.1}
            inView={inView}
          />
        </div>

        {/* Top-Right Card */}
        <div className="w-full flex justify-end items-end md:items-center col-span-1 md:col-start-3 md:row-start-1">
          <FeatureCard
            corner="tr"
            theme="light"
            icon={<BarChart3 className="w-4 h-4 lg:w-6 lg:h-6" />}
            title="Lead Generation"
            value="100%"
            sub="Conversion focused"
            delay={0.2}
            inView={inView}
          />
        </div>

        {/* Central Title */}
        <div className="w-full col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 md:row-span-2 flex flex-col items-center justify-center text-center order-none z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={
              inView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.85 }
            }
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative"
          >
            {/* Soft text halo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[#3B79BD]/20 blur-[50px] lg:blur-[70px] rounded-full pointer-events-none" />

            <h2 className="text-[40px] sm:text-[54px] lg:text-[104px] font-black leading-[0.95] lg:leading-[0.9] tracking-tight text-white">
              Think
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#3B79BD] to-[#2563EB]">
                Franchisify
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Bottom-Left Card */}
        <div className="w-full flex justify-start items-start md:items-center col-span-1 md:col-start-1 md:row-start-2">
          <FeatureCard
            corner="bl"
            theme="dark"
            icon={<Globe className="w-4 h-4 lg:w-6 lg:h-6" />}
            title="Legal Compliance"
            value="End-to-End"
            sub="Docs & agreements"
            delay={0.3}
            inView={inView}
          />
        </div>

        {/* Bottom-Right Card */}
        <div className="w-full flex justify-end items-start md:items-center col-span-1 md:col-start-3 md:row-start-2">
          <FeatureCard
            corner="br"
            theme="dark"
            icon={<Users className="w-4 h-4 lg:w-6 lg:h-6" />}
            title="Industries Covered"
            value="10+"
            sub="Diverse categories"
            delay={0.4}
            inView={inView}
          />
        </div>

      </div>
    </section>
  );
};

export default FeatureShowcaseSection;
