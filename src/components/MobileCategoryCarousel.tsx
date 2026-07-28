'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { X, ChevronRight, ArrowRight } from 'lucide-react';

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

  // Prevent background scroll when modal open
  React.useEffect(() => {
    if (selectedCategory) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedCategory]);

  return (
    <div className="md:hidden w-full py-6">
      
      {/* Horizontal Snap Scroll Container */}
      {/* padding left/right creates the "peek" effect (e.g., pr-12) */}
      <div className="w-full overflow-x-auto flex snap-x snap-mandatory hide-scrollbar gap-4 px-6 pb-8 pt-4">
        {categories.map((category) => {
          const neonColor = getCategoryColor(category.name);
          
          return (
            <motion.div
              key={category.slug}
              className="snap-center shrink-0 w-[85vw] max-w-[320px] h-[280px] relative rounded-[2rem] p-6 flex flex-col justify-between cursor-pointer border shadow-2xl"
              style={{
                backgroundColor: 'rgba(15,15,20,0.8)',
                borderColor: `${neonColor}44`,
                boxShadow: `0 20px 40px -10px rgba(0,0,0,0.8), inset 0 0 0 1px ${neonColor}22`
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
            >
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none rounded-[2rem] blur-xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${neonColor} 0%, transparent 70%)` }}
              />
              <div className="absolute inset-0 bg-white/5 mix-blend-overlay rounded-[2rem] pointer-events-none" />

              {/* Logo / Badge */}
              <div className="relative z-10 flex flex-col items-center justify-center mt-4">
                <div 
                  className="w-20 h-20 mb-6 flex items-center justify-center font-black text-2xl text-white relative shadow-lg"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    background: `linear-gradient(135deg, ${neonColor} 0%, ${neonColor}66 100%)`,
                    boxShadow: `0 0 30px ${neonColor}66`
                  }}
                >
                  <div 
                    className="absolute inset-[2px] flex items-center justify-center"
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                      background: 'linear-gradient(180deg, rgba(20,20,25,0.95) 0%, rgba(5,5,8,1) 100%)'
                    }}
                  >
                    <span>{category.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                </div>

                <h3 className="text-white font-black text-2xl text-center leading-tight drop-shadow-md">
                  {category.name}
                </h3>
              </div>

              {/* Tool Count */}
              <div className="relative z-10 w-full flex justify-center mt-auto">
                <div 
                  className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border border-white/10"
                  style={{ backgroundColor: `${neonColor}11` }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: neonColor, boxShadow: `0 0 10px ${neonColor}` }} />
                  <span className="text-white text-[11px] font-black uppercase tracking-wider">{category.toolsCount} Tools</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CSS to hide scrollbar */}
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
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
              onClick={() => setSelectedCategory(null)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%', transition: { damping: 25, stiffness: 200 } }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 h-[85vh] bg-[#0a0a0f] z-[120] rounded-t-[2.5rem] border-t border-white/10 flex flex-col overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.8)]"
            >
              {/* Drag Handle */}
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
                {/* Modal Content */}
                <div 
                  className="w-full h-48 rounded-3xl mb-8 relative flex items-center justify-center overflow-hidden border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${getCategoryColor(selectedCategory.name)}33, transparent)` }}
                >
                  <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                  <div 
                    className="w-24 h-24 flex items-center justify-center font-black text-4xl text-white relative shadow-2xl"
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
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

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-white/5 border border-white/5">
                    <span className="text-zinc-400 text-sm font-bold">Total Tools</span>
                    <span className="text-white font-black">{selectedCategory.toolsCount}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-white/5 border border-white/5">
                    <span className="text-zinc-400 text-sm font-bold">Trending Status</span>
                    <span className="text-emerald-400 font-black flex items-center gap-1">High <ArrowRight className="w-4 h-4 -rotate-45" /></span>
                  </div>
                </div>

                <button 
                  onClick={() => router.push(`/category/${selectedCategory.slug}`)}
                  className="w-full h-14 rounded-2xl text-white font-black text-[15px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-xl"
                  style={{ background: `linear-gradient(90deg, ${getCategoryColor(selectedCategory.name)}, ${getCategoryColor(selectedCategory.name)}88)` }}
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
