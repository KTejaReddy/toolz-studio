'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';

function getCategoryColor(name: string) {
  const n = name.toLowerCase();
  if (n.includes('general')) return '#00d4ff'; 
  if (n.includes('coding') || n.includes('code')) return '#b533ff'; 
  if (n.includes('study') || n.includes('learn')) return '#10b981'; 
  if (n.includes('writ')) return '#f97316'; 
  if (n.includes('image') || n.includes('art')) return '#ff33aa'; 
  if (n.includes('video')) return '#ef4444'; 
  if (n.includes('voice') || n.includes('audio')) return '#06b6d4'; 
  if (n.includes('automat')) return '#fbbf24'; 
  if (n.includes('research') || n.includes('pdf')) return '#14b8a6'; 
  if (n.includes('web') || n.includes('site')) return '#6366f1'; 
  if (n.includes('career') || n.includes('job')) return '#22c55e'; 
  
  const fallbacks = ['#00d4ff', '#b533ff', '#ff33aa', '#f97316', '#10b981'];
  return fallbacks[name.length % fallbacks.length];
}

function getShapeClasses(index: number) {
  const variants = [
    { class: 'rounded-[2rem]', clip: '' }, // Curved Glass
    { class: '', clip: 'polygon(5% 0, 95% 0, 100% 5%, 100% 95%, 95% 100%, 5% 100%, 0 95%, 0 5%)' }, // Beveled Panel
    { class: '', clip: 'polygon(15% 0, 100% 0, 100% 85%, 85% 100%, 0 100%, 0 15%)' }, // Angled Corner
    { class: '', clip: 'polygon(0 0, 85% 0, 100% 15%, 100% 100%, 0 100%)' }, // Folded Acrylic
    { class: 'rounded-[3.5rem]', clip: '' }, // Rounded Monolith
    { class: '', clip: 'polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%)' }, // Soft Hex
  ];
  return variants[index % variants.length];
}

interface CategoryGalaxyProps {
  categories: Category[];
}

