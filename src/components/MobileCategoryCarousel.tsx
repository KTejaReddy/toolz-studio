'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import type { Category } from '@/types';
import { X, ChevronRight } from 'lucide-react';
import MobileSearch from './MobileSearch';

function getCategoryColor(name: string) {
  const n = name.toLowerCase();
  if (n.includes('general')) return '#00d4ff';
  if (n.includes('coding') || n.includes('code')) return '#b533ff';
  if (n.includes('study') || n.includes('learn')) return '#10b981';
  if (n.includes('writ')) return '#f97316';
  if (n.includes('image') || n.includes('art')) return '#ff33aa';
  if (n.includes('video')) return '#ef4444';
  if (n.includes('voice')) return '#06b6d4';
  if (n.includes('music') || n.includes('audio')) return '#e879f9';
  if (n.includes('automat')) return '#fbbf24';
  if (n.includes('research') || n.includes('pdf')) return '#14b8a6';
  if (n.includes('web') || n.includes('site')) return '#6366f1';
  if (n.includes('career') || n.includes('job')) return '#22c55e';

  const fallbacks = ['#00d4ff', '#b533ff', '#ff33aa', '#f97316', '#10b981'];
  return fallbacks[name.length % fallbacks.length];
}

interface MobileCategoryCarouselProps {
  categories: Category[];
  /** compact mode shows the persistent search above the carousel (used on homepage) */
  compact?: boolean;
}

export default function MobileCategoryCarousel({ categories, compact = false }: MobileCategoryCarouselProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Scroll-lock + focus management for the bottom sheet
  useEffect(() => {
    if (selectedCategory) {
      document.body.style.overflow = 'hidden';
      const t = setTimeout(() => closeButtonRef.current?.focus(), 350);
      return () => { clearTimeout(t); document.body.style.overflow = ''; };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [selectedCategory]);

  // Escape to close
  useEffect(() => {
    if (!selectedCategory) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedCategory(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCategory]);

  return (
    <div className="md:hidden w-full pb-8 pt-2">
      {compact && (
        <div id="search" className="mb-2 scroll-mt-20">
          <MobileSearch />
        </div>
      )}

      <div className="flex items-center justify-between px-6 mb-3 mt-4 relative z-10">
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500 font-black text-[22px] tracking-tight">
          Explore Sectors
        </h2>
        <span className="text-purple-400 text-sm font-bold animate-pulse" aria-hidden="true">Swipe →</span>
      </div>

      <div
        className="w-full overflow-x-auto flex snap-x snap-mandatory hide-scrollbar gap-4 px-6 pb-10 pt-2 relative z-10"
        role="region"
        aria-label="Categories carousel — swipe horizontally"
      >
        {categories.map((category) => {
          const neonColor = getCategoryColor(category.name);
          return (
            <motion.button
              key={category.slug}
              className="snap-center shrink-0 w-[80vw] max-w-[320px] h-[200px] relative rounded-[2rem] p-5 flex flex-col justify-between cursor-pointer shadow-2xl overflow-hidden text-left"
              style={{
                backgroundColor: 'rgba(10,10,15,0.85)',
                boxShadow: `0 20px 40px -10px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.3), inset 0 0 20px ${neonColor}33`,
                border: `1px solid ${neonColor}66`,
              }}
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4 + (category.slug.length % 3), repeat: Infinity, ease: "easeInOut" }}
              whileTap={{ scale: 0.96 }}
              onClick={() => router.push(`/category/${category.slug}`)}
              aria-label={`${category.name}: ${category.toolCount} tools`}
            >
              <div className="absolute inset-0 backdrop-blur-3xl z-0" />
              <div
                className="absolute inset-[-50%] opacity-20 mix-blend-screen pointer-events-none z-0"
                style={{ background: `radial-gradient(circle at 50% 100%, ${neonColor}, transparent 60%)` }}
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg text-white relative shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${neonColor} 0%, ${neonColor}66 100%)`,
                    border: `1px solid ${neonColor}88`,
                  }}
                  aria-hidden="true"
                >
                  <div className="absolute inset-[2px] rounded-[14px] bg-[#0a0a0f] flex items-center justify-center">
                    <span>{category.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-white font-black text-xl leading-tight pr-2">{category.name}</h3>
                <p className="text-zinc-400 text-xs font-bold mt-1 uppercase tracking-wider">{category.toolCount} Tools</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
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
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCategory.name}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 h-[85vh] bg-[#050508] z-[120] rounded-t-[2.5rem] border-t border-white/10 flex flex-col overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.8)]"
            >
              <div className="w-full h-8 flex items-center justify-center shrink-0">
                <div className="w-12 h-1.5 bg-white/20 rounded-full" aria-hidden="true" />
              </div>

              <button
                ref={closeButtonRef}
                onClick={() => setSelectedCategory(null)}
                aria-label="Close"
                className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-y-auto px-6 pb-24">
                <div
                  className="w-full h-40 rounded-[2rem] mb-8 relative flex items-center justify-center overflow-hidden border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${getCategoryColor(selectedCategory.name)}33, transparent)` }}
                >
                  <div
                    className="w-20 h-20 rounded-[2rem] flex items-center justify-center font-black text-3xl text-white relative shadow-2xl"
                    style={{
                      background: `linear-gradient(180deg, rgba(20,20,25,0.9) 0%, rgba(5,5,8,1) 100%)`,
                      border: `2px solid ${getCategoryColor(selectedCategory.name)}`,
                    }}
                    aria-hidden="true"
                  >
                    {selectedCategory.name.substring(0, 2).toUpperCase()}
                  </div>
                </div>

                <h2 className="text-3xl font-black text-white mb-2">{selectedCategory.name}</h2>
                <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                  {selectedCategory.toolCount} AI tools with verified free access in {selectedCategory.name}.
                </p>

                <button
                  onClick={() => router.push(`/category/${selectedCategory.slug}`)}
                  className="w-full min-h-14 rounded-[1.5rem] text-white font-black text-[16px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                  style={{ background: `linear-gradient(90deg, ${getCategoryColor(selectedCategory.name)}, ${getCategoryColor(selectedCategory.name)}aa)` }}
                >
                  <span>Explore {selectedCategory.toolCount} Tools</span>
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
