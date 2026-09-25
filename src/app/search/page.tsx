import { searchTools, toolCount } from "@/lib/data";
import type { Metadata } from "next";
import Link from "next/link";
import ToolCard from "@/components/ToolCard";
import SearchRefine from "@/components/SearchRefine";
import { Search, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Search Results",
  description: "Search free and verified AI tools by name, description, category, features, and access type.",
  robots: { index: false, follow: true },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = query ? searchTools(query) : [];

  return (
    <div className="py-6 pb-20 space-y-10">
      <div className="space-y-4 max-w-2xl text-center mx-auto">
        <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-semibold text-purple-400 bg-white/5 border border-white/10 rounded-full shadow-inner">
          <Search className="h-4 w-4" />
          <span className="tracking-wide uppercase">Search</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
          {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
        </h1>
        <p className="text-zinc-400 text-lg">
          Searching across {toolCount} tools — names, descriptions, categories, features, and access types.
        </p>
        <SearchRefine initialQuery={query} resultCount={toolCount} />
      </div>

      {results.length === 0 ? (
        <div className="text-center py-16 space-y-6">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
            <Search className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <p className="text-lg font-semibold text-zinc-200">No tools matched &ldquo;{query}&rdquo;</p>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">
              Try a shorter term, a category name like &ldquo;coding&rdquo;, or an access type like &ldquo;open source&rdquo;.
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-zinc-200 hover:bg-white/10 transition-colors"
          >
            <Layers className="h-4 w-4" />
            Browse all categories
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
          {results.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
