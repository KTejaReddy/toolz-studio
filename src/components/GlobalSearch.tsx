'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { searchTools, toolCount } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Tool } from '@/types';

const MAX_RESULTS = 8;

export default function GlobalSearch({ isMobile = false }: { isMobile?: boolean }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [portalEl, setPortalEl] = useState<HTMLElement | null>(null);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useRef(`gs-listbox-${Math.random().toString(36).slice(2, 8)}`);

  useEffect(() => {
    setPortalEl(document.body);
  }, []);

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchTools(searchQuery).slice(0, MAX_RESULTS);
  }, [searchQuery]);

  const total = filteredTools.length;

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  const go = useCallback((slug: string) => {
    close();
    setSearchQuery('');
    router.push(`/tool/${slug}`);
  }, [router, close]);

  const submitSearch = useCallback(() => {
    if (!searchQuery.trim()) return;
    close();
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  }, [router, searchQuery, close]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') { close(); inputRef.current?.blur(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setIsOpen(true); setActiveIndex((i) => (total ? (i + 1) % total : -1)); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => (total ? (i - 1 + total) % total : -1)); return; }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && filteredTools[activeIndex]) go(filteredTools[activeIndex].slug);
      else submitSearch();
    }
  };

  // Click-outside to close (portal renders outside the header tree)
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (inputRef.current?.contains(target)) return;
      if ((event.target as HTMLElement).closest?.(`[data-search-portal]`)) return;
      close();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, close]);

  return (
    <div className={`relative ${isMobile ? 'w-full' : 'hidden md:flex flex-1 max-w-md'}`}>
      <div className="relative w-full group" role="combobox" aria-expanded={isOpen} aria-controls={listboxId.current} aria-haspopup="listbox">
        {/* Glowing faux border */}
        <div className="absolute inset-0 pointer-events-none p-[1.5px] bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 opacity-50 group-hover:opacity-100 transition-opacity duration-500" style={{ clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%)" }}>
          <div className="w-full h-full bg-zinc-950/90" style={{ clipPath: "polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%)" }} />
        </div>

        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none z-10 group-focus-within:text-purple-400 transition-colors" aria-hidden="true" />

        <Input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label={`Search ${toolCount} AI tools`}
          aria-autocomplete="list"
          aria-controls={listboxId.current}
          aria-expanded={isOpen}
          placeholder={`Search ${toolCount} free AI tools...`}
          value={searchQuery}
          onChange={(e) => { setSearchQuery(e.target.value); setIsOpen(true); setActiveIndex(-1); }}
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
            aria-label="Clear search"
            onClick={() => { setSearchQuery(''); inputRef.current?.focus(); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white z-10 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && portalEl && searchQuery.trim() && createPortal(
        <div
          data-search-portal=""
          className="fixed z-[200] bg-zinc-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/50 py-2 custom-scrollbar"
          style={{
            top: inputRef.current ? inputRef.current.getBoundingClientRect().bottom + 8 : 64,
            left: inputRef.current ? inputRef.current.getBoundingClientRect().left : 0,
            width: inputRef.current ? inputRef.current.getBoundingClientRect().width : 320,
            maxHeight: '60vh',
            overflowY: 'auto',
          }}
        >
          <div id={listboxId.current} role="listbox" aria-label="Search results">
            {total > 0 ? (
              filteredTools.map((tool, idx) => (
                <SearchResultItem
                  key={tool.slug}
                  tool={tool}
                  active={idx === activeIndex}
                  onSelect={() => go(tool.slug)}
                  onHover={() => setActiveIndex(idx)}
                />
              ))
            ) : (
              <div className="p-4 text-center text-sm text-zinc-500">
                No tools found for &ldquo;{searchQuery}&rdquo;
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={submitSearch}
            className="w-full text-left px-4 py-3 text-xs font-semibold text-purple-300 hover:text-purple-200 border-t border-white/5 mt-1 transition-colors"
          >
            See all results for &ldquo;{searchQuery}&rdquo; →
          </button>
        </div>,
        portalEl
      )}
    </div>
  );
}

function SearchResultItem({ tool, active, onSelect, onHover }: { tool: Tool; active: boolean; onSelect: () => void; onHover: () => void }) {
  const [imgError, setImgError] = useState(false);
  const accessLabel = tool.accessType === 'open_source' ? 'Open Source' : tool.accessType === 'free' ? 'Free' : tool.accessType === 'free_api' ? 'Free API' : tool.accessType === 'free_demo' ? 'Free Demo' : tool.accessType === 'freemium' ? 'Freemium' : tool.accessType;

  return (
    <button
      role="option"
      aria-selected={active}
      onClick={onSelect}
      onMouseEnter={onHover}
      className={cn(
        "w-full text-left flex items-start gap-3 p-2 rounded-lg transition-colors group",
        active ? "bg-white/10" : "hover:bg-white/5"
      )}
    >
      <div
        className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-white text-xs font-bold overflow-hidden border border-white/10 shadow-lg relative"
        style={{ backgroundColor: tool.badgeBg || '#3B82F6' }}
        aria-hidden="true"
      >
        {tool.officialLogo && !imgError ? (
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${tool.officialLogo}`} alt="" fill className="object-cover" onError={() => setImgError(true)} unoptimized />
        ) : (
          tool.badgeInitials
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-medium text-zinc-200 truncate group-hover:text-white transition-colors">{tool.name}</h4>
          <span className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-zinc-400 rounded-full whitespace-nowrap">
            {accessLabel}
          </span>
        </div>
        <p className="text-xs text-zinc-500 line-clamp-1 mt-0.5 group-hover:text-zinc-400 transition-colors">
          {tool.description}
        </p>
      </div>
    </button>
  );
}
