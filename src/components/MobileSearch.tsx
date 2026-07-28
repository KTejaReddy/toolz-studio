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
        className="relative flex items-center w-full h-14 bg-zinc-900/60 backdrop-blur-2xl rounded-full overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-500"
        animate={{
          boxShadow: isFocused 
            ? '0 0 0 2px rgba(168,85,247,0.5), 0 20px 40px rgba(168,85,247,0.2)' 
            : '0 0 0 1px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.5)'
        }}
      >
        {/* Animated Gradient Border (visible on focus) */}
        {isFocused && (
          <div className="absolute inset-0 z-0 opacity-50 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-[spin_4s_linear_infinite]" style={{ padding: '2px', mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
        )}

        <div className="relative z-10 pl-5 pr-2 flex items-center justify-center text-zinc-400">
          <Search className={cn("w-5 h-5 transition-colors duration-300", isFocused ? "text-purple-400" : "")} />
        </div>

        <input
          type="text"
          placeholder="Search tools, categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="relative z-10 flex-1 h-full bg-transparent border-none outline-none text-white placeholder:text-zinc-500 font-medium px-3 text-[16px]"
        />

        <div className="relative z-10 flex items-center gap-1 pr-2">
          <button type="button" className="p-2 text-zinc-400 hover:text-white transition-colors active:scale-90">
            <Mic className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button type="button" className="p-2 text-zinc-400 hover:text-white transition-colors active:scale-90">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </form>
  );
}
