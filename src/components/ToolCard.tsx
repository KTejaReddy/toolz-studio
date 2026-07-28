'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tool } from '@/types';
import { getCategoryColors } from '@/lib/colors';

interface ToolCardProps {
  tool: Tool;
  index?: number;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const [imgError, setImgError] = useState(false);
  const { name, slug, category, categorySlug, website, logo, badgeInitials, badgeBg, description } = tool;
  const colors = getCategoryColors(categorySlug);

  return (
    <div className="w-full aspect-[4/4.5] md:aspect-[4/5] group relative perspective-[1000px]">
      
      {/* Intense Glowing Aura - Constantly Visible */}
      <div 
        className={cn(
          "absolute -inset-2 opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none z-0 rounded-[32px]",
          "bg-gradient-to-br", colors.from, colors.to
        )}
        style={{ transform: 'scale(1.05)' }}
      />

      <div 
        className="relative flex flex-col h-full bg-zinc-950/80 overflow-hidden shadow-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:z-50 z-10 backdrop-blur-md rounded-[24px]"
      >
        {/* Faux border now mapped to rounded box */}
        <div className="absolute inset-0 pointer-events-none p-[2px] bg-gradient-to-br opacity-70 group-hover:opacity-100 transition-opacity rounded-[24px]">
          <div className={cn("absolute inset-0 bg-gradient-to-br rounded-[24px]", colors.from, colors.to)} />
          <div className="absolute inset-[2px] bg-zinc-950/95 rounded-[22px]" />
        </div>
        
        {/* Intense Internal Glow - Always On */}
        <div className={cn(
          "absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-current to-transparent mix-blend-screen rounded-[24px]",
          colors.text
        )} />

        {/* Card Header */}
        <div className="p-4 md:p-6 pb-2 md:pb-4 flex flex-row items-start gap-3 md:gap-4">
          <div className="relative shrink-0">
            <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-300 bg-gradient-to-br", colors.from, colors.to)} style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", transform: 'scale(1.1)' }} />
            
            {(!logo || imgError) ? (
              <div 
                className="relative w-14 h-14 flex items-center justify-center text-white font-black text-lg tracking-wide shadow-inner border-[1.5px] border-white/20 z-10" 
                style={{ backgroundColor: badgeBg, clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                {badgeInitials}
              </div>
            ) : (
              <div 
                className="relative w-12 h-12 md:w-14 md:h-14 bg-zinc-900 border-[1.5px] border-white/20 p-1 flex items-center justify-center z-10"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <Image
                  src={logo}
                  alt={`${name} logo`}
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 pt-0.5 md:pt-1 relative z-20">
            <h3 className="text-[clamp(18px,4vw,28px)] font-black text-white truncate group-hover:text-white transition-colors drop-shadow-md leading-tight">
              <Link href={`/tool/${slug}`} className="before:absolute before:-inset-4">
                {name}
              </Link>
            </h3>
            <span 
              className={cn(
                "inline-block mt-2 text-[10px] font-black tracking-widest uppercase px-3 py-1 border shadow-sm",
                colors.text, "bg-white/5 border-current"
              )}
              style={{ clipPath: "polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)" }}
            >
              {category}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="px-4 md:px-6 py-1 md:py-2 flex-1 relative z-20 pointer-events-none">
          <p className="text-[clamp(13px,2.8vw,16px)] font-medium text-zinc-300 group-hover:text-zinc-100 line-clamp-2 md:line-clamp-3 leading-snug md:leading-relaxed transition-colors duration-300">
            {description}
          </p>
        </div>

        {/* Card Footer */}
        <div className="p-4 md:p-6 pt-2 md:pt-4 flex gap-2 md:gap-3 relative z-20 mt-auto">
          <a 
            href={website} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full h-9 md:h-11 bg-zinc-900 hover:bg-zinc-800 border-[1.5px] border-white/10 hover:border-white/30 text-white text-[10px] md:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer transition-colors relative"
            style={{ clipPath: "polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)" }}
          >
            <span>Website</span>
            <ExternalLink className="h-3 w-3 md:h-4 md:w-4 opacity-70" />
          </a>
          <Link 
            href={`/tool/${slug}`} 
            className={cn(
              "w-full h-9 md:h-11 text-white text-[10px] md:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer shadow-lg transition-all bg-gradient-to-r hover:brightness-125 relative",
              colors.from, colors.to
            )}
            style={{ clipPath: "polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)" }}
          >
            <span>Details</span>
            <ArrowRight className="h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </div>
  );
}
