import React from 'react';
import ToolCard from './ToolCard';
import { Tool } from '@/types';

interface SimilarToolsProps {
  currentTool: Tool;
  allTools: Tool[];
}

export default function SimilarTools({ currentTool, allTools }: SimilarToolsProps) {
  // Find other tools in the same category
  const similar = allTools
    .filter((t) => t.categorySlug === currentTool.categorySlug && t.slug !== currentTool.slug)
    .slice(0, 4);

  if (similar.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Similar Tools</h2>
          <p className="text-zinc-400 mt-1">Other options in the {currentTool.category} category.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {similar.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
