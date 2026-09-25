import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CategoryClient from "@/components/CategoryClient";
import { categories, getCategory, toolsInCategory } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { ChevronRight, Layers } from "lucide-react";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  const actual = toolsInCategory(slug).length;
  return {
    title: `Free ${category.name} AI Tools — ${actual} Verified`,
    description: `Explore ${actual} ${category.name} AI tools with verified free access. Compare features, free-tier limits, and visit official websites.`,
    alternates: { canonical: `/category/${slug}` },
    openGraph: {
      title: `Free ${category.name} AI Tools — ${actual} Verified`,
      description: `${actual} ${category.name} tools checked for genuine free access.`,
      url: `/category/${slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const categoryTools = toolsInCategory(slug);
  const count = categoryTools.length;

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category.name} AI Tools`,
    numberOfItems: count,
    itemListElement: categoryTools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/tool/${t.slug}`,
      name: t.name,
    })),
  };

  return (
    <div className="py-6 pb-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <span className="text-zinc-300 truncate" aria-current="page">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-purple-400 bg-white/5 border border-white/10 rounded-full shadow-inner">
          <Layers className="h-4 w-4" />
          <span className="tracking-wide uppercase">Category</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
          {category.name}
        </h1>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
          {count} tool{count === 1 ? "" : "s"} with verified free access — checked against each tool&rsquo;s official
          website, with honest free-tier limits.
        </p>
      </div>

      <hr className="border-white/10" />

      <CategoryClient categoryName={category.name} tools={categoryTools} />
    </div>
  );
}
