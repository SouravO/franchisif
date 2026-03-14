"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface TemplateProps {
  children: React.ReactNode;
}

export default function Template({ children }: TemplateProps) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [shouldShowCurtain, setShouldShowCurtain] = useState(false);

  // Custom cubic-bezier for premium snappy feel: [0.22, 1, 0.36, 1]
  const curtainEase = [0.22, 1, 0.36, 1];

  useEffect(() => {
    // Trigger curtain animation on route change
    if (pathname) {
      setShouldShowCurtain(true);
      const timer = setTimeout(() => {
        setShouldShowCurtain(false);
        setIsTransitioning(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <>
      {/* Multi-layered Curtain Wipe Transition */}
      <AnimatePresence>
        {shouldShowCurtain && (
          <div className="fixed inset-0 z-[100] pointer-events-none">
            {/* Black Layer - First */}
            <motion.div
              className="absolute inset-0 bg-black"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{
                duration: 0.6,
                ease: curtainEase,
                delay: 0,
              }}
              style={{ transformOrigin: "top" }}
            />
            
            {/* Brand Blue Layer - Second (overlaps black) */}
            <motion.div
              className="absolute inset-0 bg-[#3B79BD]"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{
                duration: 0.6,
                ease: curtainEase,
                delay: 0.15,
              }}
              style={{ transformOrigin: "top" }}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Page Content with Reveal Animation */}
      <motion.div
        key={pathname}
        className="page-wrapper"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: curtainEase,
          delay: 0.4,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
