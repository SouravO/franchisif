"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface TemplateProps {
  children: React.ReactNode;
}

export default function Template({ children }: TemplateProps) {
  const pathname = usePathname();
  const [shouldShowCurtain, setShouldShowCurtain] = useState(false);

  // Custom cubic-bezier for premium snappy feel: [0.22, 1, 0.36, 1]
  const curtainEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  useEffect(() => {
    // Trigger curtain animation on route change
    // Using requestAnimationFrame to avoid synchronous setState warning if needed,
    // though usually useEffect is fine. Adding a small check to ensure it only runs when pathname exists.
    if (pathname) {
      const triggerTransition = () => {
        setShouldShowCurtain(true);
        const timer = setTimeout(() => {
          setShouldShowCurtain(false);
        }, 1000);
        return () => clearTimeout(timer);
      };

      return triggerTransition();
    }
  }, [pathname]);

  return (
    <>
      {/* Multi-layered Curtain Wipe Transition */}
      <AnimatePresence mode="wait">
        {shouldShowCurtain && (
          <motion.div 
            key="curtain-container"
            className="fixed inset-0 z-[100] pointer-events-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {/* Black Layer - First */}
            <motion.div
              className="absolute inset-0 bg-black"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{
                duration: 0.5,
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
                duration: 0.5,
                ease: curtainEase,
                delay: 0.1,
              }}
              style={{ transformOrigin: "top" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content with Reveal Animation */}
      <motion.div
        key={pathname}
        className="page-wrapper"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.8,
          ease: curtainEase,
          delay: 0.1, // Slight delay to wait for curtain if needed, or just smooth entry
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
