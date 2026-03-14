"use client";

import React from "react";
import Link from "next/link";

const AboutPage = () => {
  return (
    <section
      className="min-h-screen bg-gradient-to-br from-gray-50 to-white relative overflow-hidden page-enter"
      style={{ fontFamily: "'Acumin Variable Concept', sans-serif" }}
    >
      {/* Navigation Bar */}
      <nav className="w-full flex justify-between items-center px-6 md:px-20 py-8 md:py-12 z-50 relative">
        <Link href="/" className="flex items-center gap-2 cursor-pointer group">
          <span className="text-3xl font-bold tracking-tighter text-black">
            <img src="/logo.png" alt="Payoneer Logo" width={70} />
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-14 text-[14px] font-bold text-gray-400">
          <Link
            href="/"
            className="hover:text-black transition-colors uppercase tracking-widest"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-black hover:text-black transition-colors uppercase tracking-widest"
          >
            About
          </Link>
          <Link
            href="#"
            className="hover:text-black transition-colors uppercase tracking-widest"
          >
            ContactUs
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative w-full max-w-6xl mx-auto px-6 py-20 flex flex-col items-center">
        <div className="text-center mb-16 page-fade-in">
          <p className="text-[12px] md:text-[14px] font-black text-[#3B79BD] uppercase tracking-[0.4em] mb-6">
            About Us
          </p>
          <h1 className="text-[60px] md:text-[80px] font-bold leading-[0.9] tracking-[-0.03em] text-black mb-8">
            Building the Future of <br /> Global Franchising
          </h1>
          <p className="text-gray-500 text-[18px] md:text-[20px] font-medium max-w-[700px] leading-relaxed mx-auto">
            We empower businesses to expand globally with seamless payment
            solutions, intelligent financial tools, and unmatched support across
            borders.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 w-full mb-20">
          <div className="bg-white p-10 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2 page-slide-up">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-[#3B79BD]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">
              Global Reach
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Operate in 190+ countries with localized payment methods and
              currency support tailored to your franchise needs.
            </p>
          </div>

          <div
            className="bg-white p-10 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2 page-slide-up"
            style={{ transitionDelay: "100ms" }}
          >
            <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-[#7355A4]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">
              Secure & Compliant
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Bank-level security with PCI DSS certification and compliance with
              international financial regulations.
            </p>
          </div>

          <div
            className="bg-white p-10 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2 page-slide-up"
            style={{ transitionDelay: "200ms" }}
          >
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-[#2D9B7A]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">
              Real-Time Analytics
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Track every transaction with powerful dashboards and insights to
              optimize your franchise performance.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-black rounded-[40px] p-16 w-full text-white page-fade-in">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-5xl font-black text-[#3B79BD] mb-2">5M+</p>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                Active Users
              </p>
            </div>
            <div>
              <p className="text-5xl font-black text-[#7355A4] mb-2">190+</p>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                Countries
              </p>
            </div>
            <div>
              <p className="text-5xl font-black text-[#2D9B7A] mb-2">150+</p>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                Currencies
              </p>
            </div>
            <div>
              <p className="text-5xl font-black text-[#E8A84C] mb-2">24/7</p>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                Support
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20 page-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-gray-500 text-lg mb-10 max-w-[600px] mx-auto">
            Join thousands of franchises already using our platform to scale
            globally.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-12 py-5 bg-black text-white rounded-full text-[16px] font-bold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-xl">
              Start Free Trial
            </button>
            <button className="px-12 py-5 border-2 border-gray-200 text-gray-900 rounded-full text-[16px] font-bold hover:bg-gray-50 transition-all">
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
