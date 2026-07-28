'use client';

import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { ChevronRight } from 'lucide-react';
import { getCategoryColors } from '@/lib/colors';

interface MobileFeaturedCategoryProps {
  category: Category;
}

export default function MobileFeaturedCategory({ category }: MobileFeaturedCategoryProps) {
  const router = useRouter();
  const colors = getCategoryColors(category.slug);
  
  // 3D Tilt Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left - width / 2);
    mouseY.set(clientY - top - height / 2);
  }

  return (
    <motion.div 
      className="md:hidden w-full px-6 my-6 perspective-[1200px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <motion.div
        className="relative w-full h-[360px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
        whileTap={{ scale: 0.98 }}
        style={{
          rotateX: useMotionTemplate`${mouseY}deg`,
          rotateY: useMotionTemplate`${mouseX}deg`,
          backgroundColor: 'rgba(10,10,15,0.7)',
          transformStyle: "preserve-3d"
        }}
        onClick={() => router.push(`/category/${category.slug}`)}
      >
        {/* Layer 1: Base Blur & Glow */}
        <div className="absolute inset-0 backdrop-blur-3xl" />
        <div 
          className="absolute inset-[-50%] opacity-30 mix-blend-screen blur-[80px] pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, ${colors.from}, transparent 60%)` }}
        />

        {/* Layer 2: Mesh / Noise Overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('/noise.png')] pointer-events-none" />

        {/* Layer 3: Animated Light Sweep */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem] pointer-events-none border-0">
          <div className="absolute inset-[-100%] w-[300%] h-[300%] animate-[spin_8s_linear_infinite] opacity-30 mix-blend-overlay"
               style={{ background: `conic-gradient(from 0deg, transparent 0 340deg, ${colors.to} 360deg)` }} />
        </div>

        {/* Cinematic Lighting: Top Light & Rim Light */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none z-20"
          style={{
            boxShadow: `inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -1px 1px rgba(0,0,0,0.5), inset 0 0 30px ${colors.from}44`,
            border: `1px solid ${colors.from}66`
          }}
        />

        {/* Animated Particles Inside Glass */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.4)_1px,_transparent_1px)] bg-[length:40px_40px] opacity-20 animate-[spin_60s_linear_infinite] pointer-events-none" />

        {/* Layer 5: Content */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between z-30 pointer-events-none transform-gpu" style={{ transform: "translateZ(30px)" }}>
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
              Featured Sector
            </span>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
              <span className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]" style={{ color: colors.from, backgroundColor: colors.from }} />
              <span className="text-white text-[11px] font-bold">{category.toolsCount} Tools</span>
            </div>
          </div>

          {/* Centerpiece Logo with Holographic Offset */}
          <div className="flex flex-col items-center justify-center -mt-4 relative">
            {/* Holographic glowing reflection behind the logo */}
            <motion.div 
              animate={{ y: [-5, 5, -5], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 w-24 h-24 blur-xl mix-blend-screen pointer-events-none"
              style={{
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                background: `linear-gradient(135deg, ${colors.from} 0%, ${colors.to} 100%)`
              }}
            />
            
            <div 
              className="w-24 h-24 mb-6 flex items-center justify-center font-black text-3xl text-white relative shadow-[0_30px_60px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.4)]"
              style={{
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                background: `linear-gradient(135deg, ${colors.from} 0%, ${colors.to} 100%)`
              }}
            >
              <div 
                className="absolute inset-[2px] flex items-center justify-center"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  background: 'linear-gradient(180deg, rgba(20,20,25,0.95) 0%, rgba(5,5,8,1) 100%)'
                }}
              >
                <span className="drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">{category.name.substring(0, 2).toUpperCase()}</span>
              </div>
            </div>
            
            <h2 className="text-3xl font-black text-white text-center leading-tight drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              {category.name}
            </h2>
          </div>

          {/* CTA */}
          <div className="w-full flex justify-center mt-2">
            <div className="w-full py-3 rounded-2xl flex items-center justify-center gap-2 text-white font-bold text-sm bg-white/10 border border-white/20 backdrop-blur-md shadow-lg pointer-events-auto">
              <span>Explore Collection</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}
