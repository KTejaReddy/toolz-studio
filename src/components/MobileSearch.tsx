'use client';

import React, { useState } from 'react';
import { Search, Mic, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function MobileSearch() {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/');
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-lg mx-auto z-50">
      <motion.div 
        className="relative flex items-center w-full h-[60px] bg-zinc-950/40 backdrop-blur-3xl rounded-full overflow-hidden transition-all duration-500"
        animate={{
          boxShadow: isFocused 
            ? '0 0 0 2px rgba(168,85,247,0.8), 0 20px 60px rgba(168,85,247,0.4), inset 0 0 20px rgba(168,85,247,0.2)' 
            : '0 0 0 1px rgba(255,255,255,0.1), 0 15px 35px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.2)'
        }}
        whileTap={!isFocused ? { scale: 0.98 } : {}}
      >
        {/* Animated Gradient Border (always there, intense on focus) */}
        <div 
          className={cn(
            "absolute inset-0 z-0 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 animate-[spin_4s_linear_infinite] transition-opacity duration-500",
            isFocused ? "opacity-100" : "opacity-30"
          )} 
          style={{ padding: '2px', mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} 
        />

        {/* Glass reflection streak */}
        <div className="absolute inset-0 z-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-1/2 pointer-events-none" />

        <div className="relative z-10 pl-5 pr-2 flex items-center justify-center text-zinc-400">
          <Search className={cn("w-[22px] h-[22px] transition-colors duration-300", isFocused ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" : "text-zinc-400")} />
        </div>

        <input
          type="text"
          placeholder="Search tools, categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="relative z-10 flex-1 h-full bg-transparent border-none outline-none text-white placeholder:text-zinc-500 font-bold px-3 text-[16px] tracking-wide"
        />

        <div className="relative z-10 flex items-center gap-1 pr-3">
          <button type="button" className="p-2 text-zinc-400 hover:text-white transition-colors active:scale-90 group relative">
            {isFocused && <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-md animate-pulse" />}
            <Mic className={cn("w-5 h-5 relative z-10 transition-colors", isFocused ? "text-purple-400" : "")} />
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button type="button" className="p-2 text-zinc-400 hover:text-white transition-colors active:scale-90 group relative">
            {isFocused && <div className="absolute inset-0 bg-pink-500/20 rounded-full blur-md animate-pulse" />}
            <SlidersHorizontal className={cn("w-5 h-5 relative z-10 transition-colors", isFocused ? "text-pink-400" : "")} />
          </button>
        </div>
      </motion.div>
    </form>
  );
}
