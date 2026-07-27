'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GlobalLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial delay for the premium loading sequence
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-zinc-950 to-zinc-950 opacity-50" />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* The Core / Orb */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 2, 
                ease: "easeInOut",
                repeat: Infinity
              }}
              className="w-24 h-24 rounded-full border-t-2 border-l-2 border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.5)] mb-12 flex items-center justify-center relative"
            >
              <div className="absolute inset-2 rounded-full border-b-2 border-r-2 border-purple-500 blur-[1px]" />
              <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,1)]" />
            </motion.div>

            {/* Typewriter Text Sequence */}
            <div className="h-8 flex items-center justify-center overflow-hidden">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500 tracking-[0.2em] uppercase text-sm font-bold"
              >
                Initializing AI Universe...
              </motion.div>
            </div>
            
            {/* Progress Bar Line */}
            <div className="w-64 h-[1px] bg-white/10 mt-8 relative overflow-hidden rounded-full">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 2, ease: "circOut" }}
                className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
