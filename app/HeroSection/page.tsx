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


export default HeroSection;