export default function CategoryGalaxy({ categories }: CategoryGalaxyProps) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(1200);

  useEffect(() => {
    // Set initial width
    setWindowWidth(window.innerWidth);
    
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const maxVisible = (isMobile || isTablet) ? 1 : 2;

  const next = () => setActiveIndex((prev) => (prev + 1) % categories.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + categories.length) % categories.length);

  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only respond when the carousel (or something inside it) has focus —
      // never hijack arrows from page scrolling or the search box.
      const active = document.activeElement;
      if (!containerRef.current || !active || !containerRef.current.contains(active)) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories.length]);

  const touchStartX = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => { touchStartX.current = e.clientX; };
  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - e.clientX;
    if (deltaX > 40) next();
    if (deltaX < -40) prev();
    touchStartX.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaX > 20 || e.deltaY > 20) next();
    else if (e.deltaX < -20 || e.deltaY < -20) prev();
  };

  return (
    <div 
      ref={containerRef}
      role="region"
      aria-label="Category showcase — use left and right arrow keys to browse"
      tabIndex={0}
      className="w-full h-[340px] sm:h-[420px] md:h-[520px] lg:h-[560px] relative overflow-hidden bg-[#030305] select-none rounded-[2rem] md:rounded-[3rem] border border-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
        handleWheel(e);
      }}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,20,40,0.4)_0%,_rgba(3,3,5,1)_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(120,120,255,0.06),transparent_60%)] opacity-40 pointer-events-none" />
      
      {/* 3D Perspective Container - Scaled proportionally per breakpoint */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none scale-[0.6] sm:scale-[0.75] md:scale-[0.85] lg:scale-100 transition-transform duration-500"
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
      >
        {/* Simulated 3D Floor Reflection / Ambient Occlusion */}
        <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-black/60 blur-[60px] rounded-full pointer-events-none transform rotate-x-[75deg]" />
        
        <AnimatePresence initial={false}>
          {categories.map((category, index) => {
            // Circular Difference Logic
            let diff = index - activeIndex;
            const half = categories.length / 2;
            if (diff > half) diff -= categories.length;
            if (diff < -half) diff += categories.length;

            const isVisible = Math.abs(diff) <= maxVisible;
            if (!isVisible) return null;

            const neonColor = getCategoryColor(category.name);
            const shape = getShapeClasses(index);

            // Cover Flow Transforms
            let transform = {
              x: 0,
              z: 0,
              rotateY: 0,
              scale: 1,
              opacity: 1
            };

            const xOffset1 = isMobile ? 240 : isTablet ? 320 : 380;
            const xOffset2 = 680; // Only visible on desktop

            if (diff === 0) {
              transform = { x: 0, z: 50, rotateY: 0, scale: 1.1, opacity: 1 };
            } else if (diff === 1) {
              transform = { x: xOffset1, z: -150, rotateY: -35, scale: 0.85, opacity: 0.85 };
            } else if (diff === -1) {
              transform = { x: -xOffset1, z: -150, rotateY: 35, scale: 0.85, opacity: 0.85 };
            } else if (diff === 2) {
              transform = { x: xOffset2, z: -400, rotateY: -45, scale: 0.7, opacity: 0.5 };
            } else if (diff === -2) {
              transform = { x: -xOffset2, z: -400, rotateY: 45, scale: 0.7, opacity: 0.5 };
            }

            // Staggered Z-Index to prevent overlapping clipping
            const zIndex = 50 - Math.abs(diff);

            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  x: transform.x,
                  z: transform.z,
                  rotateY: transform.rotateY,
                  scale: transform.scale,
                  opacity: transform.opacity,
                  zIndex: zIndex
                }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 20,
                  mass: 0.8
                }}
                className={`absolute w-[340px] h-[520px] pointer-events-auto cursor-pointer ${shape.class}`}
                style={{
                  clipPath: shape.clip || 'none',
                  backdropFilter: diff === 0 ? 'blur(30px) saturate(150%)' : 'blur(15px) saturate(120%)',
                  WebkitBackdropFilter: diff === 0 ? 'blur(30px) saturate(150%)' : 'blur(15px) saturate(120%)',
                  backgroundColor: diff === 0 ? 'rgba(10, 10, 15, 0.4)' : 'rgba(10, 10, 15, 0.6)',
                  border: shape.clip ? 'none' : `1px solid ${diff === 0 ? neonColor : 'rgba(255,255,255,0.1)'}`,
                  // Use inset shadow for inner glow and border effect on clip-path shapes
                  boxShadow: diff === 0 
                    ? `inset 0 0 0 2px ${neonColor}, inset 0 0 60px ${neonColor}44, 0 40px 80px -15px rgba(0,0,0,1)`
                    : `inset 0 0 0 1px rgba(255,255,255,0.1), inset 0 0 20px ${neonColor}11, 0 20px 40px -10px rgba(0,0,0,0.8)`,
                  filter: diff === 0 ? `drop-shadow(0 0 30px ${neonColor}88)` : `drop-shadow(0 0 10px rgba(0,0,0,0.8))`
                }}
                onClick={() => {
                  if (diff === 0) router.push(`/category/${category.slug}`);
                  else setActiveIndex(index);
                }}
                whileHover={diff === 0 ? { y: -15, scale: 1.13, filter: `drop-shadow(0 0 50px ${neonColor})`, boxShadow: `inset 0 0 0 3px ${neonColor}, inset 0 0 100px ${neonColor}66, 0 50px 100px -10px rgba(0,0,0,1)` } : {}}
              >
                {/* Premium Glass Reflection */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 100%)'
                  }}
                />
                
                {/* Intense Internal Glow Gradient */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${neonColor} 0%, transparent 60%)`
                  }}
                />

                <div className="w-full h-full flex flex-col items-center justify-between p-10 relative z-10">
                  
                  {/* Category Logo Hexagon */}
                  <div className="flex-1 flex flex-col items-center justify-center -mt-8">
                    <div 
                      className="w-28 h-28 mb-8 flex items-center justify-center font-black text-4xl text-white transition-all duration-500 relative"
                      style={{
                        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                        background: diff === 0 ? `linear-gradient(135deg, ${neonColor} 0%, ${neonColor}66 100%)` : `linear-gradient(135deg, ${neonColor}66 0%, ${neonColor}22 100%)`,
                        boxShadow: diff === 0 ? `0 0 60px ${neonColor}88` : 'none'
                      }}
                    >
                      <div 
                        className="absolute inset-[3px] flex items-center justify-center"
                        style={{
                          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                          background: 'linear-gradient(180deg, rgba(20,20,25,0.95) 0%, rgba(5,5,8,1) 100%)'
                        }}
                      >
                        <span className="text-white drop-shadow-md">
                          {category.name.substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-white font-black text-3xl text-center tracking-tight leading-tight drop-shadow-2xl">
                      {category.name}
                    </h3>
                  </div>

                  {/* Tool Count Badge */}
                  <div className="w-full flex justify-center pb-2">
                    <div 
                      className="flex items-center gap-2.5 px-6 py-3 rounded-full border backdrop-blur-2xl transition-all duration-500 shadow-xl"
                      style={{ 
                        backgroundColor: `${neonColor}22`,
                        borderColor: `${neonColor}88`,
                        boxShadow: diff === 0 ? `0 0 30px ${neonColor}44, inset 0 0 20px ${neonColor}22` : 'none'
                      }}
                    >
                      <span className="w-3 h-3 rounded-full shadow-[0_0_15px_currentColor]" style={{ backgroundColor: neonColor }} />
                      <span className="text-white text-xs font-black uppercase tracking-[0.2em]">{category.toolCount} Tools</span>
                    </div>
                  </div>
                  
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      {/* Premium Circular Glass Navigation Buttons */}
      <div className="absolute inset-y-0 left-2 sm:left-4 md:left-12 flex items-center pointer-events-none z-50">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 backdrop-blur-3xl border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:scale-110 active:scale-95 transition-all duration-300 pointer-events-auto shadow-[0_0_40px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-2 sm:right-4 md:right-12 flex items-center pointer-events-none z-50">
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 backdrop-blur-3xl border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:scale-110 active:scale-95 transition-all duration-300 pointer-events-auto shadow-[0_0_40px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </div>
    </div>
  );
}
