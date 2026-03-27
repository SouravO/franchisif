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
    className={`hidden lg:block absolute w-[180px] xl:w-[200px] p-4 xl:p-5 rounded-[24px] z-20 cursor-default select-none
      ${dark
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
        className={`text-[10px] uppercase font-bold tracking-wider ${dark ? "text-gray-400" : "text-gray-400"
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
        className="w-full flex justify-between items-center px-5 md:px-20 py-5 md:py-7 z-50 relative"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.1 }}
      >
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          whileHover={{ scale: 1.02 }}
        >
          <Image src="/logo.png" alt="Franchisify Logo" width={56} height={56} className="md:w-[70px] md:h-[70px]" />
        </motion.div>

        {/* Desktop nav */}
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
                href={index === 0 ? "/" : index === 1 ? "/about" : "#"}
                className="hover:text-black transition-colors uppercase tracking-widest"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile nav links */}
        <div className="flex lg:hidden items-center gap-5 text-[11px] font-bold text-gray-400">
          <Link href="/about" className="hover:text-black transition-colors uppercase tracking-widest">About</Link>
          <Link href="#contact" className="px-4 py-2 bg-black text-white rounded-full text-[11px] font-bold">Contact</Link>
        </div>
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
          label="Brands Served"
          value="40+"
          sub="Across India"
          className="top-[6%] left-[10%] rotate-[-4deg]"
          delay={0.1}
        />
        <InfoCard
          icon={<TrendingUp className="w-4 h-4" />}
          label="Franchise Models"
          value="100+"
          sub="Successfully launched"
          dark
          className="top-[8%] right-[10%] rotate-[3deg]"
          delay={0.2}
        />
        <InfoCard
          icon={<MapPin className="w-4 h-4" />}
          label="Cities"
          value="Pan India"
          sub="Nationwide coverage"
          dark
          className="bottom-[16%] left-[8%] rotate-[2deg]"
          delay={0.3}
        />
        <InfoCard
          icon={<Users className="w-4 h-4" />}
          label="Categories"
          value="10+"
          sub="Industries covered"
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
            The Ultimate Franchise Growth Platform
          </motion.p>

          <motion.h1
            className="text-[40px] sm:text-[52px] md:text-[76px] font-bold leading-[0.88] tracking-[-0.04em] text-black mb-5 md:mb-8"
            variants={fadeUp}
            custom={1}
          >
            Transforming <br /> Franchising <br className="sm:hidden" /> into <br className="hidden sm:block" /> the Future
          </motion.h1>

          <motion.p
            className="text-gray-400 text-[13px] md:text-[17px] font-medium max-w-[420px] leading-relaxed mb-7 md:mb-10 px-2 md:px-0"
            variants={fadeUp}
            custom={2}
          >
            The ultimate franchise growth platform, empowering businesses with
            structured solutions and AI-powered insights.
          </motion.p>

          <motion.div
            className="flex flex-row gap-3 sm:gap-5"
            variants={fadeUp}
            custom={3}
          >
            <Link href="/about">
              <motion.button
                className="px-7 sm:px-10 py-3.5 sm:py-4 bg-black text-white rounded-full text-[13px] sm:text-[15px] font-bold shadow-xl hover:shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started
              </motion.button>
            </Link>
            <motion.button
              className="px-7 sm:px-10 py-3.5 sm:py-4 border-2 border-gray-100 text-gray-900 rounded-full text-[13px] sm:text-[15px] font-bold hover:bg-gray-50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Mobile-only stat pills */}
          <motion.div
            className="flex lg:hidden gap-3 mt-8 flex-wrap justify-center"
            variants={fadeUp}
            custom={4}
          >
            {[
              { icon: <Building2 className="w-3.5 h-3.5" />, label: "40+ Brands" },
              { icon: <TrendingUp className="w-3.5 h-3.5" />, label: "100+ Models" },
              { icon: <MapPin className="w-3.5 h-3.5" />, label: "Pan India" },
              { icon: <Users className="w-3.5 h-3.5" />, label: "10+ Industries" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-100 bg-white shadow-sm text-[12px] font-bold text-gray-700"
              >
                <span className="text-[#3B79BD]">{stat.icon}</span>
                {stat.label}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 md:bottom-8 flex flex-col items-center gap-3 text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Trusted by 40+ Brands Across India
          </p>
          <motion.div
            className="w-[1px] h-8 md:h-10 bg-gradient-to-b from-gray-200 to-transparent"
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

/* ═══════════════════════════════════════════════════════════════════
   SECTION 3 — Who We Are (White)
   ═══════════════════════════════════════════════════════════════════ */

const WhoWeAreSection = () => {
  const { ref, inView } = useSection();

  return (
    <section
      ref={ref}
      className="snap-section bg-white flex items-center justify-center relative overflow-hidden"
    >
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3B79BD]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7355A4]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1200px] px-5 md:px-12 lg:px-16 py-10 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Left — Headline */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            custom={0}
          >
            <motion.p
              className="text-[11px] md:text-[13px] font-black text-[#3B79BD] uppercase tracking-[0.35em] mb-5"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
            >
              Who We Are
            </motion.p>

            <h2 className="text-[32px] sm:text-[44px] md:text-[64px] font-bold text-black leading-[0.95] tracking-[-0.03em] mb-4 md:mb-6">
              Revolutionizing
              <br />
              <span className="text-[#3B79BD]">Franchising</span> in India
            </h2>

            <p className="text-gray-500 text-[13px] md:text-[17px] font-medium leading-relaxed mb-4 md:mb-6">
              Franchisify is a premier franchise consulting and development platform dedicated to revolutionizing the franchising landscape in India. We serve as the bridge between innovative business concepts and ambitious entrepreneurs.
            </p>

            <p className="hidden md:block text-gray-500 text-[15px] md:text-[17px] font-medium leading-relaxed mb-8">
              Our data-driven approach leverages market insights and industry trends to create franchise models that are profitable and sustainable.
            </p>

            <motion.button
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3B79BD] to-[#7355A4] text-white rounded-full text-[15px] font-bold shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>

          {/* Right — Visual/Stats */}
          <motion.div
            className="relative"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={scaleIn}
            custom={1}
          >
            {/* Main visual card */}
            <div className="relative bg-gradient-to-br from-[#3B79BD] to-[#7355A4] rounded-[32px] p-8 md:p-10 text-white shadow-2xl">
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-white/10 blur-[60px] rounded-full" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Globe className="w-6 h-6" />
                  </div>
                  <span className="text-[13px] font-bold uppercase tracking-wider text-white/80">
                    Our Impact
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[36px] md:text-[42px] font-black leading-[1]">40+</p>
                    <p className="text-[11px] font-medium text-white/70 mt-2 uppercase tracking-wide">
                      Brands Served
                    </p>
                  </div>
                  <div>
                    <p className="text-[36px] md:text-[42px] font-black leading-[1]">10+</p>
                    <p className="text-[11px] font-medium text-white/70 mt-2 uppercase tracking-wide">
                      Industries
                    </p>
                  </div>
                  <div>
                    <p className="text-[36px] md:text-[42px] font-black leading-[1]">100%</p>
                    <p className="text-[11px] font-medium text-white/70 mt-2 uppercase tracking-wide">
                      Compliance
                    </p>
                  </div>
                  <div>
                    <p className="text-[36px] md:text-[42px] font-black leading-[1]">Pan India</p>
                    <p className="text-[11px] font-medium text-white/70 mt-2 uppercase tracking-wide">
                      Coverage
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent card - hidden on mobile */}
            <motion.div
              className="hidden sm:block absolute -bottom-6 -left-6 bg-white border border-gray-100 rounded-[24px] p-5 shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3B79BD]/10 flex items-center justify-center text-[#3B79BD]">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Trusted By
                  </p>
                  <p className="text-[18px] font-black text-gray-900">40+ Brands</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   SECTION 4 — Dark Feature Showcase ("Think Franchisify")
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
    className={`hidden md:block absolute w-[160px] lg:w-[190px] p-4 lg:p-5 rounded-[22px] z-20 cursor-default select-none
      ${dark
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

  const mobileCards = [
    { icon: <Building2 className="w-4 h-4" />, title: "Franchise Models", value: "40+", sub: "Brands across India" },
    { icon: <BarChart3 className="w-4 h-4" />, title: "Lead Generation", value: "100%", sub: "Conversion focused" },
    { icon: <Globe className="w-4 h-4" />, title: "Legal Compliance", value: "End-to-End", sub: "Docs & agreements" },
    { icon: <Users className="w-4 h-4" />, title: "Industries", value: "10+", sub: "Diverse categories" },
  ];

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] dark-section flex flex-col items-center justify-center relative"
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
        <h2 className="text-[46px] sm:text-[64px] md:text-[96px] font-bold text-white leading-[0.9] tracking-[-0.04em] px-4">
          Think
          <br />
          <span className="text-[#3B79BD]">Franchisify</span>
        </h2>
      </motion.div>

      {/* Mobile-only: 2x2 grid of feature cards */}
      <motion.div
        className="grid grid-cols-2 gap-3 px-5 mt-10 w-full max-w-sm md:hidden z-10"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {mobileCards.map((card, i) => (
          <motion.div
            key={card.title}
            className="bg-white/8 border border-white/10 rounded-[20px] p-4 backdrop-blur-sm"
            variants={fadeUp}
            custom={i * 0.12 + 0.2}
          >
            <div className="w-8 h-8 rounded-xl bg-[#3B79BD]/15 flex items-center justify-center text-[#3B79BD] mb-3">
              {card.icon}
            </div>
            <p className="text-[22px] font-black text-white leading-none mb-1">{card.value}</p>
            <p className="text-[11px] font-bold text-white/60 uppercase tracking-wide leading-tight">{card.title}</p>
            <p className="text-[10px] text-white/30 mt-1 font-medium">{card.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Desktop floating Feature Cards */}
      <FeatureFloatCard
        icon={<Building2 className="w-4 h-4" />}
        title="Franchise Models"
        value="40+"
        sub="Brands across India"
        dark
        className="top-[14%] left-[8%] md:left-[14%]"
        delay={1}
        inView={inView}
      />
      <FeatureFloatCard
        icon={<BarChart3 className="w-4 h-4" />}
        title="Lead Generation"
        value="100%"
        sub="Conversion focused"
        dark
        className="top-[12%] right-[8%] md:right-[14%]"
        delay={2}
        inView={inView}
      />
      <FeatureFloatCard
        icon={<Globe className="w-4 h-4" />}
        title="Legal Compliance"
        value="End-to-End"
        sub="Docs & agreements"
        dark={false}
        className="bottom-[14%] left-[6%] md:left-[12%]"
        delay={3}
        inView={inView}
      />
      <FeatureFloatCard
        icon={<Users className="w-4 h-4" />}
        title="Industries Covered"
        value="10+"
        sub="Diverse categories"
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
/* ═══════════════════════════════════════════════════════════════════
   SECTION 6 — Contact Us (White)
   ═══════════════════════════════════════════════════════════════════ */

const ContactUsSection = () => {
  const { ref, inView } = useSection();

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const investmentRanges = [
    "Below 5 Lakhs", "5-10 Lakhs", "10-20 Lakhs", "20-50 Lakhs", "Above 50 Lakhs"
  ];

  return (
    <section
      ref={ref}
      className="snap-section bg-white flex items-center justify-center relative overflow-hidden py-10 md:py-20"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1a1a2e]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7355A4]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1200px] px-4 sm:px-6 md:px-12 lg:px-16">

        {/* Mobile header — shown only on small screens, above the form */}
        <div className="lg:hidden mb-7">
          <motion.p
            className="text-[11px] font-black text-[#1a1a2e] uppercase tracking-[0.35em] mb-3"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease }}
          >
            Enquire Now
          </motion.p>
          <motion.h2
            className="text-[36px] font-bold text-black leading-[0.95] tracking-[-0.03em] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease, delay: 0.08 }}
          >
            Contact <span className="text-[#3B79BD]">Us</span>
          </motion.h2>
          {/* Mobile quick contact bar */}
          <motion.div
            className="flex gap-3 flex-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease, delay: 0.15 }}
          >
            <a href="tel:+919035854093" className="flex items-center gap-2 px-4 py-2.5 bg-[#1a1a2e]/5 rounded-full text-[12px] font-bold text-gray-800">
              <Zap className="w-3.5 h-3.5 text-[#3B79BD]" />
              +91 90358 54093
            </a>
            <a href="mailto:info@franchisify.in" className="flex items-center gap-2 px-4 py-2.5 bg-[#1a1a2e]/5 rounded-full text-[12px] font-bold text-gray-800">
              <Globe className="w-3.5 h-3.5 text-[#3B79BD]" />
              info@franchisify.in
            </a>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Side - Info (desktop only) */}
          <motion.div
            className="hidden lg:block"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            custom={0}
          >
            <motion.p
              className="text-[13px] font-black text-[#1a1a2e] uppercase tracking-[0.35em] mb-5"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
            >
              Enquire Now
            </motion.p>
            <h2 className="text-[64px] font-bold text-black leading-[0.95] tracking-[-0.03em] mb-10">
              Contact <span className="text-[#1a1a2e]">Us</span>
            </h2>

            <div className="flex gap-6 items-start max-w-md">
              <div className="w-12 h-12 rounded-2xl bg-[#1a1a2e]/5 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#1a1a2e]" />
              </div>
              <div>
                <p className="text-gray-900 font-bold text-lg mb-2">Our Office</p>
                <p className="text-gray-500 leading-relaxed font-medium">
                  Startup Park, Opp.Madiwala Police Station,
                  Hosur Road, Madiwala,
                  Bengaluru, Karnataka
                </p>
                <p className="text-gray-400 text-sm mt-2 font-medium">📞 +91 9035854093 &nbsp;|&nbsp; ✉ info@franchisify.in</p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-gray-50 rounded-[32px] border border-gray-100">
              <p className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-widest">Let&apos;s Start Your Franchise Journey</p>
              <h3 className="text-2xl font-bold text-black mb-2">Ready to expand?</h3>
              <p className="text-gray-500 mb-6 font-medium">Ready to transform your business? Get in touch with our experts — Mon–Fri, 9am–6pm.</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                  <Globe className="w-4 h-4 text-[#1a1a2e]" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                  <Zap className="w-4 h-4 text-[#1a1a2e]" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                  <Users className="w-4 h-4 text-[#1a1a2e]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            className="bg-white p-5 sm:p-8 md:p-10 rounded-[28px] md:rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-gray-50"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={scaleIn}
            custom={1}
          >
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]/10 focus:border-[#1a1a2e] transition-all text-gray-900 font-medium text-[14px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]/10 focus:border-[#1a1a2e] transition-all text-gray-900 font-medium text-[14px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Mobile</label>
                <input
                  type="tel"
                  placeholder="+91 00000 00000"
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]/10 focus:border-[#1a1a2e] transition-all text-gray-900 font-medium text-[14px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Select State</label>
                <select className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]/10 focus:border-[#1a1a2e] transition-all text-gray-900 font-medium text-[14px] appearance-none">
                  <option value="">Select State</option>
                  {states.map(state => <option key={state} value={state}>{state}</option>)}
                </select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Select Investment Range</label>
                <select className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]/10 focus:border-[#1a1a2e] transition-all text-gray-900 font-medium text-[14px] appearance-none">
                  <option value="">Select Range</option>
                  {investmentRanges.map(range => <option key={range} value={range}>{range}</option>)}
                </select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Query (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your requirements..."
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1a1a2e]/10 focus:border-[#1a1a2e] transition-all text-gray-900 font-medium text-[14px] resize-none"
                />
              </div>
              <div className="sm:col-span-2 mt-1">
                <motion.button
                  className="w-full py-4 bg-[#1a1a2e] text-white rounded-2xl font-bold text-[15px] shadow-[0_20px_40px_-12px_rgba(26,26,46,0.2)] hover:shadow-[0_24px_48px_-12px_rgba(26,26,46,0.3)] transition-all flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Your Slot via WhatsApp!
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE — Scroll-Snap Container
   ═══════════════════════════════════════════════════════════════════ */

import WhyChooseFranchisify from "@/components/WhyChooseFranchisify";

/* ═══════════════════════════════════════════════════════════════════
   FOOTER SECTION
   ═══════════════════════════════════════════════════════════════════ */

const FooterSection = () => {
  const { ref, inView } = useSection();

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://instagram.com/franchisify.in",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: "https://facebook.com/franchisify.in",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/company/franchisify",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@franchisify",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "https://x.com/franchisify",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.626L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      ref={ref}
      className="bg-[#0d0d1a] dark-section flex flex-col justify-between relative overflow-hidden px-5 md:px-12 lg:px-20 pt-10 md:pt-14 pb-6 md:pb-8"
      style={{ minHeight: "50vh", scrollSnapAlign: "start", scrollSnapStop: "always", flexShrink: 0, width: "100%" }}
    >
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[200px] bg-[#3B79BD]/8 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[200px] bg-[#7355A4]/8 blur-[80px] rounded-full pointer-events-none" />

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3B79BD]/40 to-transparent" />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full">
        {/* Main footer grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-14"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Image src="/logo.png" alt="Franchisify" width={56} height={56} className="mb-4 brightness-0 invert" />
            <p className="text-white/40 text-[13px] font-medium leading-relaxed max-w-[240px]">
              Transforming businesses into successful franchises with expert guidance and comprehensive solutions.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-white/30 mb-5">Quick Links</p>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/#services" },
                { label: "Contact", href: "/#contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/50 text-[14px] font-medium hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300">
                      <ArrowRight className="w-3 h-3 text-[#3B79BD]" />
                    </span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-white/30 mb-5">Legal</p>
            <ul className="space-y-3">
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/50 text-[14px] font-medium hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300">
                      <ArrowRight className="w-3 h-3 text-[#3B79BD]" />
                    </span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-white/30 mb-5">Connect With Us</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#3B79BD]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#3B79BD]" />
                </div>
                <p className="text-white/40 text-[13px] font-medium leading-relaxed">
                  Startup Park, Sidharata Colony, Koramangala 2nd Block, Bengaluru, Karnataka 560068
                </p>
              </li>
              <li>
                <a href="tel:+919035854093" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#3B79BD]/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-3.5 h-3.5 text-[#3B79BD]" />
                  </div>
                  <span className="text-white/50 text-[13px] font-medium group-hover:text-white transition-colors">+91 9035854093</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@franchisify.in" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#3B79BD]/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-3.5 h-3.5 text-[#3B79BD]" />
                  </div>
                  <span className="text-white/50 text-[13px] font-medium group-hover:text-white transition-colors">info@franchisify.in</span>
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0.4}
        >
          <p className="text-white/20 text-[12px] font-medium">
            © 2026 Ique Ventures. All Rights Reserved.
          </p>
          <p className="text-white/15 text-[11px] font-medium tracking-wide">
            Serving clients across India with franchise development and legal documentation.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default function FranchisifyHome() {
  return (
    <main className="snap-container">
      <HeroSection />
      <DarkTransitionSection />
      <WhoWeAreSection />
      <FeatureShowcaseSection />
      <FeaturesGridSection />
      <MissionSection />
      <WhyChooseFranchisify />
      <ContactUsSection />
      <FooterSection />
    </main>
  );
}
