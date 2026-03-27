"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.12 },
  }),
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard = ({ icon, title, description, delay }: FeatureCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "-10%" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="flex-shrink-0 w-[300px] md:w-[340px] rounded-[28px] p-7 bg-[#1a1a2e] text-white border border-white/5 min-h-[280px]"
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={fadeUp}
      custom={delay}
      whileHover={{
        scale: 1.03,
        y: -6,
        transition: { duration: 0.4, ease },
      }}
    >
      <div className="w-11 h-11 rounded-2xl bg-[#3B79BD]/10 flex items-center justify-center text-[#3B79BD] mb-5">
        {icon}
      </div>
      <h3 className="text-[24px] md:text-[26px] font-bold leading-[1.1] tracking-[-0.02em] mb-3">
        {title}
      </h3>
      <p className="text-white/40 text-[13px] font-medium leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default function WhyChooseFranchisify() {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1, rootMargin: "-15%" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Successful Franchise Models",
      description: "Designed to maximize your brand's potential and ensure sustainable growth.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Operational Strategies",
      description: "Providing step-by-step guidance to streamline your franchise operations.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Profitability Focus",
      description: "Ensuring that expansion leads to tangible financial success.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Market Insights",
      description: "Equipping franchisees with essential tools and industry knowledge.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      ref={ref}
      className="snap-section bg-[#1a1a2e] dark-section flex items-center justify-center relative overflow-hidden"
    >
      {/* Concentric Circles Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] border border-white/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-[600px] h-[600px] md:w-[750px] md:h-[750px] border border-white/[0.03] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] border border-white/[0.02] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Subtle ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-[#3B79BD]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16">
        {/* Headline */}
        <motion.div
          className="text-center mb-8 md:mb-16"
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
            Our Promise
          </motion.p>
          <h2 className="text-[42px] sm:text-[56px] md:text-[64px] font-bold text-white leading-[0.95] tracking-[-0.03em] mb-4">
            Why Choose{" "}
            <span className="text-[#3B79BD]">Franchisify</span>
          </h2>
          <p className="text-white/40 text-[15px] md:text-[17px] font-medium max-w-[600px] mx-auto leading-relaxed">
            We focus on creating success stories rather than merely exchanging contracts.
          </p>
        </motion.div>

        {/* Horizontal scrolling cards */}
        <div className="overflow-x-auto w-full -mx-6 px-6 pb-4 scroll-smooth" style={{ scrollbarWidth: "none" }}>
          <motion.div
            className="flex gap-4 md:gap-5 w-max"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {features.map((feature, i) => (
              <FeatureCard
                key={i}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={(i + 1) * 0.15}
              />
            ))}

            {/* End spacer */}
            <div className="flex-shrink-0 w-2" />
          </motion.div>
        </div>

        {/* Mobile scroll hint */}
        <div className="flex justify-center mt-4 gap-1.5 md:hidden">
          {features.map((_, i) => (
            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-[#3B79BD]" : "bg-white/20"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
