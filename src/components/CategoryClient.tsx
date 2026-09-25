"use client";

import React, { useState, useMemo } from "react";
import type { Tool } from "@/types";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ToolCard from "./ToolCard";

interface CategoryClientProps {
  categoryName: string;
  tools: Tool[];
}

export default function CategoryClient({ categoryName, tools }: CategoryClientProps) {
  const [searchVal, setSearchVal] = useState("");

  const filteredTools = useMemo(() => {
    if (!searchVal.trim()) return tools;
    const q = searchVal.toLowerCase().trim();
    return tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.accessType.replace("_", " ").includes(q) ||
        tool.features.some((f) => f.toLowerCase().includes(q))
    );
  }, [searchVal, tools]);

  return (
    <div className="space-y-12">
      {/* Search input */}
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400 pointer-events-none" />
        <Input
          type="text"
          placeholder={`Search ${categoryName} tools...`}
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          aria-label={`Search tools in ${categoryName}`}
          className="w-full pl-12 pr-6 h-14 bg-white/5 border border-white/10 focus-visible:ring-2 focus-visible:ring-blue-500/50 rounded-full text-lg shadow-inner text-white placeholder:text-zinc-500 backdrop-blur-md"
        />
      </div>

      {/* Results */}
      <div className="space-y-6 relative">
        <div className="text-sm font-bold tracking-widest uppercase text-zinc-500 text-center mb-8" aria-live="polite">
          {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"}
        </div>

        {filteredTools.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl bg-white/[0.02]">
            <p className="text-zinc-300 font-semibold">No tools in {categoryName} match &ldquo;{searchVal}&rdquo;</p>
            <p className="text-sm text-zinc-500 mt-2">Try a shorter search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
