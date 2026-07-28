'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Tool } from '@/types';
import { getCategoryColors } from '@/lib/colors';

interface ToolCardProps {
  tool: Tool;
  index?: number;
}

export default function ToolCard({ tool, index = 0 }: ToolCardProps) {
  const [imgError, setImgError] = useState(false);
  const { name, slug, category, categorySlug, website, logo, badgeInitials, badgeBg, description } = tool;
  const colors = getCategoryColors(categorySlug);
  
  // 3D Tilt Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set((clientX - left - width / 2) / (width / 2));
    mouseY.set((clientY - top - height / 2) / (height / 2));
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div 
      className="w-full aspect-[4/4.5] md:aspect-[4/5] perspective-[1200px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (index % 10) * 0.05 }}
    >
      <motion.div
        className="relative w-full h-full rounded-[24px] overflow-hidden bg-zinc-950/80 backdrop-blur-2xl cursor-pointer shadow-xl transition-all duration-300"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.98 }}
        style={{
          rotateX: useMotionTemplate`${useMotionValue(mouseY.get() * -5)}deg`,
          rotateY: useMotionTemplate`${useMotionValue(mouseX.get() * 5)}deg`,
          border: `1px solid ${colors.from}44`,
          boxShadow: isHovered 
            ? `0 20px 40px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.4), inset 0 0 30px ${colors.from}33`
            : `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 0 10px ${colors.from}11`,
          transformStyle: "preserve-3d"
        }}
      >
        {/* Background Glow / Soft Gradient */}
        <div className={cn("absolute inset-0 opacity-20 pointer-events-none mix-blend-screen transition-opacity duration-500", isHovered ? "opacity-40" : "opacity-20")} style={{ background: `linear-gradient(135deg, ${colors.from}44, transparent)` }} />
        
        {/* Cinematic Top Light */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />

        {/* Sweeping Reflection on Hover */}
        {isHovered && (
          <motion.div 
            className="absolute inset-0 z-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transform -skew-x-12 pointer-events-none mix-blend-overlay"
            initial={{ x: '-150%' }}
            animate={{ x: '150%' }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        )}
        
        <div className="p-4 md:p-6 flex flex-col h-full transform-gpu" style={{ transform: isHovered ? "translateZ(20px)" : "translateZ(0px)", transition: "transform 0.3s ease-out" }}>
          
          {/* Top Section: Logo + Title */}
          <div className="flex gap-4">
            {(!logo || imgError) ? (
              <div 
                className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl flex items-center justify-center text-white font-black text-lg tracking-wide shadow-inner border-[1.5px] border-white/20 z-10" 
                style={{ backgroundColor: badgeBg }}
              >
                {badgeInitials}
              </div>
            ) : (
              <div 
                className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl bg-zinc-900 border-[1.5px] border-white/20 p-2.5 flex items-center justify-center z-10 shadow-inner"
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

            <div className="flex-1 min-w-0 flex flex-col justify-center relative z-20">
              <h3 className="text-[clamp(18px,4vw,24px)] font-black text-white truncate drop-shadow-md leading-tight group-hover:text-white">
                <Link href={`/tool/${slug}`} className="before:absolute before:-inset-4">
                  {name}
                </Link>
              </h3>
              <div className="mt-1 flex">
                <span 
                  className={cn(
                    "inline-block text-[10px] md:text-[11px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full border shadow-sm backdrop-blur-md",
                    colors.text, "bg-white/5 border-current"
                  )}
                >
                  {category}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-4 md:mt-5 flex-1 relative z-20 pointer-events-none">
            <p className="text-[13px] md:text-[15px] font-medium text-zinc-300 line-clamp-3 md:line-clamp-4 leading-relaxed transition-colors duration-300">
              {description}
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-4 pt-2 md:pt-4 flex gap-2 md:gap-3 relative z-20">
            <a 
              href={website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-1 h-9 md:h-11 bg-white/5 hover:bg-white/10 border border-white/10 md:border-white/20 rounded-xl md:rounded-[14px] text-white text-[12px] md:text-[14px] font-bold flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer transition-colors shadow-inner relative z-30"
            >
              <span>Site</span>
              <ExternalLink className="h-3 w-3 md:h-3.5 md:w-3.5 opacity-70" />
            </a>
            <Link 
              href={`/tool/${slug}`} 
              className={cn(
                "flex-[1.5] h-9 md:h-11 text-white text-[12px] md:text-[14px] font-black rounded-xl md:rounded-[14px] flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer shadow-[0_10px_20px_rgba(0,0,0,0.4),_inset_0_1px_1px_rgba(255,255,255,0.4)] transition-transform hover:brightness-110 relative z-30"
              )}
              style={{ backgroundImage: `linear-gradient(90deg, ${colors.from}, ${colors.to})` }}
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4 drop-shadow-md" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
