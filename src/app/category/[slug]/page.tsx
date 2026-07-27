import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import data from '@/data/tools-data.json';
import CategoryClient from '@/components/CategoryClient';
import { ChevronRight, Layers } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes at build time
export async function generateStaticParams() {
  return data.categories.map((category) => ({
    slug: category.slug,
  }));
}

// Generate dynamic metadata
export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = data.categories.find((c) => c.slug === slug);
  if (!category) return {};

  return {
    title: `${category.name} AI Tools - Discover the Best Tools`,
    description: `Explore the top ${category.toolsCount} AI tools for ${category.name}. Compare features, visit official websites, and find similar platforms.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = data.categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  // Filter tools belonging to this category
  const categoryTools = data.tools.filter((t) => t.categorySlug === slug);

  // Generate category description
  const categoryDescription = `Explore our curated selection of ${categoryTools.length} state-of-the-art ${category.name} tools designed to automate tasks, improve speed, and enhance your creative output.`;

  return (
    <div className="py-6 pb-16 space-y-8">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href="/categories" className="hover:text-white transition-colors">
          Categories
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <span className="text-zinc-300 truncate">{category.name}</span>
      </nav>

      {/* Header Info */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-purple-400 bg-white/5 border border-white/10 rounded-full shadow-inner">
          <Layers className="h-4 w-4" />
          <span className="tracking-wide uppercase">Category Directory</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
          {category.name}
        </h1>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
          {categoryDescription}
        </p>
      </div>

      <hr className="border-white/10" />

      {/* Category Search and Grid */}
      <CategoryClient categoryName={category.name} tools={categoryTools} />

    </div>
  );
}
