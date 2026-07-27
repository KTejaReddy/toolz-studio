'use client';

import React, { useState, useMemo } from 'react';
import { Tool } from '@/types';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import ToolGrid from './ToolGrid';
import ToolCard from './ToolCard';

interface CategoryClientProps {
  categoryName: string;
  tools: Tool[];
}

export default function CategoryClient({ categoryName, tools }: CategoryClientProps) {
  const [searchVal, setSearchVal] = useState('');

  const filteredTools = useMemo(() => {
    if (!searchVal.trim()) return tools;
    const q = searchVal.toLowerCase().trim();
    return tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q)
    );
  }, [searchVal, tools]);

  return (
    <div className="space-y-12">
      
      {/* Category Search Input */}
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400 pointer-events-none" />
        <Input
          type="text"
          placeholder={`Search tools in ${categoryName}...`}
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full pl-12 pr-6 h-14 bg-white/5 border border-white/10 focus-visible:ring-2 focus-visible:ring-blue-500/50 rounded-full text-lg shadow-inner text-white placeholder:text-zinc-500 backdrop-blur-md"
        />
      </div>

      {/* Grid of Results */}
      <div className="space-y-6 relative">
        <div className="text-sm font-bold tracking-widest uppercase text-zinc-500 text-center mb-8">
          {filteredTools.length} {filteredTools.length === 1 ? 'Entity' : 'Entities'} Discovered
        </div>
        
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
          {filteredTools.map((tool, index) => (
            <div key={tool.slug} className="break-inside-avoid">
              <ToolCard tool={tool} index={index} />
            </div>
          ))}
        </div>
        
      </div>

    </div>
  );
}
