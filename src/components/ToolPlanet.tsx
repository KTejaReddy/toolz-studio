'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Tool } from '@/types';
import { motion } from 'framer-motion';
import { getCategoryColors } from '@/lib/colors';

interface ToolPlanetProps {
  tool: Tool;
  size?: 'sm' | 'md' | 'lg';
  orbitDelay?: number;
}

export default function ToolPlanet({ tool, size = 'md', orbitDelay = 0 }: ToolPlanetProps) {
  const [imgError, setImgError] = useState(false);
  const colors = getCategoryColors(tool.categorySlug);

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
  };
  
  const iconSize = {
    sm: 32,
    md: 48,
    lg: 72,
  };

  return (
    <Link href={`/tool/${tool.slug}`} className="block relative group z-10">
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: orbitDelay }}
        className={`relative rounded-full flex flex-col items-center justify-center p-4 transition-transform hover:scale-110 shadow-2xl ${sizeClasses[size]}`}
      >
        {/* Planet Atmosphere Glow */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${colors.from} ${colors.to} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} style={{ transform: 'scale(1.2)' }} />
        
        {/* Planet Surface */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${colors.from} to-zinc-950 opacity-90 border border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.2)] overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/30 via-transparent to-transparent mix-blend-overlay" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-2">
          {(!tool.logo || imgError) ? (
            <div
              className="rounded-full flex items-center justify-center text-white font-extrabold tracking-wide drop-shadow-md"
              style={{ backgroundColor: tool.badgeBg, width: iconSize[size], height: iconSize[size], fontSize: size === 'sm' ? '1rem' : size === 'md' ? '1.5rem' : '2.5rem' }}
            >
              {tool.badgeInitials}
            </div>
          ) : (
            <Image
              src={tool.logo}
              alt={tool.name}
              width={iconSize[size]}
              height={iconSize[size]}
              className="object-contain drop-shadow-lg"
              unoptimized
              onError={() => setImgError(true)}
            />
          )}
        </div>
      </motion.div>
      
      {/* Floating Name Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        <span className="bg-zinc-950/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 shadow-xl">
          {tool.name}
        </span>
      </div>
    </Link>
  );
}
