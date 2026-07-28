'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tool } from '@/types';
import { motion } from 'framer-motion';
import { getCategoryColors } from '@/lib/colors';

interface ToolHeaderClientProps {
  tool: Tool;
}

export default function ToolHeaderClient({ tool }: ToolHeaderClientProps) {
  const [imgError, setImgError] = useState(false);
  const { name, logo, badgeInitials, badgeBg, website, category, categorySlug } = tool;
  const colors = getCategoryColors(categorySlug);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
    >
      {/* Dynamic Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} opacity-10`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent mix-blend-overlay" />
      <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md" />

      <div className="relative p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 z-10">
        
        <div className="flex items-center gap-6">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative group"
          >
            <div className={`absolute -inset-2 bg-gradient-to-br ${colors.from} ${colors.to} opacity-20 rounded-3xl transition-opacity duration-500 group-hover:opacity-40`} style={{ transform: 'scale(1.05)' }} />
            
            {(!logo || imgError) ? (
              <div
                className="relative w-24 h-24 rounded-3xl flex items-center justify-center text-white font-extrabold text-3xl tracking-wide shrink-0 shadow-xl border border-white/20"
                style={{ backgroundColor: badgeBg }}
              >
                {badgeInitials}
              </div>
            ) : (
              <div className="relative w-24 h-24 shrink-0 bg-zinc-900 border border-white/10 rounded-3xl p-3 flex items-center justify-center shadow-xl">
                <Image
                  src={logo}
                  alt={`${name} logo`}
                  width={96}
                  height={96}
                  className="w-full h-full object-contain rounded-2xl"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </motion.div>

          <div className="flex flex-col gap-2">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className={cn(
                "self-start text-xs font-semibold px-3 py-1 rounded-full border shadow-sm",
                colors.text, colors.bg, colors.border
              )}
            >
              {category}
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400 tracking-tight"
            >
              {name}
            </motion.h1>
          </div>
        </div>

        <motion.a 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          href={website} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={cn(
            "group relative overflow-hidden bg-gradient-to-r hover:opacity-90 text-white font-semibold rounded-2xl h-14 px-8 self-start sm:self-auto shrink-0 flex items-center justify-center gap-3 shadow-lg transition-all",
            colors.from, colors.to, colors.shadow
          )}
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 text-lg text-white">Visit Website</span>
          <ExternalLink className="relative z-10 h-5 w-5 opacity-90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.a>
      </div>
    </motion.div>
  );
}
