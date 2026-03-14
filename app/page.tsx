"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValueEvent,
  useSpring,
} from "framer-motion";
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
  ChevronDown,
} from "lucide-react";

/* ─────────────────────── Animation Helpers ─────────────────────── */

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: i * 0.12 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease, delay: i * 0.15 },
  }),
};

const slideInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease, delay: i * 0.12 },
  }),
};

const slideInRight = {
  hidden: { opacity: 0, x: 80 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease, delay: i * 0.12 },
  }),
};

/* helper hook: returns ref + isInView */
function useSection(margin = "-20%") {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: margin as any });
  return { ref, inView };
}

/* ─────────────── Floating Info Card (reused in Hero) ──── */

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
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.8, ease, delay: delay + 0.5 }}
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
      <p className={`text-[10px] uppercase font-bold tracking-wider ${dark ? "text-gray-400" : "text-gray-400"}`}>
        {label}
      </p>
    </div>
    <p className="text-[20px] font-black tracking-tight">{value}</p>
    {sub && (
      <p className={`text-[10px] mt-1 font-semibold ${dark ? "text-gray-500" : "text-gray-300"}`}>
        {sub}
      </p>
    )}
  </motion.div>
);

/* ═══════════════════════════════════════════════════════════════════
   SECTION 1 — HERO (Light) with Parallax
   ═══════════════════════════════════════════════════════════════════ */

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const circleScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const circleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="snap-section bg-white flex flex-col relative"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Nav */}
      <motion.nav
        className="w-full flex justify-between items-center px-6 md:px-20 py-7 z-50 relative"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.1 }}
      >
        <motion.div className="flex items-center gap-2 cursor-pointer" whileHover={{ scale: 1.02 }}>
          <img src="/logo.png" alt="Franchisify Logo" width={70} />
        </motion.div>

        <motion.div
          className="hidden lg:flex items-center gap-14 text-[13px] font-bold text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {["Home", "About", "Contact Us"].map((item, index) => (
            <motion.div key={item} whileHover={{ y: -2, color: "#000" }} transition={{ duration: 0.2 }}>
              <Link
                href={index === 0 ? "/" : index === 1 ? "/about" : "#"}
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
        {/* Concentric Circles BG — parallax on scroll */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
          style={{ scale: circleScale, opacity: circleOpacity }}
        >
          <motion.div
            className="w-[350px] h-[350px] md:w-[440px] md:h-[440px] border-2 border-[#3B79BD]/15 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="w-[550px] h-[550px] md:w-[680px] md:h-[680px] border-2 border-[#7355A4]/10 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.04, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          />
          <motion.div
            className="w-[650px] h-[650px] md:w-[900px] md:h-[900px] border-[2px] border-dashed border-gray-200/50 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        {/* Floating Info Cards — parallax */}
        <motion.div style={{ y: cardsY, opacity: heroOpacity }} className="contents">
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
        </motion.div>

        {/* Main Text — parallax moves up on scroll */}
        <motion.div
          className="text-center z-10 flex flex-col items-center px-4"
          style={{ y: textY, opacity: heroOpacity }}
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
            We transform ambitious businesses into thriving franchise networks — globally,
            efficiently, and with complete support at every step.
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-5" variants={fadeUp} custom={3}>
            <Link href="/about">
              <motion.button
                className="px-10 py-4 bg-black text-white rounded-full text-[15px] font-bold shadow-xl hover:shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started Now
              </motion.button>
            </Link>
            <motion.button
              className="px-10 py-4 border-2 border-gray-100 text-gray-900 rounded-full text-[15px] font-bold hover:bg-gray-50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center gap-3 text-gray-300 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{ opacity: heroOpacity }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 2 — Dark Transition ("Think Franchise Growth") + Parallax
   ═══════════════════════════════════════════════════════════════════ */

const DarkTransitionSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, inView } = useSection("-30%");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -60]);
  const textScale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.85, 1, 1, 0.95]);
  const circle1Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1.2]);
  const circle2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 1.3]);
  const circle3Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 1.4]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8]);

  return (
    <section
      ref={sectionRef}
      className="snap-section bg-[#1a1a2e] flex items-center justify-center relative"
    >
      <div ref={viewRef} className="absolute inset-0" />

      {/* Concentric Circles — expand on scroll */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-white/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ scale: circle1Scale }}
        />
        <motion.div
          className="w-[500px] h-[500px] md:w-[650px] md:h-[650px] border border-white/[0.03] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ scale: circle2Scale }}
        />
        <motion.div
          className="w-[700px] h-[700px] md:w-[900px] md:h-[900px] border border-white/[0.02] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ scale: circle3Scale }}
        />
      </div>

      {/* Text — parallax scroll + scale */}
      <motion.div className="text-center z-10 px-4" style={{ y: textY, scale: textScale, opacity: bgOpacity }}>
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
          From local shop to national chain — we handle the strategy, compliance, and expansion so
          you can focus on what matters.
        </motion.p>
      </motion.div>

      {/* Ambient glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#3B79BD]/8 blur-[120px] rounded-full pointer-events-none"
        style={{ opacity: bgOpacity }}
      />
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 3 — Feature Showcase ("Think Franchisify") + Card Parallax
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
  floatY?: any;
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
  floatY,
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
    style={floatY ? { y: floatY } : undefined}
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
      <p className={`text-[10px] mt-1 font-semibold ${dark ? "text-gray-400" : "text-gray-500"}`}>
        {sub}
      </p>
    )}
  </motion.div>
);

const FeatureShowcaseSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, inView } = useSection("-25%");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Each card group floats at different speeds — parallax depth effect
  const topCardsY = useTransform(scrollYProgress, [0, 1], [60, -40]);
  const bottomCardsY = useTransform(scrollYProgress, [0, 1], [80, -60]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -50]);
  const textScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.9, 1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="snap-section bg-[#1a1a2e] flex items-center justify-center relative"
    >
      <div ref={viewRef} className="absolute inset-0" />

      {/* Concentric circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[300px] h-[300px] md:w-[380px] md:h-[380px] border border-white/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-[480px] h-[480px] md:w-[600px] md:h-[600px] border border-white/[0.03] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Center text — scroll-driven */}
      <motion.div className="text-center z-10" style={{ y: textY, scale: textScale }}>
        <motion.h2
          className="text-[56px] sm:text-[72px] md:text-[96px] font-bold text-white leading-[0.9] tracking-[-0.04em]"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          Think
          <br />
          <span className="text-[#3B79BD]">Franchisify</span>
        </motion.h2>
      </motion.div>

      {/* Floating Feature Cards — parallax depth */}
      <FeatureFloatCard
        icon={<Building2 className="w-4 h-4" />}
        title="Time to Expand"
        value="1,500"
        sub="New locations this year"
        dark
        className="top-[14%] left-[8%] md:left-[14%]"
        delay={1}
        inView={inView}
        floatY={topCardsY}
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
        floatY={topCardsY}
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
        floatY={bottomCardsY}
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
        floatY={bottomCardsY}
      />
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 4 — Mission (Gradient Circle) + Ring rotation on scroll
   ═══════════════════════════════════════════════════════════════════ */

const MissionSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, inView } = useSection("-25%");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const ringScale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.7, 1, 1, 0.9]);
  const textY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [60, 0, -40]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.6, 0.6, 0]);

  return (
    <section
      ref={sectionRef}
      className="snap-section bg-[#1a1a2e] flex items-center justify-center relative overflow-hidden"
    >
      <div ref={viewRef} className="absolute inset-0" />

      {/* Gradient Ring — rotates with scroll */}
      <motion.div
        className="relative flex items-center justify-center"
        style={{ scale: ringScale }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute w-[750px] h-[750px] bg-[#3B79BD]/8 blur-[100px] rounded-full pointer-events-none"
          style={{ opacity: glowOpacity }}
        />

        {/* SVG Ring with gradient — rotation on scroll */}
        <div className="relative w-[min(620px,85vw)] h-[min(620px,85vw)] flex items-center justify-center">
          <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 620 620"
            fill="none"
            style={{ rotate: ringRotate }}
          >
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B79BD" />
                <stop offset="50%" stopColor="#7355A4" />
                <stop offset="100%" stopColor="#3B79BD" />
              </linearGradient>
            </defs>
            <circle cx="310" cy="310" r="280" stroke="url(#ringGradient)" strokeWidth="55" fill="none" opacity="0.9" />
          </motion.svg>

          {/* Inner content — text scrolls separately */}
          <motion.div className="relative z-10 text-center px-8 md:px-16 max-w-[420px]" style={{ y: textY }}>
            <motion.h3
              className="text-[22px] sm:text-[26px] md:text-[30px] font-bold text-white leading-[1.25] mb-5"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={1}
            >
              We believe every great business deserves to become a franchise — easily and globally.
            </motion.h3>
            <motion.p
              className="text-white/40 text-[13px] md:text-[15px] leading-relaxed font-medium"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={2}
            >
              Franchisify&apos;s platform empowers you to replicate your proven model, expand into new
              markets, and manage franchisees — all while simplifying operations for you and your
              partners.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 5 — Features Grid (Light) + Horizontal drag scroll
   ═══════════════════════════════════════════════════════════════════ */

const FeaturesGridSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, inView } = useSection("-20%");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollWidth, setScrollWidth] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headlineX = useTransform(scrollYProgress, [0, 0.4], [-60, 0]);
  const headlineOpacity = useTransform(scrollYProgress, [0.05, 0.3], [0, 1]);

  useEffect(() => {
    const updateWidth = () => {
      if (scrollRef.current) {
        setScrollWidth(scrollRef.current.scrollWidth - scrollRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [inView]);

  const features = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: "100% compliance,\neverywhere",
      description: "Navigate local franchise laws, regulations, and contracts with complete confidence.",
      dark: true,
      accent: "#3B79BD",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Effortless\nonboarding",
      description: "Digitally onboard new franchisees quickly for a seamless start to their journey.",
      dark: false,
      accent: "#7355A4",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "Real-time\nanalytics",
      description: "Track franchisee performance, revenue, and KPIs across your entire network in real time.",
      dark: true,
      accent: "#7355A4",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Territory\nmapping",
      description: "AI-powered territory analysis to identify the best markets and prevent franchise overlap.",
      dark: false,
      accent: "#3B79BD",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Brand\nprotection",
      description: "Ensure brand consistency across all locations with centralized asset management and guidelines.",
      dark: true,
      accent: "#3B79BD",
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Growth\ntools",
      description: "Marketing automation, lead generation, and CRM tools built specifically for franchise expansion.",
      dark: false,
      accent: "#7355A4",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="snap-section bg-white flex items-center relative overflow-hidden"
    >
      <div ref={viewRef} className="absolute inset-0" />

      <div className="w-full">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-0">
          {/* Left — Headline (slide from left on scroll) */}
          <motion.div
            className="flex-shrink-0 w-full lg:w-[380px] px-6 md:px-12 lg:pl-16 lg:pr-8"
            style={{ x: headlineX, opacity: headlineOpacity }}
          >
            <motion.h2
              className="text-[38px] sm:text-[48px] md:text-[56px] font-bold leading-[0.95] tracking-[-0.03em] text-black mb-6"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={slideInLeft}
              custom={0}
            >
              Build
              <br />
              and scale
              <br />
              franchises
              <br />
              <span className="text-[#3B79BD]">anywhere</span>
            </motion.h2>
            <motion.p
              className="text-gray-400 text-[14px] md:text-[15px] font-medium leading-relaxed max-w-[340px] mb-4"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={slideInLeft}
              custom={1}
            >
              Growing your brand across borders?
              <br />
              Franchisify makes it fast and easy to{" "}
              <span className="text-[#3B79BD] font-semibold bg-[#3B79BD]/5 px-1.5 py-0.5 rounded">
                launch and manage
              </span>{" "}
              franchises across 160+ countries.
            </motion.p>

            <motion.button
              className="mt-4 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#3B79BD] to-[#7355A4] text-white rounded-full text-[14px] font-bold shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={slideInLeft}
              custom={2}
            >
              <ArrowRight className="w-4 h-4" />
              Start Now
            </motion.button>

            {/* Scroll hint */}
            <motion.div
              className="hidden lg:flex items-center gap-2 mt-8 text-gray-300"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <div className="w-8 h-[1px] bg-gray-200" />
              <p className="text-[10px] font-bold uppercase tracking-[0.15em]">Drag to explore</p>
              <motion.div animate={{ x: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight className="w-3 h-3" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right — Horizontal scrolling cards */}
          <div className="flex-1 overflow-hidden w-full lg:w-auto" ref={scrollRef}>
            <motion.div
              className="flex gap-5 pl-6 lg:pl-0 pr-12 cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ right: 0, left: -scrollWidth }}
              dragElastic={0.05}
              dragTransition={{ bounceStiffness: 400, bounceDamping: 40 }}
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
                  variants={slideInRight}
                  custom={i * 0.6 + 0.3}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-auto"
                    style={{
                      backgroundColor: f.dark ? `${f.accent}20` : `${f.accent}10`,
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
              <div className="flex-shrink-0 w-4" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE — Smooth Scroll Container (proximity snap)
   ═══════════════════════════════════════════════════════════════════ */

export default function FranchisifyHome() {
  return (
    <main className="snap-container">
      <HeroSection />
      <DarkTransitionSection />
      <FeatureShowcaseSection />
      <MissionSection />
      <FeaturesGridSection />
    </main>
  );
}
