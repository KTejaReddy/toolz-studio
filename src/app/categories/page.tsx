import React from 'react';
import data from '@/data/tools-data.json';
import CategoryGrid from '@/components/CategoryGrid';
import { Layers } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Tool Categories - Browse by Specialized Area',
  description: 'Browse through 20 curated categories of AI tools, including developers, writers, image generation, audio & music, voice AI, and more.',
};

export default function CategoriesPage() {
  const { categories } = data;

  return (
    <div className="py-8 pb-16 space-y-12">
      
      {/* Page Header */}
      <div className="space-y-4 max-w-2xl text-center mx-auto">
        <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-semibold text-purple-400 bg-white/5 border border-white/10 rounded-full shadow-inner">
          <Layers className="h-4 w-4" />
          <span className="tracking-wide uppercase">Curated Index</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
          AI Categories
        </h1>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto">
          Discover specialized artificial intelligence platforms curated across 20 distinct industry categories.
        </p>
      </div>

      <hr className="border-white/10 max-w-4xl mx-auto" />

      {/* Grid */}
      <CategoryGrid categories={categories} />

    </div>
  );
}
