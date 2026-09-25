import React from 'react';
import type { Metadata } from 'next';
import CategoryGrid from '@/components/CategoryGrid';
import { Layers } from 'lucide-react';
import { categories as derivedCategories, toolCount } from '@/lib/data';

export const metadata: Metadata = {
  title: `All Categories — ${toolCount} Free AI Tools`,
  description: `Browse ${derivedCategories.length} categories of free-access AI tools — from coding assistants to image generation — each entry verified against its official website.`,
  alternates: { canonical: '/categories' },
  openGraph: {
    title: `All Categories — ${toolCount} Free AI Tools | Toolz Studio`,
    description: `Browse ${derivedCategories.length} categories of verified free AI tools.`,
    url: '/categories',
  },
};

export default function CategoriesPage() {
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
          {toolCount} verified tools organized across {derivedCategories.length} categories — every count below is
          computed live from the dataset.
        </p>
      </div>

      <hr className="border-white/10 max-w-4xl mx-auto" />

      {/* Grid */}
      <CategoryGrid categories={derivedCategories} />
    </div>
  );
}
