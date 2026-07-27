'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Tool } from '@/types';
import { motion } from 'framer-motion';
import { getCategoryColors } from '@/lib/colors';
import { ArrowRight } from 'lucide-react';

interface ToolBlobProps {
  tool: Tool;
}

export default function ToolBlob({ tool }: ToolBlobProps) {
  const [imgError, setImgError] = useState(false);
  const colors = getCategoryColors(tool.categorySlug);

  // Different organic border radius styles
  const blobShapes = [
    '60% 40% 30% 70% / 60% 30% 70% 40%',
    '30% 70% 70% 30% / 30% 30% 70% 70%',
    '50% 50% 20% 80% / 25% 80% 20% 75%',
    '40% 60% 70% 30% / 40% 50% 60% 50%',
    '70% 30% 40% 60% / 60% 40% 50% 50%'
  ];
  
  const shapeIndex = tool.name.length % blobShapes.length;
  const borderRadius = blobShapes[shapeIndex];

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="relative group h-full"
    >
      <Link href={`/tool/${tool.slug}`} className="block h-full outline-none">
        
        {/* Blob Container */}
        <div 
          className="relative h-full flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md transition-all duration-500 overflow-hidden shadow-xl"
          style={{ borderRadius }}
        >
          {/* Animated Gradient Fill on Hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
          <div className={`absolute inset-0 bg-gradient-to-t ${colors.from} to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-xl`} />

          <div className="relative z-10 mb-5">
            {(!tool.logo || imgError) ? (
              <div
                className="w-20 h-20 flex items-center justify-center text-white font-extrabold text-2xl tracking-wide shrink-0 shadow-lg"
                style={{ backgroundColor: tool.badgeBg, borderRadius: blobShapes[(shapeIndex + 1) % blobShapes.length] }}
              >
                {tool.badgeInitials}
              </div>
            ) : (
              <div 
                className="w-20 h-20 shrink-0 bg-white/10 p-4 flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/20"
                style={{ borderRadius: blobShapes[(shapeIndex + 1) % blobShapes.length] }}
              >
                <Image
                  src={tool.logo}
                  alt={`${tool.name} logo`}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain drop-shadow-md"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </div>

          <div className="z-10 flex flex-col items-center flex-1">
            <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/10 backdrop-blur-md rounded-full mb-3 ${colors.text}`}>
              {tool.category}
            </span>
            <h3 className="text-2xl font-black text-white mb-3">
              {tool.name}
            </h3>
            <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed group-hover:text-zinc-200 transition-colors">
              {tool.description}
            </p>
          </div>
          
          <div className="mt-6 z-10 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
             <div className="flex items-center gap-2 text-white font-bold text-sm bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
               <span>Explore</span>
               <ArrowRight className="w-4 h-4" />
             </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
