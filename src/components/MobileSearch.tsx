'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { toolCount } from '@/lib/data';

export default function MobileSearch() {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} role="search" className="relative w-full max-w-lg mx-auto z-50 px-4">
      <motion.div
        className="relative flex items-center w-full h-[56px] bg-zinc-950/40 backdrop-blur-3xl rounded-full overflow-hidden transition-all duration-500"
        animate={{
          boxShadow: isFocused
            ? '0 0 0 2px rgba(168,85,247,0.8), 0 20px 60px rgba(168,85,247,0.4), inset 0 0 20px rgba(168,85,247,0.2)'
            : '0 0 0 1px rgba(255,255,255,0.1), 0 15px 35px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.2)'
        }}
        whileTap={!isFocused ? { scale: 0.98 } : {}}
      >
        <div
          className={cn(
            "absolute inset-0 z-0 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 animate-[spin_4s_linear_infinite] transition-opacity duration-500",
            isFocused ? "opacity-100" : "opacity-30"
          )}
          style={{ padding: '2px', mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}
          aria-hidden="true"
        />

        <div className="relative z-10 pl-5 pr-2 flex items-center justify-center text-zinc-400">
          <Search className={cn("w-[22px] h-[22px] transition-colors duration-300", isFocused ? "text-cyan-400" : "text-zinc-400")} aria-hidden="true" />
        </div>

        <input
          type="search"
          aria-label={`Search ${toolCount} AI tools`}
          placeholder={`Search ${toolCount} tools...`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="relative z-10 flex-1 h-full bg-transparent border-none outline-none text-white placeholder:text-zinc-500 font-bold px-3 text-[16px] tracking-wide"
        />
      </motion.div>
    </form>
  );
}
