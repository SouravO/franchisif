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
export default ContactUsSection;