"use client";

import React from "react";
import Link from "next/link";

// Note: To use "Acumin Variable Concept", ensure it is loaded in your globals.css or layout.tsx
// For this component, we'll apply it via a custom class or style tag.

interface TransactionCardProps {
  type: "sent" | "paid";
  name: string;
  amount: string;
  time: string;
  theme: "light" | "dark";
  avatarSeed: string;
  avatarBg: string;
  className?: string;
}

const TransactionCard = ({
  type,
  name,
  amount,
  time,
  theme,
  avatarSeed,
  avatarBg,
  className = "",
}: TransactionCardProps) => {
  const isDark = theme === "dark";

  return (
    <div
      className={`absolute w-[210px] p-6 rounded-[32px] z-20 transition-all duration-700 hover:scale-105 hover:-translate-y-2 cursor-default ${
        isDark
          ? "bg-[#3d3330] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.25)]"
          : "bg-white border border-gray-50 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]"
      } ${className}`}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className={`w-10 h-10 rounded-full overflow-hidden relative ${
            isDark ? "" : "bg-gray-100"
          }`}
          style={{ backgroundColor: isDark ? avatarBg : undefined }}
        >
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}&backgroundColor=${avatarBg.replace(
              "#",
              "",
            )}`}
            alt={name}
            className="object-cover"
          />
        </div>
        <div>
          <p
            className={`text-[10px] uppercase font-bold leading-none mb-1 tracking-wider ${
              isDark ? "text-gray-400" : "text-gray-300"
            }`}
          >
            {type === "sent" ? "Sent to" : "Paid to"}
          </p>
          <p
            className={`text-[13px] font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            {name}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-1">
        <div
          className={`w-5 h-5 rounded-full border flex items-center justify-center text-[9px] font-bold ${
            isDark
              ? "border-gray-500 text-gray-400"
              : "border-gray-200 text-gray-400"
          }`}
        >
          <svg
            className="w-2.5 h-2.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="3"
          >
            <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </div>
        <span
          className={`text-[18px] font-black tracking-tight ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          {amount}
        </span>
      </div>
      <p
        className={`text-[10px] font-bold ml-7 ${
          isDark ? "text-gray-400" : "text-gray-300"
        }`}
      >
        {time}
      </p>
    </div>
  );
};

const PayoneerHero = () => {
  return (
    <section
      className="min-h-screen bg-white overflow-hidden relative selection:bg-blue-100 selection:text-blue-900"
      style={{ fontFamily: "'Acumin Variable Concept', sans-serif" }}
    >
      <style>{`
        @keyframes subtle-pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 0.9; }
        }
        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-subtle-pulse {
          animation: subtle-pulse 4s ease-in-out infinite;
        }
        .animate-slow-spin {
          animation: slow-spin 25s linear infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Navigation Bar */}
      <nav className="w-full flex justify-between items-center px-6 md:px-20 py-8 md:py-12 z-50 relative">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <span className="text-3xl font-bold tracking-tighter text-black">
            <img src="/logo.png" alt="Payoneer Logo" width={70} />
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-14 text-[14px] font-bold text-gray-400">
          <Link
            href="/"
            className="hover:text-black transition-colors uppercase tracking-widest"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="hover:text-black transition-colors uppercase tracking-widest"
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

      {/* Main Content Area */}
      <div className="relative w-full h-[calc(100vh-120px)] flex flex-col items-center justify-center -mt-10">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-0">
          <div
            className="w-[380px] h-[380px] md:w-[480px] md:h-[480px] border-2 border-blue-100 rounded-full absolute animate-subtle-pulse"
            style={{ animationDelay: "0s" }}
          ></div>
          <div
            className="w-[580px] h-[580px] md:w-[720px] md:h-[720px] border-2 border-purple-100 rounded-full absolute animate-subtle-pulse"
            style={{ animationDelay: "1.5s" }}
          ></div>
          <div className="w-[650px] h-[650px] md:w-[950px] md:h-[950px] border-[3px] border-dashed border-gray-200/60 rounded-full absolute animate-slow-spin"></div>

          {/* Floating Symbols */}
          <div
            className="absolute top-[-200px] left-[-300px] text-gray-100 text-[120px] font-black animate-float"
            style={{ animationDelay: "0s" }}
          >
            $
          </div>
          <div
            className="absolute bottom-[-100px] right-[-350px] text-gray-100 text-[100px] font-black animate-float"
            style={{ animationDelay: "2s" }}
          >
            €
          </div>
          <div
            className="absolute top-[100px] right-[-400px] text-gray-100 text-[80px] font-black animate-float"
            style={{ animationDelay: "4s" }}
          >
            £
          </div>
        </div>

        {/* Floating Transaction Cards */}
        <TransactionCard
          type="sent"
          name="Robert Wilson"
          amount="850.00 EUR"
          time="10:45 AM"
          theme="light"
          avatarSeed="Robert"
          avatarBg="3B79BD"
          className="top-[5%] left-[12%] rotate-[-4deg]"
        />
        <TransactionCard
          type="paid"
          name="Starbucks"
          amount="50.00 EUR"
          time="10:45 AM"
          theme="dark"
          avatarSeed="Starbucks"
          avatarBg="7355A4"
          className="top-[10%] right-[12%] rotate-[3deg]"
        />
        <TransactionCard
          type="sent"
          name="Rüdiger"
          amount="2,000.00 EUR"
          time="10:45 AM"
          theme="dark"
          avatarSeed="Rudiger"
          avatarBg="3B79BD"
          className="bottom-[15%] left-[10%] rotate-[2deg]"
        />
        <TransactionCard
          type="sent"
          name="Christopher T."
          amount="1,590.00 EUR"
          time="10:45 AM"
          theme="light"
          avatarSeed="Chris"
          avatarBg="7355A4"
          className="bottom-[12%] right-[14%] rotate-[-3deg]"
        />

        {/* Main Hero Content */}
        <div className="text-center z-10 flex flex-col items-center">
          <p className="text-[12px] md:text-[14px] font-black text-[#3B79BD] uppercase tracking-[0.4em] mb-6 animate-pulse">
            The New Standard of Franchising
          </p>
          <h1 className="text-[90px] md:text-[70px] font-bold leading-[0.82] tracking-[-0.05em] text-black mb-10">
            Transforming <br /> Franchising into the Future
          </h1>
          <p className="text-gray-400 text-[16px] md:text-[18px] font-medium max-w-[500px] leading-relaxed mb-12 px-6">
            Global payments, borderless accounts, and total control over your
            financial future. All in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link href="/about">
              <button className="px-12 py-5 bg-black text-white rounded-full text-[16px] font-bold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-xl">
                Get Started Now
              </button>
            </Link>
            <button className="px-12 py-5 border-2 border-gray-100 text-gray-900 rounded-full text-[16px] font-bold hover:bg-gray-50 transition-all">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Trust Indicator / Scroll Prompt */}
        <div className="absolute bottom-10 flex flex-col items-center gap-4 text-gray-300">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Trusted by 5M+ Global Users
          </p>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gray-200 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default PayoneerHero;
