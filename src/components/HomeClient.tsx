'use client';

import React, { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import data from '@/data/tools-data.json';
import CategoryGalaxy from './canvas/CategoryGalaxy';
import ToolCard from './ToolCard';
import HeroCanvas from './canvas/HeroCanvas';
import { Search, Sparkles } from 'lucide-react';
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

  return (
    <div className="space-y-32 pb-32">
      
      {/* Massive Hero Section - The AI Galaxy */}
      {!isSearching && (
        <div 
          className="relative min-h-[90vh] flex flex-col items-center justify-center text-center mt-4 border-b border-white/5 pb-20 overflow-visible"
        >
          {/* Real 3D WebGL Canvas */}
          <HeroCanvas />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm font-bold tracking-widest uppercase mb-12 shadow-[0_0_30px_rgba(255,255,255,0.1)] backdrop-blur-md z-10 relative pointer-events-auto"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Enter the Ecosystem</span>
          </motion.div>
          
          <div className="relative z-10 max-w-5xl mx-auto w-full pointer-events-none">
            {/* The Center Gravity Well Typography */}
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 mb-8 leading-[0.9] drop-shadow-2xl"
            >
              The AI <br/> Universe
            </motion.h1>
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
            {/* Unified Grid for Search Results */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
              {filteredTools.map((tool, index) => (
                <div key={tool.slug} className="break-inside-avoid">
                  <ToolCard tool={tool} index={index} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Default Landing Page View
          <>
            {/* Category Constellations */}
            <div className="space-y-12 relative">
              
              <div className="text-center mb-16">
                <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                  Sector Constellations
                </h2>
                <p className="text-zinc-400 mt-4 text-xl">
                  Explore specialized domains across the ecosystem.
                </p>
              </div>
              <CategoryGalaxy categories={categories} />
      
      {/* Premium Floating Information Bar */}
      <div className="w-full flex justify-center -mt-8 md:-mt-12 relative z-20 pb-12">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 px-6 md:px-12 py-4 rounded-full bg-[#050508]/80 backdrop-blur-2xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <span className="text-purple-400 font-bold text-sm">✓</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-sm font-black tracking-tight leading-tight">317+ AI Tools</span>
              <span className="text-zinc-400 text-[10px] uppercase tracking-wider font-bold">Curated & Verified</span>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <span className="text-blue-400 font-bold text-sm">✓</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-sm font-black tracking-tight leading-tight">100% Free</span>
              <span className="text-zinc-400 text-[10px] uppercase tracking-wider font-bold">Forever & Always</span>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <span className="text-emerald-400 font-bold text-sm">✓</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-sm font-black tracking-tight leading-tight">Fast Search</span>
              <span className="text-zinc-400 text-[10px] uppercase tracking-wider font-bold">Blazing Performance</span>
            </div>
          </div>

        </div>
      </div>
            </div>

            {/* Huge Wave Divider */}
            <div className="py-20 w-full overflow-hidden flex justify-center opacity-30 pointer-events-none">
              <svg width="1000" height="100" viewBox="0 0 1000 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 50 C 250 150, 750 -50, 1000 50" stroke="url(#paint0_linear)" strokeWidth="4" />
                <defs>
                  <linearGradient id="paint0_linear" x1="0" y1="50" x2="1000" y2="50" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3B82F6" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#8B5CF6" />
                    <stop offset="1" stopColor="#EC4899" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* The Crystal River (Index) */}
            <div className="space-y-16 relative">
              
              <div className="text-center mb-24 relative">
                
                <h2 className="relative text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mb-6 drop-shadow-[0_0_20px_rgba(236,72,153,0.5)] leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600">
                    The Full Index
                  </span>
                </h2>
                
                <p className="relative text-zinc-300 text-xl md:text-2xl max-w-3xl mx-auto font-bold tracking-wide drop-shadow-md">
                  Browse the complete archive of <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 text-3xl font-black drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">{tools.length}</span> classified tools.
                </p>
              </div>
              
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
                {tools.map((tool, index) => (
                  <div key={tool.slug} className="break-inside-avoid">
                    <ToolCard tool={tool} index={index} />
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
