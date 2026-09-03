"use client";

import React, { useRef } from "react";
import { motion, useInView, UseInViewOptions } from "framer-motion";
import {
  Building2,
  TrendingUp,
  Users,
  Shield,
  Zap,
  Globe,
} from "lucide-react";

// Standard animations for the central content
const easeCurve = [0.22, 1, 0.36, 1] as const;

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: easeCurve, delay: i * 0.15 },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeCurve, delay: i * 0.12 },
  }),
};

// Dynamic variant for spreading nodes from the center simultaneously
const spreadVariants = {
  hidden: (node: any) => {
    const state: any = { opacity: 0, scale: 0.2 };
    // Force all elements to start exactly in the center behind the ring
    if (node.top) state.top = "50%";
    if (node.bottom) state.bottom = "50%";
    if (node.left) state.left = "50%";
    if (node.right) state.right = "50%";
    return state;
  },
  visible: (node: any) => {
    const state: any = {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80,
        delay: 0.6, // All items burst out together at once
      },
    };
    // Move to their designated balanced outer positions (3 left, 3 right)
    if (node.top) state.top = node.top;
    if (node.bottom) state.bottom = node.bottom;
    if (node.left) state.left = node.left;
    if (node.right) state.right = node.right;
    return state;
  },
};

// Continuous gentle floating animation after they spread out
const floatAnimation = {
  y: [0, -15, 0],
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

function useSection(
  opts: { once?: boolean; margin?: UseInViewOptions["margin"] } = {
    once: true,
    margin: "-15%",
  }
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

  // Exactly 6 items (3 on the left, 3 on the right) perfectly balanced
  // and matching the 6 text segments for line-by-line synchronized highlighting
  const missionElements = [
    // Left Side Items (3 items)
    { text: "To democratize ", Icon: Globe, top: "20%", left: "15%", color: "text-[#3B79BD]" },
    { text: "business ownership ", Icon: Shield, top: "50%", left: "8%", color: "text-[#3B79BD]" },
    { text: "by making ", Icon: Users, bottom: "20%", left: "18%", color: "text-[#7355A4]" },
    
    // Right Side Items (3 items)
    { text: "franchising accessible, ", Icon: TrendingUp, top: "20%", right: "15%", color: "text-[#7355A4]" },
    { text: "transparent, ", Icon: Building2, top: "50%", right: "8%", color: "text-[#3B79BD]" },
    { text: "and profitable for all.", Icon: Zap, bottom: "20%", right: "18%", color: "text-[#7355A4]" },
  ];

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] dark-section min-h-[80vh] flex items-center justify-center relative overflow-hidden py-20"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#3B79BD]/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#7355A4]/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      {/* Floating Network Nodes Spreading Simultaneously from Center */}
      {missionElements.map((node, index) => (
        <motion.div
          key={`node-${index}`}
          className="absolute z-0 hidden sm:block"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={spreadVariants}
          custom={node}
          style={{ x: "-50%", y: "-50%" }}
        >
          <motion.div
            animate={floatAnimation}
            style={{ animationDelay: `${index * 0.2}s` }}
            className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg"
          >
            <node.Icon className={`w-5 h-5 md:w-6 md:h-6 ${node.color} opacity-80`} />
          </motion.div>
        </motion.div>
      ))}

      {/* Central Gradient Ring & Content */}
      <motion.div
        className="relative flex items-center justify-center z-10"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={scaleIn}
        custom={0}
      >
        {/* Outer glow tied to the central ring */}
        <div className="absolute w-[750px] h-[750px] bg-[#3B79BD]/5 blur-[80px] rounded-full pointer-events-none" />

        {/* Multi-layered SVG Rings */}
        <div className="relative w-[min(620px,85vw)] h-[min(620px,85vw)] flex items-center justify-center">
          
          {/* Layer 1: Slow rotating dashed outer ring */}
          <motion.svg
            className="absolute inset-0 w-[110%] h-[110%] -left-[5%] -top-[5%]"
            viewBox="0 0 700 700"
            fill="none"
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="350" cy="350" r="340" stroke="#7355A4" strokeWidth="2" strokeDasharray="10 20" fill="none" opacity="0.3" />
          </motion.svg>

          {/* Layer 2: Original Solid Gradient Ring */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 620 620"
            fill="none"
          >
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B79BD" />
                <stop offset="50%" stopColor="#7355A4" />
                <stop offset="100%" stopColor="#3B79BD" />
              </linearGradient>
            </defs>
            <circle cx="310" cy="310" r="280" stroke="url(#ringGradient)" strokeWidth="55" fill="none" opacity="0.9" />
          </svg>

          {/* Layer 3: Reverse rotating inner dashed ring */}
          <motion.svg
            className="absolute inset-0 w-[80%] h-[80%] left-[10%] top-[10%]"
            viewBox="0 0 500 500"
            fill="none"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="250" cy="250" r="245" stroke="#3B79BD" strokeWidth="1" strokeDasharray="5 15" fill="none" opacity="0.4" />
          </motion.svg>

          {/* Inner content with line-by-line text highlighting synchronized to items */}
          <div className="relative z-10 text-center px-8 md:px-16 max-w-[420px]">
            <motion.h3
              className="text-[22px] sm:text-[26px] md:text-[30px] font-bold leading-[1.25]"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              custom={1}
            >
              {missionElements.map((item, index) => {
                // Sync each line's bright white highlight with the items bursting out
                const textDelay = 0.6 + index * 0.25;

                return (
                  <motion.span
                    key={`text-${index}`}
                    initial={{ color: "rgba(255, 255, 255, 0.25)" }}
                    animate={inView ? { color: "rgba(255, 255, 255, 1)" } : { color: "rgba(255, 255, 255, 0.25)" }}
                    transition={{ duration: 0.5, delay: textDelay }}
                  >
                    {item.text}
                  </motion.span>
                );
              })}
            </motion.h3>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MissionSection;