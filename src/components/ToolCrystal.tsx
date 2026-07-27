'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Tool } from '@/types';
import { motion } from 'framer-motion';
import { getCategoryColors } from '@/lib/colors';
import { ExternalLink } from 'lucide-react';

interface ToolCrystalProps {
  tool: Tool;
}

export default function ToolCrystal({ tool }: ToolCrystalProps) {
  const [imgError, setImgError] = useState(false);
  const colors = getCategoryColors(tool.categorySlug);

  // Irregular polygon shapes for crystal look
  const clipPaths = [
    'polygon(5% 0, 100% 0, 95% 100%, 0 100%)',
    'polygon(0 5%, 95% 0, 100% 95%, 5% 100%)',
    'polygon(0 0, 95% 5%, 100% 100%, 5% 95%)',
    'polygon(5% 5%, 100% 0, 95% 95%, 0 100%)'
  ];
  
  // Deterministic random shape based on slug length
  const shapeIndex = tool.slug.length % clipPaths.length;
  const clipPath = clipPaths[shapeIndex];

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative group h-full"
    >
      <Link href={`/tool/${tool.slug}`} className="block h-full outline-none">
        {/* Crystal Glow Behind */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-700 z-0`} 
          style={{ clipPath }}
        />
        
        {/* Crystal Body */}
        <div 
          className="relative h-full flex flex-col p-6 bg-white/5 backdrop-blur-md border border-white/20 transition-all duration-300 group-hover:bg-white/10 z-10 overflow-hidden"
          style={{ clipPath }}
        >
          {/* Inner Light Reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="flex items-start justify-between gap-4 mb-6 z-10">
            {(!tool.logo || imgError) ? (
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-extrabold text-xl tracking-wide shrink-0 shadow-lg"
                style={{ backgroundColor: tool.badgeBg }}
              >
                {tool.badgeInitials}
              </div>
            ) : (
              <div className="w-14 h-14 shrink-0 bg-white/10 rounded-xl p-2.5 flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/10">
                <Image
                  src={tool.logo}
                  alt={`${tool.name} logo`}
                  width={40}
                  height={40}
                  className="w-full h-full object-contain drop-shadow-md"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/10 rounded-full ${colors.text}`}>
              {tool.category}
            </span>
          </div>

          <div className="z-10 flex-1">
            <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 mb-3 group-hover:from-white group-hover:to-white transition-colors">
              {tool.name}
            </h3>
            <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed group-hover:text-zinc-300 transition-colors">
              {tool.description}
            </p>
          </div>
          
          <div className="mt-6 flex items-center justify-end z-10">
             <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-gradient-to-br ${colors.from} ${colors.to} transition-colors`}>
               <ExternalLink className="w-4 h-4 text-white opacity-50 group-hover:opacity-100" />
             </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
