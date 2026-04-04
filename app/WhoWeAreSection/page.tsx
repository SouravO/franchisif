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
export default WhoWeAreSection;