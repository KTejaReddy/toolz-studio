'use client';

import React from 'react';
import { Sparkles, Activity, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 flex flex-col items-center text-center">
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] -z-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-50/40 via-transparent to-transparent dark:from-blue-950/15 dark:via-transparent dark:to-transparent pointer-events-none" />

      {/* Tagline Badge */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-100/80 dark:border-blue-900/30 rounded-full mb-6"
      >
        <Sparkles className="h-3.5 w-3.5 fill-blue-600/10" />
        <span>The Definitive AI Index</span>
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 max-w-3xl leading-[1.1] sm:leading-[1.1] mb-6"
      >
        Discover{' '}
        <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-blue-500 dark:to-blue-400">
          317+ AI Tools
        </span>{' '}
        for Every Need
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-base sm:text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed mb-10"
      >
        Explore the most comprehensive curated directory of state-of-the-art artificial intelligence models, productivity helpers, and creative engines compiled to transform your workflow.
      </motion.p>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="flex flex-row items-center justify-center gap-8 sm:gap-12 p-6 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/35 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-sm"
      >
        <div className="text-left flex items-start gap-3">
          <div className="p-2 rounded-xl bg-blue-100/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 shrink-0">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">317+</div>
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">Active AI Tools</div>
          </div>
        </div>

        <div className="w-[1px] h-10 bg-zinc-200 dark:bg-zinc-800" />

        <div className="text-left flex items-start gap-3">
          <div className="p-2 rounded-xl bg-indigo-100/50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 shrink-0">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">20</div>
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">Diverse Categories</div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
