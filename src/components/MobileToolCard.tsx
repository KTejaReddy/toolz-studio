'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Tool } from '@/types';
import { getCategoryColors } from '@/lib/colors';

interface MobileToolCardProps {
  tool: Tool;
}

export default function MobileToolCard({ tool }: MobileToolCardProps) {
  const [imgError, setImgError] = useState(false);
  const { name, slug, category, categorySlug, website, logo, badgeInitials, badgeBg, description } = tool;
  const colors = getCategoryColors(categorySlug);

  return (
    <motion.div 
      className="md:hidden w-full relative flex flex-col bg-zinc-950/80 backdrop-blur-2xl rounded-[1.5rem] overflow-hidden shadow-2xl mb-5"
      style={{
        border: `1px solid ${colors.from}44`,
        boxShadow: `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 0 20px ${colors.from}11`
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {/* Background Glow / Soft Gradient */}
      <div className={cn("absolute inset-0 opacity-20 pointer-events-none mix-blend-screen")} style={{ background: `linear-gradient(135deg, ${colors.from}44, transparent)` }} />
      <div className={cn("absolute -top-10 -right-10 w-40 h-40 blur-[80px] opacity-30 pointer-events-none", colors.from)} />
      
      {/* Cinematic Top Light */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />
      
      <div className="p-4 flex flex-col h-[220px]">
        {/* Top Section: Logo + Title */}
        <div className="flex gap-4 items-start">
          <div className="shrink-0 relative">
            <div className={cn("absolute inset-0 opacity-40 blur-md pointer-events-none rounded-2xl", colors.from)} />
            
            {(!logo || imgError) ? (
              <div 
                className="relative w-14 h-14 flex items-center justify-center text-white font-black text-xl tracking-wide rounded-2xl border border-white/20 shadow-inner z-10" 
                style={{ backgroundColor: badgeBg }}
              >
                {badgeInitials}
              </div>
            ) : (
              <div className="relative w-14 h-14 bg-zinc-900 border border-white/20 p-1 flex items-center justify-center rounded-2xl z-10 overflow-hidden">
                <Image
                  src={logo}
                  alt={`${name} logo`}
                  width={56}
                  height={56}
                  className="w-full h-full object-contain rounded-xl"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0 flex flex-col">
            <h3 className="text-[20px] font-black text-white truncate drop-shadow-md leading-tight">
              <Link href={`/tool/${slug}`} className="before:absolute before:-inset-2">
                {name}
              </Link>
            </h3>
            <span 
              className={cn(
                "inline-block mt-1.5 text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md self-start border",
                colors.text, "bg-white/5 border-current/30"
              )}
            >
              {category}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="mt-3 flex-1">
          <p className="text-[14px] font-medium text-zinc-400 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-4 flex gap-3 relative z-20">
          <a 
            href={website} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex-1 h-11 bg-white/5 hover:bg-white/10 border border-white/20 rounded-[14px] text-white text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-inner"
          >
            <span>Site</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
          <Link 
            href={`/tool/${slug}`} 
            className={cn(
              "flex-[1.5] h-11 text-white text-[14px] font-black rounded-[14px] flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_20px_rgba(0,0,0,0.4),_inset_0_1px_1px_rgba(255,255,255,0.4)] transition-transform",
              "bg-gradient-to-r"
            )}
            style={{ backgroundImage: `linear-gradient(90deg, ${colors.from}, ${colors.to})` }}
          >
            <span>Explore</span>
            <ArrowRight className="h-4 w-4 drop-shadow-md" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
