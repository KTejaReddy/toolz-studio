"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

/**
 * Inline search refinement for /search — keeps search available after a search
 * has been performed (the navbar search is hidden on mobile results).
 */
export default function SearchRefine({ initialQuery, resultCount }: { initialQuery: string; resultCount: number }) {
  const [value, setValue] = useState(initialQuery);
  const router = useRouter();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <form onSubmit={submit} role="search" className="w-full max-w-xl mx-auto" aria-label="Refine search">
      <div className="relative flex items-center h-12 rounded-full bg-zinc-950/70 border border-white/15 focus-within:border-purple-400/60 transition-colors">
        <Search className="h-4 w-4 text-zinc-500 ml-4 shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={`Search ${resultCount} tools...`}
          aria-label="Search AI tools"
          className="flex-1 min-w-0 h-full bg-transparent border-none outline-none text-white placeholder:text-zinc-500 font-semibold px-3 text-[16px]"
        />
        <button
          type="submit"
          className="mr-1.5 h-9 px-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold uppercase tracking-wider shrink-0"
        >
          Search
        </button>
      </div>
    </form>
  );
}
