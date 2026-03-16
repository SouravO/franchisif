"use client";

import React, { useRef, useState } from "react";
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
  Mail,
  Phone,
} from "lucide-react";
import Footer from "@/components/Footer";

/* ─────────────────────── Animation Helpers ─────────────────────── */

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.12 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease, delay: i * 0.15 },
  }),
};

/* helper hook: returns ref + isInView */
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

/* ─────────────── Floating Info Card (reused across sections) ──── */

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  dark?: boolean;
  className?: string;
  delay?: number;
}

const InfoCard = ({
  icon,
  label,
  value,
  sub,
  dark = false,
  className = "",
  delay = 0,
}: InfoCardProps) => (
  <motion.div
    className={`absolute w-[200px] p-5 rounded-[24px] z-20 cursor-default select-none
      ${
        dark
          ? "bg-[#2d2d44] shadow-[0_24px_48px_-8px_rgba(0,0,0,0.35)] text-white"
          : "bg-white border border-gray-100 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)] text-gray-900"
      } ${className}`}
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease, delay: delay + 0.4 }}
    whileHover={{
      scale: 1.06,
      y: -6,
      transition: { duration: 0.5, ease },
    }}
  >
    <div className="flex items-center gap-2.5 mb-3">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs
          ${dark ? "bg-[#3B79BD]/20 text-[#3B79BD]" : "bg-[#3B79BD]/10 text-[#3B79BD]"}`}
      >
        {icon}
      </div>
      <p
        className={`text-[10px] uppercase font-bold tracking-wider ${
          dark ? "text-gray-400" : "text-gray-400"
        }`}
      >
        {label}
      </p>
    </div>
    <p className="text-[20px] font-black tracking-tight">{value}</p>
    {sub && (
      <p
        className={`text-[10px] mt-1 font-semibold ${dark ? "text-gray-500" : "text-gray-300"}`}
      >
        {sub}
      </p>
    )}
  </motion.div>
);

/* ═══════════════════════════════════════════════════════════════════
   SECTION 1 — HERO (Light)
   ═══════════════════════════════════════════════════════════════════ */

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  return (
    <section
      className="snap-section bg-white flex flex-col"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Nav */}
      <motion.nav
        className="w-full flex justify-between items-center px-6 md:px-20 py-7 z-50 relative"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.1 }}
      >
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          whileHover={{ scale: 1.02 }}
        >
          <Image src="/logo.png" alt="Franchisify Logo" width={70} height={70} />
        </motion.div>

        <motion.div
          className="hidden lg:flex items-center gap-14 text-[13px] font-bold text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {["Home", "About", "Contact Us"].map((item, index) => (
            <motion.div
              key={item}
              whileHover={{ y: -2, color: "#000" }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={index === 0 ? "/" : index === 1 ? "/about" : "#contact"}
                className="hover:text-black transition-colors uppercase tracking-widest"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.nav>

      {/* Hero Content */}
      <div className="relative flex-1 flex flex-col items-center justify-center -mt-8">
        {/* Concentric Circles BG */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
        >
          <motion.div
            className="w-[350px] h-[350px] md:w-[440px] md:h-[440px] border-2 border-[#3B79BD]/15 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="w-[550px] h-[550px] md:w-[680px] md:h-[680px] border-2 border-[#7355A4]/10 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.04, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          />
          <motion.div
            className="w-[650px] h-[650px] md:w-[900px] md:h-[900px] border-[2px] border-dashed border-gray-200/50 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        {/* Floating Info Cards */}
        <InfoCard
          icon={<Building2 className="w-4 h-4" />}
          label="Franchises Built"
          value="1,250+"
          sub="Across 40+ countries"
          className="top-[6%] left-[10%] rotate-[-4deg]"
          delay={0.1}
        />
        <InfoCard
          icon={<TrendingUp className="w-4 h-4" />}
          label="Revenue Growth"
          value="340%"
          sub="Avg. partner growth"
          dark
          className="top-[8%] right-[10%] rotate-[3deg]"
          delay={0.2}
        />
        <InfoCard
          icon={<MapPin className="w-4 h-4" />}
          label="Locations"
          value="8,500+"
          sub="Global franchise locations"
          dark
          className="bottom-[16%] left-[8%] rotate-[2deg]"
          delay={0.3}
        />
        <InfoCard
          icon={<Users className="w-4 h-4" />}
          label="Partners"
          value="3,200+"
          sub="Active franchise partners"
          className="bottom-[14%] right-[12%] rotate-[-3deg]"
          delay={0.4}
        />

        {/* Main Text */}
        <motion.div
          className="text-center z-10 flex flex-col items-center px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="text-[11px] md:text-[13px] font-black text-[#3B79BD] uppercase tracking-[0.35em] mb-5"
            variants={fadeUp}
            custom={0}
          >
            The New Standard of Franchising
          </motion.p>

          <motion.h1
            className="text-[52px] sm:text-[64px] md:text-[76px] font-bold leading-[0.88] tracking-[-0.04em] text-black mb-8"
            variants={fadeUp}
            custom={1}
          >
            Build Your <br /> Franchise Empire
          </motion.h1>

          <motion.p
            className="text-gray-400 text-[15px] md:text-[17px] font-medium max-w-[480px] leading-relaxed mb-10"
            variants={fadeUp}
            custom={2}
          >
            We transform ambitious businesses into thriving franchise networks —
            globally, efficiently, and with complete support at every step.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-5"
            variants={fadeUp}
            custom={3}
          >
            <Link href="/about">
              <motion.button
                className="px-10 py-4 bg-black text-white rounded-full text-[15px] font-bold shadow-xl hover:shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started Now
              </motion.button>
            </Link>
            <Link href="/about">
              <motion.button
                className="px-10 py-4 border-2 border-gray-100 text-gray-900 rounded-full text-[15px] font-bold hover:bg-gray-50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center gap-3 text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Trusted by 5M+ Businesses
          </p>
          <motion.div
            className="w-[1px] h-10 bg-gradient-to-b from-gray-200 to-transparent"
            animate={{ scaleY: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 2 — Dark Transition ("Think Franchise Growth")
   ═══════════════════════════════════════════════════════════════════ */

const DarkTransitionSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] flex items-center justify-center relative"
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
          className="text-[56px] sm:text-[72px] md:text-[96px] font-bold text-white leading-[0.9] tracking-[-0.04em]"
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
          From local shop to national chain — we handle the strategy,
          compliance, and expansion so you can focus on what matters.
        </motion.p>
      </div>

      {/* Subtle ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#3B79BD]/5 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 3 — Dark Feature Showcase ("Think Franchisify")
   ═══════════════════════════════════════════════════════════════════ */

interface FeatureFloatCardProps {
  icon: React.ReactNode;
  title: string;
  value?: string;
  sub?: string;
  dark?: boolean;
  className?: string;
  delay?: number;
  inView: boolean;
}

const FeatureFloatCard = ({
  icon,
  title,
  value,
  sub,
  dark = true,
  className = "",
  delay = 0,
  inView,
}: FeatureFloatCardProps) => (
  <motion.div
    className={`absolute w-[190px] p-5 rounded-[22px] z-20 cursor-default select-none
      ${
        dark
          ? "bg-white text-gray-900 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)]"
          : "bg-[#2d2d44] text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.4)]"
      } ${className}`}
    initial="hidden"
    animate={inView ? "visible" : "hidden"}
    variants={scaleIn}
    custom={delay}
  >
    <div
      className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3
        ${dark ? "bg-[#3B79BD]/10 text-[#3B79BD]" : "bg-[#7355A4]/20 text-[#7355A4]"}`}
    >
      {icon}
    </div>
    <p className="text-[13px] font-bold mb-1">{title}</p>
    {value && <p className="text-[22px] font-black tracking-tight">{value}</p>}
    {sub && (
      <p
        className={`text-[10px] mt-1 font-semibold ${dark ? "text-gray-400" : "text-gray-500"}`}
      >
        {sub}
      </p>
    )}
  </motion.div>
);

const FeatureShowcaseSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] flex items-center justify-center relative"
    >
      {/* Concentric circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[300px] h-[300px] md:w-[380px] md:h-[380px] border border-white/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-[480px] h-[480px] md:w-[600px] md:h-[600px] border border-white/[0.03] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Center text */}
      <motion.div
        className="text-center z-10"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeUp}
        custom={0}
      >
        <h2 className="text-[56px] sm:text-[72px] md:text-[96px] font-bold text-white leading-[0.9] tracking-[-0.04em]">
          Think
          <br />
          <span className="text-[#3B79BD]">Franchisify</span>
        </h2>
      </motion.div>

      {/* Floating Feature Cards */}
      <FeatureFloatCard
        icon={<Building2 className="w-4 h-4" />}
        title="Time to Expand"
        value="1,500"
        sub="New locations this year"
        dark
        className="top-[14%] left-[8%] md:left-[14%]"
        delay={1}
        inView={inView}
      />
      <FeatureFloatCard
        icon={<BarChart3 className="w-4 h-4" />}
        title="Weekly Revenue"
        value="897.00"
        sub="Week 4, July"
        dark
        className="top-[12%] right-[8%] md:right-[14%]"
        delay={2}
        inView={inView}
      />
      <FeatureFloatCard
        icon={<Globe className="w-4 h-4" />}
        title="Franchise License"
        value="35,900.50"
        sub="License #5982 · 08/29"
        dark={false}
        className="bottom-[14%] left-[6%] md:left-[12%]"
        delay={3}
        inView={inView}
      />
      <FeatureFloatCard
        icon={<Users className="w-4 h-4" />}
        title="Active Partners"
        value="35,900.50"
        sub="950 AM · 2,345 PM"
        dark={false}
        className="bottom-[14%] right-[6%] md:right-[11%]"
        delay={4}
        inView={inView}
      />
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 4 — Mission (Gradient Circle)
   ═══════════════════════════════════════════════════════════════════ */

const MissionSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] flex items-center justify-center relative overflow-hidden"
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
              We believe every great business deserves to become a franchise —
              easily and globally.
            </motion.h3>
            <motion.p
              className="text-white/40 text-[13px] md:text-[15px] leading-relaxed font-medium"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={2}
            >
              Franchisify&apos;s platform empowers you to replicate your proven
              model, expand into new markets, and manage franchisees — all while
              simplifying operations for you and your partners.
            </motion.p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 5 — Features Grid (Light)
   ═══════════════════════════════════════════════════════════════════ */

const FeaturesGridSection = () => {
  const { ref, inView } = useSection();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollWidth, setScrollWidth] = React.useState(0);

  React.useEffect(() => {
    if (scrollRef.current) {
      setScrollWidth(
        scrollRef.current.scrollWidth - scrollRef.current.offsetWidth,
      );
    }
  }, [inView]);

  const features = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: "100% compliance,\neverywhere",
      description:
        "Navigate local franchise laws, regulations, and contracts with complete confidence.",
      dark: true,
      accent: "#3B79BD",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Effortless\nonboarding",
      description:
        "Digitally onboard new franchisees quickly for a seamless start to their journey.",
      dark: false,
      accent: "#7355A4",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "Real-time\nanalytics",
      description:
        "Track franchisee performance, revenue, and KPIs across your entire network in real time.",
      dark: true,
      accent: "#7355A4",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Territory\nmapping",
      description:
        "AI-powered territory analysis to identify the best markets and prevent franchise overlap.",
      dark: false,
      accent: "#3B79BD",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Brand\nprotection",
      description:
        "Ensure brand consistency across all locations with centralized asset management and guidelines.",
      dark: true,
      accent: "#3B79BD",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Growth\ntools",
      description:
        "Marketing automation, lead generation, and CRM tools built specifically for franchise expansion.",
      dark: false,
      accent: "#7355A4",
    },
  ];

  return (
    <section
      ref={ref}
      className="snap-section bg-white flex items-center relative overflow-hidden"
    >
      <div className="w-full">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-0">
          {/* Left — Headline + CTA (fixed side) */}
          <motion.div
            className="flex-shrink-0 w-full lg:w-[380px] px-6 md:px-12 lg:pl-16 lg:pr-8"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="text-[38px] sm:text-[48px] md:text-[56px] font-bold leading-[0.95] tracking-[-0.03em] text-black mb-6">
              Build
              <br />
              and scale
              <br />
              franchises
              <br />
              <span className="text-[#3B79BD]">anywhere</span>
            </h2>
            <p className="text-gray-400 text-[14px] md:text-[15px] font-medium leading-relaxed max-w-[340px] mb-4">
              Growing your brand across borders?
              <br />
              Franchisify makes it fast and easy to{" "}
              <span className="text-[#3B79BD] font-semibold bg-[#3B79BD]/5 px-1.5 py-0.5 rounded">
                launch and manage
              </span>{" "}
              franchises across 160+ countries.
            </p>

            <Link href="#contact">
              <motion.button
                className="mt-4 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#3B79BD] to-[#7355A4] text-white rounded-full text-[14px] font-bold shadow-lg hover:shadow-xl transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <ArrowRight className="w-4 h-4" />
                Start Now
              </motion.button>
            </Link>

            {/* Scroll hint */}
            <motion.div
              className="hidden lg:flex items-center gap-2 mt-8 text-gray-300"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="w-8 h-[1px] bg-gray-200" />
              <p className="text-[10px] font-bold uppercase tracking-[0.15em]">
                Drag to explore
              </p>
              <ArrowRight className="w-3 h-3" />
            </motion.div>
          </motion.div>

          {/* Right — Horizontal scrolling cards */}
          <div
            className="flex-1 overflow-hidden w-full lg:w-auto"
            ref={scrollRef}
          >
            <motion.div
              className="flex gap-5 pl-6 lg:pl-0 pr-12 cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ right: 0, left: -scrollWidth }}
              dragElastic={0.08}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
            >
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  className={`flex-shrink-0 w-[280px] md:w-[300px] rounded-[28px] p-7 min-h-[320px] flex flex-col justify-between select-none
                    ${
                      f.dark
                        ? "bg-[#1a1a2e] text-white"
                        : "bg-white border border-gray-100 text-gray-900 shadow-[0_4px_30px_-8px_rgba(0,0,0,0.06)]"
                    }`}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  variants={fadeUp}
                  custom={i * 0.8 + 0.5}
                >
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-auto`}
                    style={{
                      backgroundColor: f.dark
                        ? `${f.accent}20`
                        : `${f.accent}10`,
                      color: f.accent,
                    }}
                  >
                    {f.icon}
                  </div>
                  <div className="mt-6">
                    <h3 className="text-[26px] md:text-[30px] font-bold leading-[1.05] tracking-[-0.02em] mb-3 whitespace-pre-line">
                      {f.title}
                    </h3>
                    <p
                      className={`text-[13px] font-medium leading-relaxed ${
                        f.dark ? "text-white/40" : "text-gray-400"
                      }`}
                    >
                      {f.description}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* End spacer */}
              <div className="flex-shrink-0 w-4" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE — Scroll-Snap Container
   ═══════════════════════════════════════════════════════════════════ */

export default function FranchisifyHome() {
  return (
    <main className="snap-container">
      <HeroSection />
      <DarkTransitionSection />
      <FeatureShowcaseSection />
      <MissionSection />
      <FeaturesGridSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   SECTION 6 — CONTACT FORM (Dark)
   ═══════════════════════════════════════════════════════════════════ */

const ContactSection = () => {
  const { ref, inView } = useSection();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct WhatsApp message
    const message =
      `*New Contact Inquiry*\n\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Company:* ${formData.company}\n` +
      `*Interest:* ${formData.interest}\n\n` +
      `*Message:*\n${formData.message}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "1234567890"; // Placeholder from implementation plan

    // Redirect to WhatsApp
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank",
    );
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="snap-section bg-[#1a1a2e] flex items-center relative overflow-hidden text-white"
    >
      <div className="absolute inset-0 radial-glow pointer-events-none opacity-40" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] radial-glow-purple opacity-20 pointer-events-none" />

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1400px] mx-auto w-full px-6 md:px-20 z-10 gap-16 lg:items-center py-20 lg:py-0">
        {/* Left Side: Info */}
        <motion.div
          className="flex-1 lg:max-w-xl flex flex-col justify-center"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          <p className="text-[12px] md:text-[14px] font-black text-[#3B79BD] uppercase tracking-[0.4em] mb-6">
            Get In Touch
          </p>
          <h2 className="text-[48px] md:text-[64px] font-bold leading-[0.95] tracking-[-0.03em] mb-8">
            Let&apos;s talk <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B79BD] to-[#7355A4]">
              expansion.
            </span>
          </h2>
          <p className="text-white/40 text-[16px] md:text-[18px] font-medium leading-relaxed mb-12 max-w-[480px]">
            Whether you&apos;re looking to franchise your existing business or
            expand an established network, our experts are here to guide you.
          </p>

          <div className="space-y-8 mt-2">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-[#3B79BD]/10 border border-[#3B79BD]/20 flex items-center justify-center text-[#3B79BD]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-500 text-[11px] font-bold uppercase tracking-wider mb-1">
                  Email Us
                </p>
                <a
                  href="mailto:hello@franchisify.com"
                  className="text-lg font-medium hover:text-[#3B79BD] transition-colors"
                >
                  hello@franchisify.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-[#7355A4]/10 border border-[#7355A4]/20 flex items-center justify-center text-[#7355A4]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-500 text-[11px] font-bold uppercase tracking-wider mb-1">
                  Call Us
                </p>
                <a
                  href="tel:+18005550199"
                  className="text-lg font-medium hover:text-[#7355A4] transition-colors"
                >
                  +1 (800) 555-0199
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-500 text-[11px] font-bold uppercase tracking-wider mb-1">
                  Headquarters
                </p>
                <p className="text-lg font-medium text-gray-300">
                  100 Innovation Way, NY
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          className="flex-1 w-full max-w-2xl mt-10 lg:mt-0"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={scaleIn}
          custom={1}
        >
          <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 md:p-10 relative overflow-hidden backdrop-blur-xl shadow-2xl">
            {/* Form Glow */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] radial-glow opacity-30 pointer-events-none" />

            <form
              onSubmit={handleSubmit}
              className="relative z-10 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-400 text-[12px] font-semibold mb-2 ml-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#3B79BD] focus:bg-white/10 transition-all text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-[12px] font-semibold mb-2 ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#3B79BD] focus:bg-white/10 transition-all text-sm"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-400 text-[12px] font-semibold mb-2 ml-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#3B79BD] focus:bg-white/10 transition-all text-sm"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-[12px] font-semibold mb-2 ml-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#3B79BD] focus:bg-white/10 transition-all text-sm"
                    placeholder="Acme Corp"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 text-[12px] font-semibold mb-2 ml-1">
                  Area of Interest
                </label>
                <div className="relative">
                  <select
                    name="interest"
                    required
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white appearance-none focus:outline-none focus:border-[#3B79BD] focus:bg-white/10 transition-all text-sm"
                  >
                    <option value="" disabled className="bg-[#111] text-gray-500">
                      Select an option...
                    </option>
                    <option
                      value="Franchise My Business"
                      className="bg-[#111] text-white"
                    >
                      Franchise My Business
                    </option>
                    <option
                      value="Buy a Franchise"
                      className="bg-[#111] text-white"
                    >
                      Buy a Franchise
                    </option>
                    <option
                      value="Software Platform Inquiry"
                      className="bg-[#111] text-white"
                    >
                      Software Platform Inquiry
                    </option>
                    <option value="Partnership" className="bg-[#111] text-white">
                      Partnership
                    </option>
                    <option value="Other" className="bg-[#111] text-white">
                      Other
                    </option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-400 text-[12px] font-semibold mb-2 ml-1">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#3B79BD] focus:bg-white/10 transition-all resize-none text-sm"
                  placeholder="Tell us about your goals..."
                />
              </div>

              <motion.button
                type="submit"
                className="mt-2 w-full flex items-center justify-center gap-2 py-4 bg-[#3B79BD] text-white rounded-2xl text-[15px] font-bold hover:bg-[#2d6299] transition-all shadow-[0_20px_40px_-15px_rgba(59,121,189,0.4)]"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Request via WhatsApp
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
