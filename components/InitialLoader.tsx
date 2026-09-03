"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function InitialLoader() {
  // Lazy initializer runs synchronously during render, BEFORE any
  // component's useEffect fires. This clears out any stale
  // "intro complete" flag left over from a previous page load in
  // this tab, so HeroSection can't see a false-positive "complete"
  // state before this loader has actually finished.
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("franchisify-intro-complete");
    }
    return true;
  });

  const introEventName = "franchisify-intro-complete";

  useEffect(() => {
    // Lock scroll and ensure we're at top
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;

    const timer = setTimeout(() => {
      setIsLoading(false);
      window.sessionStorage.setItem("franchisify-intro-complete", "true");
      window.dispatchEvent(new Event(introEventName));
      // Unlock scroll
      document.body.style.overflow = "";
      // Ensure hero section is at top
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    }, 2800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-white top-0 left-0"
          exit={{ 
            opacity: 0,
            pointerEvents: "none",
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }}
        >
          <div className="flex items-center justify-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                transition: { 
                  duration: 0.8, 
                  ease: [0.22, 1, 0.36, 1] 
                }
              }}
              className="flex items-center justify-center"
            >
              <Image 
                src="/logoonly.png" 
                alt="Logo" 
                width={80}
                height={80}
                className="h-16 md:h-20 w-auto aspect-auto"
                priority
              />
            </motion.div>


          </div>

          {/* Background Subtle Gradient */}
          <div className="absolute inset-0 bg-gradient-to-tr from-gray-50/50 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}