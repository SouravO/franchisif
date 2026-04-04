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

import WhyChooseFranchisify from "@/components/WhyChooseFranchisify";
import HeroSection from "./HeroSection/page";
import DarkTransitionSection from "./DarkTransitionSection/page";
import WhoWeAreSection from "./WhoWeAreSection/page";
import FeatureShowcaseSection from "./FeatureShowcaseSection/page";
import ContactUsSection from "./ContactUsSection/page";
import FooterSection from "./FooterSection/page";
import MissionSection from "./MissionSection/page";
import FeaturesGridSection from "./FeaturesGridSection/page";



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
