'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { X, ChevronRight } from 'lucide-react';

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

interface MobileCategoryCarouselProps {
  categories: Category[];
}

export default function MobileCategoryCarousel({ categories }: MobileCategoryCarouselProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  React.useEffect(() => {
    if (selectedCategory) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedCategory]);

  return (
    <div className="md:hidden w-full pb-8 pt-4">
      
      <div className="flex items-center justify-between px-6 mb-4 mt-6 relative z-10">
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500 font-black text-[22px] tracking-tight drop-shadow-md">
          Explore Sectors
          <div className="h-0.5 w-1/3 bg-gradient-to-r from-purple-500 to-transparent mt-1 rounded-full" />
        </h2>
        <span className="text-purple-400 text-sm font-bold animate-pulse">Swipe &rarr;</span>
      </div>

      <div className="w-full overflow-x-auto flex snap-x snap-mandatory hide-scrollbar gap-4 px-6 pb-12 pt-4 relative z-10">
        {categories.map((category) => {
          const neonColor = getCategoryColor(category.name);
          
          return (
            <motion.div
              key={category.slug}
              className="snap-center shrink-0 w-[82vw] h-[240px] relative rounded-[2rem] p-5 flex flex-col justify-between cursor-pointer shadow-2xl overflow-hidden"
              style={{
                backgroundColor: 'rgba(10,10,15,0.85)',
                boxShadow: `0 20px 40px -10px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.3), inset 0 0 20px ${neonColor}33`,
                border: `1px solid ${neonColor}66`
              }}
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
            >
              <div className="absolute inset-0 backdrop-blur-3xl z-0" />
              
              {/* Inner animated gradient pulse */}
              <motion.div 
                className="absolute inset-[-50%] opacity-20 mix-blend-screen pointer-events-none z-0"
                style={{ background: `radial-gradient(circle at 50% 100%, ${neonColor}, transparent 60%)` }}
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay z-0 pointer-events-none" />

              {/* Layer 3: Animated Light Sweep */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none border-0">
                <div className="absolute inset-[-100%] w-[300%] h-[300%] animate-[spin_6s_linear_infinite] opacity-40 mix-blend-overlay"
                     style={{ background: `conic-gradient(from 0deg, transparent 0 340deg, ${neonColor} 360deg)` }} />
              </div>

              {/* Cinematic Top Light */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />

              {/* Top Section */}
              <div className="relative z-10 flex items-start justify-between">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl text-white relative shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${neonColor} 0%, ${neonColor}66 100%)`,
                    border: `1px solid ${neonColor}88`
                  }}
                >
                  <div className="absolute inset-[2px] rounded-[14px] bg-[#0a0a0f] flex items-center justify-center">
                    <span>{category.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                </div>

                <div 
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10"
                >
                  <span className="text-white text-[10px] font-black uppercase tracking-wider">{category.toolsCount} Tools</span>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="relative z-10">
                <h3 className="text-white font-black text-2xl leading-tight drop-shadow-md pr-4">
                  {category.name}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {/* Bottom Sheet Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[110]"
              onClick={() => setSelectedCategory(null)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%', transition: { damping: 25, stiffness: 200 } }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 h-[85vh] bg-[#050508] z-[120] rounded-t-[2.5rem] border-t border-white/10 flex flex-col overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.8)]"
            >
              <div className="w-full h-8 flex items-center justify-center shrink-0 cursor-grab active:cursor-grabbing" onClick={() => setSelectedCategory(null)}>
                <div className="w-12 h-1.5 bg-white/20 rounded-full" />
              </div>

              <button 
                onClick={() => setSelectedCategory(null)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-y-auto px-6 pb-24">
                <div 
                  className="w-full h-48 rounded-[2rem] mb-8 relative flex items-center justify-center overflow-hidden border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${getCategoryColor(selectedCategory.name)}33, transparent)` }}
                >
                  <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                  <div 
                    className="w-24 h-24 rounded-[2rem] flex items-center justify-center font-black text-4xl text-white relative shadow-2xl"
                    style={{
                      background: `linear-gradient(180deg, rgba(20,20,25,0.9) 0%, rgba(5,5,8,1) 100%)`,
                      border: `2px solid ${getCategoryColor(selectedCategory.name)}`
                    }}
                  >
                    {selectedCategory.name.substring(0,2).toUpperCase()}
                  </div>
                </div>

                <h2 className="text-3xl font-black text-white mb-2">{selectedCategory.name}</h2>
                <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                  Explore the top {selectedCategory.toolsCount} highly-rated AI tools in the {selectedCategory.name} category. 
                  Curated for premium quality and performance.
                </p>

                <button 
                  onClick={() => router.push(`/category/${selectedCategory.slug}`)}
                  className="w-full h-14 rounded-[1.5rem] text-white font-black text-[16px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                  style={{ background: `linear-gradient(90deg, ${getCategoryColor(selectedCategory.name)}, ${getCategoryColor(selectedCategory.name)}aa)` }}
                >
                  <span>Explore Category</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
