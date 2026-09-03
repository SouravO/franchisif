"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, UseInViewOptions } from "framer-motion";
import {
  MapPin,
  Zap,
  Globe,
  ArrowRight,
} from "lucide-react";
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

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.12 },
  }),
};
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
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
      <div className="absolute top-0 left-1/4 w-[400px] h-[200px] bg-[#3B79BD]/8 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[200px] bg-[#7355A4]/8 blur-[80px] rounded-full pointer-events-none" />

      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3B79BD]/40 to-transparent" />

      <div className="relative z-10 max-w-[1250px] mx-auto w-full">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-10 lg:gap-14 xl:gap-16 mb-10 md:mb-14"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
        >
          <div className="max-w-[290px]">
            <div className="mb-4 inline-flex items-center justify-center rounded-[16px] shadow-[0_12px_24px_rgba(59,121,189,0.22)] bg-transparent">
              <Image src="/logoonly.png" alt="Franchisify" width={72} height={72} className="block h-auto w-[62px] md:w-[72px]" />
            </div>

            <div className="text-[2rem] md:text-[2.5rem] leading-[0.9] font-black tracking-[-0.08em] text-white mb-5">
              Franchisify.
            </div>

            <p className="text-white/40 text-[13px] md:text-[14px] font-medium leading-relaxed max-w-[240px]">
              Transforming businesses into successful franchises with expert guidance and comprehensive solutions.
            </p>

            <div className="flex items-center gap-3 mt-7">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-white/10 flex items-center justify-center text-white/45 hover:text-white hover:border-white/30 transition-all bg-white/0"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="md:pl-4 lg:pl-6">
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-white/30 mb-6">Quick Links</p>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/55 text-[15px] md:text-[16px] font-medium hover:text-white transition-colors flex items-center gap-2 group"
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

          <div className="md:pl-2 lg:pl-4">
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-white/30 mb-6">Legal</p>
            <ul className="space-y-4">
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/55 text-[15px] md:text-[16px] font-medium hover:text-white transition-colors flex items-center gap-2 group"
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

          <div className="xl:pl-4">
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-white/30 mb-6">Connect With Us</p>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#3B79BD]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#3B79BD]" />
                </div>
                <p className="text-white/45 text-[13px] md:text-[14px] font-medium leading-relaxed max-w-[250px]">
                  Startup Park, Sidharata Colony, Koramangala 2nd Block, Bengaluru, Karnataka 560068
                </p>
              </li>
              <li>
                <a href="tel:+919035854093" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-xl bg-[#3B79BD]/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-[#3B79BD]" />
                  </div>
                  <span className="text-white/55 text-[13px] md:text-[15px] font-medium group-hover:text-white transition-colors">+91 9035854093</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@franchisify.in" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-xl bg-[#3B79BD]/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-4 h-4 text-[#3B79BD]" />
                  </div>
                  <span className="text-white/55 text-[13px] md:text-[15px] font-medium group-hover:text-white transition-colors">info@franchisify.in</span>
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-7 md:mb-8" />

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-center sm:text-left"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0.4}
        >
          <p className="text-white/20 text-[12px] md:text-[13px] font-medium">
            © 2026 Ique Ventures. All Rights Reserved.
          </p>
          <p className="text-white/15 text-[11px] md:text-[12px] font-medium tracking-wide">
            Serving clients across India with franchise development and legal documentation.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FooterSection;
