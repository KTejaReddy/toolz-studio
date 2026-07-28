'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import GlobalSearch from '@/components/GlobalSearch';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-zinc-950/80 backdrop-blur-md transition-all duration-300 overflow-hidden h-[clamp(3rem,8vw,4rem)] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none"></div>
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6 relative">
        
        {/* Logo - Scaled down on mobile */}
        <Link href="/" className="flex items-center gap-2 sm:gap-4 font-black text-lg sm:text-2xl tracking-tighter group shrink-0" style={{ transform: 'scale(clamp(0.7, calc(100vw / 768), 1))', transformOrigin: 'left center' }}>
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 180 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            whileTap={{ scale: 0.95 }}
            className="relative h-8 w-8 sm:h-12 sm:w-12 flex items-center justify-center text-white shadow-[0_0_30px_rgba(168,85,247,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />
            <div className="absolute inset-[2px] bg-zinc-950" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/50 via-purple-500/50 to-blue-500/50 mix-blend-screen" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />
            <Sparkles className="h-4 w-4 sm:h-6 sm:w-6 text-white relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </motion.div>
          <span className="hidden min-[400px]:block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-fuchsia-500 to-orange-400 drop-shadow-md">
            Toolz Studio
          </span>
        </Link>

        {/* Global Search Bar - Center */}
        <div className="flex-1 max-w-xl origin-center" style={{ transform: 'scale(clamp(0.75, calc(100vw / 1024), 1))' }}>
          <GlobalSearch isMobile={false} />
        </div>

        {/* Desktop Navigation & Actions - Always visible, just scaled/shrunk on mobile */}
        <nav className="flex items-center gap-1 shrink-0 origin-right" style={{ transform: 'scale(clamp(0.65, calc(100vw / 1024), 1))' }}>
          <Link href="/" className="text-zinc-400 hover:text-white text-xs sm:text-sm font-medium px-2 sm:px-4 py-2 rounded-lg transition-colors hover:bg-white/5">
            Home
          </Link>
          <Link href="/categories" className="hidden min-[500px]:block text-zinc-400 hover:text-white text-xs sm:text-sm font-medium px-2 sm:px-4 py-2 rounded-lg transition-colors hover:bg-white/5">
            Categories
          </Link>
          <div className="w-[1px] h-4 bg-zinc-800 mx-1 sm:mx-3" />

          {/* GitHub Link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-white p-2 rounded-lg transition-colors hover:bg-white/5"
            title="GitHub Repository"
          >
            <svg className="h-4 w-4 sm:h-5 sm:w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </a>
        </nav>

      </div>
    </header>
  );
}
