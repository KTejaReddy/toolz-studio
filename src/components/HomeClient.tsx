'use client';

import React, { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import data from '@/data/tools-data.json';
import CategoryGalaxy from './canvas/CategoryGalaxy';
import ToolCard from './ToolCard';
import MobileToolCard from './MobileToolCard';
import MobileCategoryCarousel from './MobileCategoryCarousel';
import MobileSearch from './MobileSearch';
import MobileFeaturedCategory from './MobileFeaturedCategory';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomeClient() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const { categories, tools } = data;

  const filteredTools = useMemo(() => {
    if (!query) return tools;
    const q = query.toLowerCase().trim();
    return tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q)
    );
  }, [query, tools]);

  const isSearching = query.trim().length > 0;

  // Find category with most tools for MobileFeaturedCategory
  const featuredCategory = useMemo(() => {
    return [...categories].sort((a, b) => b.toolsCount - a.toolsCount)[0];
  }, [categories]);

  return (
    <div className="space-y-16 md:space-y-32 pb-16 md:pb-32">
      {/* Dedicated Mobile Hero (App-Like V2) */}
      {!isSearching && (
        <div className="md:hidden relative flex flex-col pt-6 pb-2 z-20 overflow-hidden">
          {/* Ambient Mobile Background */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay" />
            <div className="absolute -top-[20%] -left-[20%] w-[140%] h-[140%] bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 blur-3xl opacity-50 pointer-events-none" />
          </div>

          <div className="px-6 relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[42px] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400 mb-2 leading-[1.05]"
            >
              The AI <br/> Universe
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-[15px] text-zinc-400 font-medium tracking-wide mb-6 leading-relaxed pr-8"
            >
              Discover {tools.length} premium AI tools.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full sticky top-20 z-50"
            >
              <MobileSearch />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full relative z-10"
          >
            {featuredCategory && (
              <MobileFeaturedCategory category={featuredCategory} />
            )}
          </motion.div>
        </div>
      )}

      {/* Mobile Category Snap Carousel */}
      {!isSearching && (
        <div className="md:hidden relative z-20">
          <MobileCategoryCarousel categories={categories.filter(c => c.slug !== featuredCategory?.slug)} />
        </div>
      )}

      {/* Massive Desktop Hero Section */}
      {!isSearching && (
        <div className="hidden md:flex relative flex-col items-center justify-center text-center mt-12 pb-20 overflow-visible z-20">

          {/* Premium Cover Flow Carousel as the Hero Centerpiece */}
          <div className="w-full relative z-30">
            <CategoryGalaxy categories={categories} />
            
            {/* Premium Floating Information Bar directly below Carousel */}
            <div className="w-full flex justify-center -mt-16 sm:-mt-12 md:-mt-12 relative z-40 pb-12 pointer-events-none overflow-visible">
              <div 
                className="flex flex-nowrap items-center justify-center gap-6 px-12 py-4 rounded-full bg-[#050508]/80 backdrop-blur-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.1)] pointer-events-auto origin-top"
                style={{ transform: 'scale(clamp(0.55, calc(100vw / 1024), 1))' }}
              >
                
                <div className="flex items-center gap-3 whitespace-nowrap">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.4)] shrink-0">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-white text-sm font-black tracking-tight leading-tight">317+ AI Tools</span>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider font-bold">Curated & Verified</span>
                  </div>
                </div>

                <div className="w-px h-10 bg-white/10 shrink-0" />

                <div className="flex items-center gap-3 whitespace-nowrap">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.4)] shrink-0">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-white text-sm font-black tracking-tight leading-tight">100% Free</span>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider font-bold">Forever & Always</span>
                  </div>
                </div>

                <div className="w-px h-10 bg-white/10 shrink-0" />

                <div className="flex items-center gap-3 whitespace-nowrap">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.4)] shrink-0">
                    <span className="text-emerald-400 font-bold text-lg">✓</span>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-white text-sm font-black tracking-tight leading-tight">Fast Search</span>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider font-bold">Blazing Performance</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10">
        {isSearching ? (
          // Search Results View
          <div className="space-y-12">
            <div className="flex items-center justify-center pb-8 border-b border-white/10">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-white flex items-center justify-center gap-3">
                  <Search className="h-8 w-8 text-blue-400" />
                  Scanning Universe
                </h2>
                <p className="text-zinc-400 mt-4 text-xl">
                  Discovered <span className="text-white font-bold">{filteredTools.length}</span> entities matching &ldquo;{query}&rdquo;
                </p>
              </div>
            </div>
            <div className="w-[92%] md:w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {filteredTools.map((tool, index) => (
                <div key={tool.slug}>
                  <div className="hidden md:block">
                    <ToolCard tool={tool} index={index} />
                  </div>
                  <div className="block md:hidden">
                    <MobileToolCard tool={tool} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Default Landing Page View
          <>

            <div className="space-y-16 relative">
              
              <div className="text-center mb-16 md:mb-24 relative px-4">
                
                <h2 className="relative text-[clamp(26px,6vw,48px)] md:text-[5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mb-4 md:mb-6 drop-shadow-[0_0_20px_rgba(236,72,153,0.5)] leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600">
                    The Full Index
                  </span>
                </h2>
                
                <p className="relative text-zinc-300 text-[clamp(15px,3vw,20px)] max-w-3xl mx-auto font-bold tracking-wide drop-shadow-md">
                  Browse the complete archive of <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 text-[clamp(20px,4vw,32px)] font-black drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">{tools.length}</span> classified tools.
                </p>
              </div>
              
              <div className="w-[92%] md:w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 pb-20 md:pb-0">
                {tools.map((tool, index) => (
                  <div key={tool.slug}>
                    <div className="hidden md:block">
                      <ToolCard tool={tool} index={index} />
                    </div>
                    <div className="block md:hidden">
                      <MobileToolCard tool={tool} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
