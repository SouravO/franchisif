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

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease, delay: i * 0.15 },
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
export default FeatureShowcaseSection;