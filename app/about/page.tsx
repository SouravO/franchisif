"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Globe,
  Shield,
  TrendingUp,
  ArrowRight,
  Zap,
  Users,
  CreditCard,
} from "lucide-react";
import { Reveal, RevealScale } from "@/components/Reveal";

const AboutPage = () => {
  const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const textRevealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease,
      },
    },
    hover: {
      y: -12,
      scale: 1.02,
      transition: { duration: 0.5, ease },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease,
      },
    },
  };

  return (
    <section
      className="min-h-screen bg-[#0a0a0a] relative overflow-hidden"
      style={{ fontFamily: "'Acumin Variable Concept', Inter, sans-serif" }}
    >
      {/* Radial Glow Backgrounds */}
      <div className="absolute inset-0 radial-glow pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] radial-glow-purple opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] radial-glow opacity-20 pointer-events-none" />

      {/* Tech Brutalism Background Text */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 brutalitysm-bg-text text-white overflow-hidden">
        <motion.span
          initial={{ opacity: 0.01 }}
          animate={{ opacity: 0.02 }}
          transition={{ duration: 2 }}
        >
          FRANCHISIFY
        </motion.span>
      </div>
      <div className="absolute bottom-[20%] right-[-100px] brutalitysm-bg-text text-white rotate-12 overflow-hidden">
        <motion.span
          initial={{ opacity: 0.01 }}
          animate={{ opacity: 0.02 }}
          transition={{ duration: 2, delay: 0.5 }}
        >
          GLOBAL
        </motion.span>
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Navigation Bar */}
      <motion.nav
        className="w-full flex justify-between items-center px-6 md:px-20 py-8 md:py-12 z-50 relative"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <Link href="/" className="flex items-center gap-2 cursor-pointer group">
          <motion.span
            className="text-3xl font-bold tracking-tighter"
            whileHover={{ scale: 1.02 }}
          >
            <Image src="/logo.png" alt="Franchisify Logo" width={70} height={70} />
          </motion.span>
        </Link>

        <motion.div
          className="hidden lg:flex items-center gap-14 text-[14px] font-bold text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {["Home", "About", "ContactUs"].map((item, index) => (
            <motion.div
              key={item}
              whileHover={{ y: -2, color: "#fff" }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={index === 0 ? "/" : index === 1 ? "/about" : "#"}
                className={`uppercase tracking-widest transition-colors ${
                  index === 1 ? "text-white" : "hover:text-white"
                }`}
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile nav links */}
        <div className="flex lg:hidden items-center gap-4 text-[11px] font-bold text-gray-400">
          <Link href="/" className="hover:text-white transition-colors uppercase tracking-widest">Home</Link>
          <Link href="/#contact" className="px-4 py-2 bg-white/10 text-white rounded-full text-[11px] font-bold border border-white/20">Contact</Link>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-20 flex flex-col items-center z-10">
        <motion.div
          className="text-center mb-8 md:mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="text-[12px] md:text-[14px] font-black text-[#3B79BD] uppercase tracking-[0.4em] mb-6"
            variants={textRevealVariants}
          >
            About Us
          </motion.p>
          <motion.h1
            className="text-[36px] sm:text-[52px] md:text-[80px] font-bold leading-[0.9] tracking-[-0.03em] text-white mb-5 md:mb-8"
            variants={textRevealVariants}
          >
            About <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B79BD] to-[#7355A4]">
              Franchisify
            </span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-[14px] sm:text-[16px] md:text-[20px] font-medium max-w-[700px] leading-relaxed mx-auto"
            variants={textRevealVariants}
          >
            Your trusted partner in franchise development and business growth.
            We serve as the bridge between innovative business concepts and
            ambitious entrepreneurs seeking proven business models.
          </motion.p>
        </motion.div>

        {/* Feature Cards */}
        <Reveal width="100%" y={60}>
          <motion.div
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full mb-12 md:mb-20"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Globe,
                title: "Premier Consulting Platform",
                description:
                  "Franchisify is a premier franchise consulting and development platform dedicated to revolutionizing the franchising landscape in India.",
                color: "#3B79BD",
                bgColor: "rgba(59, 121, 189, 0.1)",
                delay: 0,
              },
              {
                icon: Shield,
                title: "Legal & Compliance",
                description:
                  "Our team ensures full legal compliance with end-to-end documentation and agreements, making franchising safe and smooth for all parties.",
                color: "#7355A4",
                bgColor: "rgba(115, 85, 164, 0.1)",
                delay: 0.1,
              },
              {
                icon: TrendingUp,
                title: "Data-Driven Strategy",
                description:
                  "We leverage market insights and industry trends to create franchise models that are not only profitable but also sustainable in the long run.",
                color: "#2D9B7A",
                bgColor: "rgba(45, 155, 122, 0.1)",
                delay: 0.2,
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                className="bg-[#111] border border-white/5 p-10 rounded-[32px] hover:border-white/10 transition-all duration-500"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: feature.bgColor }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon
                    className="w-8 h-8"
                    style={{ color: feature.color }}
                  />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        {/* Stats Section */}
        <RevealScale width="100%">
          <motion.div
            className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 rounded-[40px] p-16 w-full mb-20 relative overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Decorative glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] radial-glow opacity-50 pointer-events-none" />

            <div className="grid md:grid-cols-4 gap-12 text-center relative z-10">
              {[
                { value: "40+", label: "Brands Served", color: "#3B79BD" },
                { value: "10+", label: "Industries", color: "#7355A4" },
                { value: "100%", label: "Compliance", color: "#2D9B7A" },
                { value: "Pan India", label: "Coverage", color: "#E8A84C" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="flex flex-col items-center"
                  variants={statVariants}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.p
                    className="text-5xl font-black mb-2"
                    style={{ color: stat.color }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </RevealScale>

        {/* Additional Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 w-full mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              icon: Zap,
              title: "Franchise Model Development",
              description:
                "We create structured financial models with high ROI-driven franchise systems, unit-level P&L structuring, and breakeven analysis.",
              color: "#F59E0B",
            },
            {
              icon: Users,
              title: "Dedicated Support Team",
              description:
                "Get personalized assistance from our team of franchise experts at every stage of your journey.",
              color: "#EF4444",
            },
            {
              icon: CreditCard,
              title: "Lead Generation & Sales",
              description:
                "Targeted marketing strategies to attract and convert potential franchisees and connect you with the right partners.",
              color: "#3B79BD",
            },
            {
              icon: ArrowRight,
              title: "Operational Strategies",
              description:
                "Step-by-step guidance to streamline your franchise operations, ensuring brand consistency and scalability.",
              color: "#7355A4",
            },
          ].map((feature) => (
            <motion.div
              key={feature.title}
              className="bg-[#111] border border-white/5 p-8 rounded-[24px] flex items-start gap-6 hover:border-white/10 transition-all"
              variants={cardVariants}
              whileHover={{ x: 8 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${feature.color}22, ${feature.color}11)`,
                }}
              >
                <feature.icon
                  className="w-7 h-7"
                  style={{ color: feature.color }}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            variants={textRevealVariants}
          >
            Ready to Transform Your Business?
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg mb-10 max-w-[600px] mx-auto"
            variants={textRevealVariants}
          >
            Join 40+ brands already using our platform to grow their franchise
            network across India.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            variants={containerVariants}
          >
            <motion.button
              className="px-12 py-5 bg-[#3B79BD] text-white rounded-full text-[16px] font-bold hover:bg-[#2d6299] transition-all shadow-[0_20px_40px_-15px_rgba(59,121,189,0.4)]"
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </motion.button>
            <motion.button
              className="px-12 py-5 border border-white/20 text-white rounded-full text-[16px] font-bold hover:bg-white/5 transition-all"
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              Talk to an Expert
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3B79BD] to-transparent opacity-50" />
    </section>
  );
};

export default AboutPage;
