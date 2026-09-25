import Link from "next/link";
import { Search, BadgeCheck, Layers, Cpu, ArrowRight } from "lucide-react";
import {
  toolCount,
  categoryCount,
  accessCounts,
  tools,
  categories,
  mostRecentVerificationDate,
  formatVerificationDate,
} from "@/lib/data";
import ToolCard from "@/components/ToolCard";
import MobileCategoryCarousel from "@/components/MobileCategoryCarousel";
import CategoryGalaxy from "@/components/canvas/CategoryGalaxy";

const HOME_TOOL_CAP = 24;

export default function HomeServer() {
  return (
    <div className="space-y-10 md:space-y-24 pb-8 md:pb-24">
      {/* ===== Mobile Hero ===== */}
      <div className="md:hidden relative flex flex-col pt-6 pb-2 z-20 overflow-hidden min-h-[45vh]">
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-[10%] -left-[20%] w-[80%] h-[80%] bg-blue-500/20 blur-[60px] rounded-full mix-blend-screen" />
          <div className="absolute top-[20%] -right-[10%] w-[70%] h-[70%] bg-purple-500/20 blur-[60px] rounded-full mix-blend-screen" />
        </div>
        <div className="px-6 relative z-10 pt-2 flex flex-col items-center text-center">
          <h1 className="text-[40px] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-500 mb-3 leading-[1.05]">
            FREE AI TOOLS
          </h1>
          <p className="text-[15px] text-zinc-300 font-bold tracking-wide mb-5 leading-relaxed">
            <span className="text-white">{toolCount} tools</span> · verified free access
          </p>
        </div>
        <div className="w-full relative z-10">
          <MobileCategoryCarousel categories={categories} compact />
        </div>
      </div>

      {/* ===== Desktop Hero ===== */}
      <div className="hidden md:flex relative flex-col items-center justify-center text-center mt-6 pb-16 z-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
          <BadgeCheck className="h-4 w-4" />
          <span className="tracking-wide uppercase">
            Free access verified against official sites · {formatVerificationDate(mostRecentVerificationDate)}
          </span>
        </div>

        <h1 className="text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-zinc-400 max-w-3xl leading-[1.05]">
          AI tools that are{" "}
          <span className="bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-500">
            actually free
          </span>
        </h1>
        <p className="mt-5 text-lg text-zinc-400 max-w-2xl leading-relaxed">
          {toolCount} tools across {categoryCount} categories — every listing carries its access type
          ({accessCounts.free} free, {accessCounts.freemium} freemium, {accessCounts.open_source} open source, {accessCounts.free_api + accessCounts.free_demo} free APIs & demos),
          verified free-tier details, and a link straight to the official site.
        </p>

        {/* Truthful stat bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <StatChip icon={<BadgeCheck className="h-5 w-5 text-emerald-400" />} big={`${toolCount}`} small="Verified tools" />
          <StatChip icon={<Layers className="h-5 w-5 text-blue-400" />} big={`${categoryCount}`} small="Categories" />
          <StatChip icon={<Cpu className="h-5 w-5 text-purple-400" />} big={`${accessCounts.open_source}`} small="Open source / local" />
          <StatChip icon={<Search className="h-5 w-5 text-pink-400" />} big={`${accessCounts.free}`} small="100% free tier" />
        </div>

        <div className="mt-10 w-full max-w-2xl relative z-30">
          <CategoryGalaxy categories={categories} />
        </div>
      </div>

      {/* ===== Full crawlable index ===== */}
      <div className="relative z-10">
        <div className="text-center mb-8 md:mb-12 px-4">
          <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600">
            The Complete Index
          </h2>
          <p className="mt-3 text-zinc-400">
            All {toolCount} verified tools — {accessCounts.free} completely free,{" "}
            {accessCounts.freemium} with permanent free tiers, {accessCounts.open_source} open source,
            {accessCounts.free_api + accessCounts.free_demo} free APIs/demos.
          </p>
        </div>
        {/* Performance cap: 24 client-rendered animated cards; the full index stays
            crawlable via category pages, tool pages, and the sitemap. */}
        <div className="px-3 md:px-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
          {tools.slice(0, HOME_TOOL_CAP).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
        {tools.length > HOME_TOOL_CAP && (
          <div className="text-center mt-10">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-wider text-zinc-200 hover:bg-white/10 transition-colors"
            >
              Browse all {toolCount} tools by category
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function StatChip({ icon, big, small }: { icon: React.ReactNode; big: string; small: string }) {
  return (
    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">{icon}</div>
      <div className="flex flex-col text-left">
        <span className="text-white text-lg font-black leading-tight">{big}</span>
        <span className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold">{small}</span>
      </div>
    </div>
  );
}
