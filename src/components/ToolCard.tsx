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
        className="relative w-full h-full rounded-[24px] overflow-hidden bg-zinc-950/80 backdrop-blur-3xl cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-500"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.98 }}
        animate={{ y: [-2, 2, -2] }}
        transition={{ y: { duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" } }}
        style={{
          rotateX: useMotionTemplate`${useMotionValue(mouseY.get() * -8)}deg`,
          rotateY: useMotionTemplate`${useMotionValue(mouseX.get() * 8)}deg`,
          transformStyle: "preserve-3d",
          boxShadow: isHovered 
            ? `0 30px 60px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.4), inset 0 0 40px ${colors.from}44`
            : `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 0 10px ${colors.from}11`,
        }}
      >
        {/* Continuous Animated Neon Light Sweep Border */}
        <div className="absolute inset-0 z-0 p-[2px] rounded-[24px] pointer-events-none" style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}>
          <div className="absolute inset-[-100%] w-[300%] h-[300%] animate-[spin_6s_linear_infinite]" style={{ background: `conic-gradient(from 0deg, transparent 0 280deg, ${colors.from} 320deg, ${colors.to} 360deg)` }} />
        </div>
        <div className="absolute inset-0 rounded-[24px] pointer-events-none border border-white/5" />

        {/* Liquid Glass Background Layers (Mesh + Bloom + Noise) */}
        <div className={cn("absolute inset-0 opacity-20 pointer-events-none mix-blend-screen transition-opacity duration-700", isHovered ? "opacity-50" : "opacity-20")} style={{ background: `radial-gradient(circle at 50% 0%, ${colors.from}66, transparent 70%)` }} />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.15] mix-blend-overlay pointer-events-none" />
        
        {/* Animated Background Mesh Gradient */}
        <motion.div 
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-20 mix-blend-screen pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ background: `conic-gradient(from 0deg, transparent 0 200deg, ${colors.to}55 300deg, transparent 360deg)` }}
        />

        {/* Cinematic Top Light & Rim Light */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />

        {/* Glowing Corner Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none" style={{ borderTop: `2px solid ${colors.from}`, borderLeft: `2px solid ${colors.from}`, borderTopLeftRadius: '24px', opacity: isHovered ? 1 : 0.2, transition: 'opacity 0.5s' }} />
        <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none" style={{ borderBottom: `2px solid ${colors.to}`, borderRight: `2px solid ${colors.to}`, borderBottomRightRadius: '24px', opacity: isHovered ? 1 : 0.2, transition: 'opacity 0.5s' }} />

        {/* Content Wrapper pushed out in Z-space */}
        <div className="p-4 md:p-6 flex flex-col h-full transform-gpu" style={{ transform: isHovered ? "translateZ(40px)" : "translateZ(10px)", transition: "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)" }}>
          
          {/* Top Section: Logo + Title */}
          <div className="flex gap-4">
            
            {/* Floating Logo Container */}
            <div className="relative shrink-0 perspective-[500px]">
              {/* Intense backglow */}
              <div className={cn("absolute inset-0 blur-xl transition-opacity duration-500", isHovered ? "opacity-100" : "opacity-30", colors.bg)} style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }} />
              
              {(!logo || imgError) ? (
                <motion.div 
                  className="w-12 h-12 md:w-14 md:h-14 rounded-[14px] flex items-center justify-center text-white font-black text-lg tracking-wide shadow-[0_10px_20px_rgba(0,0,0,0.6),_inset_0_1px_1px_rgba(255,255,255,0.4)] border border-white/20 relative z-10" 
                  style={{ backgroundColor: badgeBg }}
                  animate={isHovered ? { rotateY: 15, rotateX: 10, z: 20 } : { rotateY: 0, rotateX: 0, z: 0 }}
                >
                  {badgeInitials}
                </motion.div>
              ) : (
                <motion.div 
                  className="w-12 h-12 md:w-14 md:h-14 rounded-[14px] bg-[#0a0a0f]/90 backdrop-blur-md border border-white/20 p-2.5 flex items-center justify-center relative z-10 shadow-[0_10px_20px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.3)]"
                  animate={isHovered ? { rotateY: -15, rotateX: 10, z: 20 } : { rotateY: 0, rotateX: 0, z: 0 }}
                >
                  <Image
                    src={logo}
                    alt={`${name} logo`}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                    unoptimized
                    onError={() => setImgError(true)}
                  />
                </motion.div>
              )}
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-center relative z-20" style={{ transform: "translateZ(30px)" }}>
              <h3 className="text-[clamp(18px,4vw,24px)] font-black text-white truncate drop-shadow-lg leading-tight group-hover:text-white transition-colors duration-300">
                <Link href={`/tool/${slug}`} className="before:absolute before:-inset-4">
                  {name}
                </Link>
              </h3>
              <div className="mt-1 flex">
                <span 
                  className={cn(
                    "inline-block text-[9px] md:text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full border shadow-[0_5px_15px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-500",
                    colors.text, isHovered ? "bg-white/10" : "bg-white/5", "border-current", "animate-pulse"
                  )}
                >
                  {category}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-4 md:mt-5 flex-1 relative z-20 pointer-events-none" style={{ transform: "translateZ(20px)" }}>
            <p className="text-[13px] md:text-[15px] font-medium text-zinc-300 line-clamp-3 md:line-clamp-4 leading-relaxed transition-colors duration-300 group-hover:text-zinc-100 drop-shadow-md">
              {description}
            </p>
          </div>

          {/* Floating Buttons Layer */}
          <div className="mt-4 pt-2 md:pt-4 flex gap-2 md:gap-3 relative z-30" style={{ transform: "translateZ(50px)" }}>
            <a 
              href={website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-1 h-10 md:h-12 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/10 hover:border-white/30 rounded-[14px] text-white text-[12px] md:text-[13px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer transition-all shadow-[0_10px_20px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.2)]"
            >
              <span>Site</span>
              <ExternalLink className="h-3 w-3 md:h-3.5 md:w-3.5 opacity-70" />
            </a>
            
            <Link 
              href={`/tool/${slug}`} 
              className={cn(
                "flex-[1.5] h-10 md:h-12 text-white text-[12px] md:text-[13px] font-black uppercase tracking-wider rounded-[14px] flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer shadow-[0_15px_30px_rgba(0,0,0,0.6),_inset_0_1px_1px_rgba(255,255,255,0.6)] transition-all overflow-hidden group/btn relative"
              )}
              style={{ backgroundImage: `linear-gradient(90deg, ${colors.from}, ${colors.to})` }}
            >
              {/* Button light sweep effect */}
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] group-hover/btn:animate-[shimmer_1.5s_infinite] skew-x-[-20deg]" />
              
              <span className="relative z-10 drop-shadow-md">Explore</span>
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4 relative z-10 drop-shadow-md group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
