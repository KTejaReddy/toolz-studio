'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import toolsData from '@/data/tools-data.json';
import { cn } from '@/lib/utils';
import { Tool } from '@/types';
import Image from 'next/image';

export default function GlobalSearch({ isMobile = false }: { isMobile?: boolean }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current && 
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredTools = useMemo(() => {
    if (!isOpen) return []; // Don't compute if not open
    
    // If empty query, show all tools
    if (!searchQuery.trim()) {
      return toolsData.tools;
    }

    const query = searchQuery.toLowerCase();
    
    return toolsData.tools.filter((tool) => {
      const matchName = tool.name.toLowerCase().includes(query);
      const matchDesc = tool.description.toLowerCase().includes(query);
      const matchCategory = tool.category.toLowerCase().includes(query);
      
      return matchName || matchDesc || matchCategory;
    });
  }, [searchQuery, isOpen]);

  const handleSelectTool = (slug: string) => {
    setIsOpen(false);
    setSearchQuery('');
    router.push(`/tool/${slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className={`relative ${isMobile ? 'w-full' : 'hidden md:flex flex-1 max-w-md'}`}>
      <div className="relative w-full group">
        {/* Futuristic Glowing Faux Border for Search */}
        <div className="absolute inset-0 pointer-events-none p-[1.5px] bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 opacity-50 group-hover:opacity-100 transition-opacity duration-500" style={{ clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%)" }}>
          <div className="w-full h-full bg-zinc-950/90" style={{ clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%)" }} />
        </div>

        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none z-10 group-focus-within:text-purple-400 transition-colors" />
        
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search 317+ AI tools..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          style={{ clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%)" }}
          className={cn(
            "w-full pl-12 pr-10 bg-transparent border-none text-white placeholder:text-zinc-500 focus-visible:ring-0 transition-all z-10 relative font-medium",
            isMobile ? 'h-11' : 'h-10 text-sm'
          )}
        />
        {searchQuery && (
          <button 
            type="button"
            onClick={() => {
              setSearchQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white z-10 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && (
        <div 
          ref={dropdownRef}
          className="absolute top-full mt-3 w-full max-h-[60vh] overflow-y-auto bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/50 z-50 py-2 flex flex-col custom-scrollbar"
        >
          <div className="px-4 pb-2 pt-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider sticky top-0 bg-zinc-950/80 backdrop-blur-xl z-10 border-b border-white/5">
            {searchQuery.trim() ? 'Search Results' : 'All Tools'}
          </div>
          
          <div className="px-2 pt-2 flex flex-col gap-1">
            {filteredTools.length > 0 ? (
              filteredTools.map((tool) => (
                <SearchResultItem key={tool.slug} tool={tool} onClick={() => handleSelectTool(tool.slug)} />
              ))
            ) : (
              <div className="p-4 text-center text-sm text-zinc-500">
                No tools found for &quot;{searchQuery}&quot;
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function SearchResultItem({ tool, onClick }: { tool: Tool, onClick: () => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      onClick={onClick}
      className="w-full text-left flex items-start gap-3 p-2 hover:bg-white/5 rounded-lg transition-colors group"
    >
      <div 
        className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-white text-xs font-bold overflow-hidden border border-white/10 shadow-lg relative"
        style={{ backgroundColor: tool.badgeBg || '#3B82F6' }}
      >
        {tool.logo && !imgError ? (
          <Image 
            src={tool.logo} 
            alt={tool.name} 
            fill
            className="object-cover" 
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          tool.badgeInitials
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-medium text-zinc-200 truncate group-hover:text-white transition-colors">
            {tool.name}
          </h4>
          <span className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-zinc-400 rounded-full whitespace-nowrap">
            {tool.category}
          </span>
        </div>
        <p className="text-xs text-zinc-500 line-clamp-1 mt-0.5 group-hover:text-zinc-400 transition-colors">
          {tool.description}
        </p>
      </div>
    </button>
  );
}
