import React from 'react';
import ToolCard from './ToolCard';
import { Tool } from '@/types';

interface RelatedToolsProps {
  currentTool: Tool;
  allTools: Tool[];
}

export default function RelatedTools({ currentTool, allTools }: RelatedToolsProps) {
  // Let's get tools from other categories
  const related = allTools
    .filter((t) => t.categorySlug !== currentTool.categorySlug && t.slug !== currentTool.slug)
    // Simple pseudo-random selection based on character length of the tool name
    .sort((a, b) => (a.name.length * 7 % 13) - (b.name.length * 5 % 13))
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Related Tools</h2>
          <p className="text-zinc-400 mt-1">Discover other highly rated AI tools from different domains.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
