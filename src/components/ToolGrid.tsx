import React from 'react';
import ToolCard from './ToolCard';
import { Tool } from '@/types';

interface ToolGridProps {
  tools: Tool[];
}

export default function ToolGrid({ tools }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl bg-white/5 backdrop-blur-md">
        <p className="text-zinc-400 font-medium">No tools found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
      {tools.map((tool, index) => (
        <div key={tool.slug} className="break-inside-avoid">
          <ToolCard tool={tool} index={index} />
        </div>
      ))}
    </div>
  );
}
