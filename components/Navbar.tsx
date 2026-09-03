"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const isDarkPage = pathname === "/about";

  useEffect(() => {
    const scrollRoot = document.querySelector<HTMLElement>(".snap-container");

    const getScrollY = () => scrollRoot?.scrollTop ?? window.scrollY;

    const handleScroll = () => {
      const currentScrollY = getScrollY();
      const scrollDelta = currentScrollY - lastScrollY.current;

      if (currentScrollY < 40 || scrollDelta < -8) {
        setIsVisible(true);
      }

      if (currentScrollY > 90 && scrollDelta > 8) {
        setIsVisible(false);
        setIsOpen(false);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = getScrollY();
    window.addEventListener("scroll", handleScroll, { passive: true });
    scrollRoot?.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      scrollRoot?.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-[90] px-4 py-4 md:px-12 lg:px-20">
      <motion.nav
        className="pointer-events-auto mx-auto flex max-w-[1280px] items-center justify-between px-2 py-2 md:px-0"
        initial={{ opacity: 0, y: -16 }}
        animate={{
          opacity: isVisible || isOpen ? 1 : 0,
          y: isVisible || isOpen ? 0 : -90,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/" className="flex items-center" aria-label="Franchisify home">
          <Image
            src="/logo.png"
            alt="Franchisify Logo"
            width={58}
            height={58}
            priority
            className="h-12 w-12 md:h-[58px] md:w-[58px]"
          />
        </Link>

        <div
          className={`hidden items-center gap-12 text-[13px] font-bold lg:flex ${
            isDarkPage ? "text-white/55" : "text-gray-500"
          }`}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <motion.div
                key={item.href}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={item.href}
                  className={`uppercase tracking-widest transition-colors ${
                    isActive
                      ? isDarkPage
                        ? "text-white"
                        : "text-black"
                      : isDarkPage
                        ? "hover:text-white"
                        : "hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>
              </motion.div>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-sm lg:hidden ${
            isDarkPage
              ? "border-white/20 bg-white text-black"
              : "border-black/10 bg-black text-white"
          }`}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="pointer-events-auto mx-auto mt-3 max-w-[1280px] overflow-hidden rounded-[24px] border border-black/5 bg-white/95 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col p-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-2xl px-4 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${
                      isActive
                        ? "bg-black text-white"
                        : "text-gray-600 hover:bg-black/5 hover:text-black"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
