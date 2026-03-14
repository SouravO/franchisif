"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function InitialLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Unlock scroll
      document.body.style.overflow = "";
    }, 2800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-white"
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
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
                className="h-16 md:h-20 w-auto"
                priority
              />
            </motion.div>

            {/* Text "franchisify" */}
            <motion.div
              className="overflow-hidden flex items-center"
              initial={{ width: 0, opacity: 0 }}
              animate={{ 
                width: "auto", 
                opacity: 1,
                transition: { 
                  delay: 1.2, 
                  duration: 0.8, 
                  ease: [0.22, 1, 0.36, 1] 
                }
              }}
            >
              <span 
                className="text-4xl md:text-5xl font-black tracking-tighter text-black ml-4 pr-2"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                franchisify
              </span>
            </motion.div>
          </div>

          {/* Background Subtle Gradient */}
          <div className="absolute inset-0 bg-gradient-to-tr from-gray-50/50 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
