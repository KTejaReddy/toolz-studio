import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import data from '@/data/tools-data.json';
import ToolHeaderClient from '@/components/ToolHeaderClient';
import SimilarTools from '@/components/SimilarTools';
import RelatedTools from '@/components/RelatedTools';
import { ChevronRight, Check, Award, Lightbulb, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes for all 317 tools at build time
export async function generateStaticParams() {
  return data.tools.map((tool) => ({
    slug: tool.slug,
  }));
}

// Generate dynamic metadata
export async function generateMetadata({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = data.tools.find((t) => t.slug === slug);
  if (!tool) return {};

  return {
    title: `${tool.name} - Features, Use Cases, & Review | AI Tools Directory`,
    description: tool.description,
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = data.tools.find((t) => t.slug === slug);

  if (!tool) {
    notFound();
  }

  const allTools = data.tools;

  return (
    <div className="py-6 pb-20 space-y-12">
      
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
        <Link 
          href={`/category/${tool.categorySlug}`} 
          className="hover:text-white transition-colors truncate"
        >
          {tool.category}
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <span className="text-zinc-300 truncate">{tool.name}</span>
      </nav>

      {/* Main Details Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Main Info) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Header Block */}
          <ToolHeaderClient tool={tool} />

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              What is {tool.name}?
            </h2>
            <p className="text-lg text-zinc-400 leading-relaxed font-normal">
              {tool.description}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Award className="h-6 w-6 text-blue-400" />
              Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tool.features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm"
                >
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-medium text-zinc-300 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Lightbulb className="h-6 w-6 text-yellow-400" />
              Real-World Use Cases
            </h2>
            <div className="space-y-4">
              {tool.useCases.map((useCase, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start gap-5 p-5 bg-white/5 border border-white/10 rounded-2xl shadow-sm backdrop-blur-sm"
                >
                  <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 text-zinc-300 font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-base text-zinc-400 leading-relaxed font-normal pt-1">
                    {useCase}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (Sidebar) */}
        <div className="space-y-6">
          
          {/* Best For Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl shadow-xl overflow-hidden backdrop-blur-md">
            <div className="p-6 border-b border-white/10 flex flex-row items-center gap-3">
              <Users className="h-6 w-6 text-purple-400 shrink-0" />
              <h3 className="text-xl font-bold text-white m-0">
                Best For
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-zinc-400">
                Ideal target audiences who will benefit most from {tool.name}.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {tool.bestFor.map((audience, idx) => (
                  <span 
                    key={idx} 
                    className="text-sm font-semibold text-zinc-300 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full shadow-inner"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="bg-white/5 border border-white/10 rounded-3xl shadow-xl overflow-hidden backdrop-blur-md mt-6">
            <div className="p-6 pb-2">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Specifications
              </h3>
            </div>
            <div className="p-6 pt-2 space-y-4 text-sm divide-y divide-white/5">
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">Status</span>
                <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                  Verified
                </span>
              </div>
              <div className="flex justify-between pt-3 pb-2">
                <span className="text-zinc-400">Category</span>
                <Link href={`/category/${tool.categorySlug}`} className="font-semibold text-blue-400 hover:text-blue-300 hover:underline">
                  {tool.category}
                </Link>
              </div>
              <div className="flex justify-between pt-3">
                <span className="text-zinc-400">Platform</span>
                <span className="font-semibold text-zinc-200">
                  Web App
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <hr className="border-white/10 my-8" />

      {/* Similar Tools Section */}
      <SimilarTools currentTool={tool} allTools={allTools} />

      {/* Related Tools Section */}
      <RelatedTools currentTool={tool} allTools={allTools} />

    </div>
  );
}
