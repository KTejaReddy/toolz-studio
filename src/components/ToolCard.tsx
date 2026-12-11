"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Tool } from "@/types";
import { getCategoryColors } from "@/lib/colors";

interface ToolCardProps {
  tool: Tool;
  index?: number;
}

const ACCESS_CHIP: Record<Tool["accessType"], { label: string; cls: string }> = {
  free: { label: "Free", cls: "text-emerald-300 border-emerald-400/40" },
  freemium: { label: "Freemium", cls: "text-blue-300 border-blue-400/40" },
  open_source: { label: "Open Source", cls: "text-purple-300 border-purple-400/40" },
  free_api: { label: "Free API", cls: "text-amber-300 border-amber-400/40" },
  free_demo: { label: "Free Demo", cls: "text-teal-300 border-teal-400/40" },
};

export default function ToolCard({ tool }: ToolCardProps) {
  const [imgError, setImgError] = useState(false);
  const { name, slug, categorySlug, officialWebsite, officialLogo, badgeInitials, badgeBg, description, accessType } = tool;
  const colors = getCategoryColors(categorySlug);
  const access = ACCESS_CHIP[accessType];

  return (
    <div className="w-full group relative">
      {/* Glow aura */}
      <div
        className={cn(
          "absolute -inset-2 opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none z-0 rounded-[32px]",
          "bg-gradient-to-br", colors.from, colors.to
        )}
        style={{ transform: "scale(1.02)" }}
      />

      <div className="relative flex flex-col h-full bg-zinc-950/80 overflow-hidden shadow-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:z-10 z-10 backdrop-blur-md rounded-[24px] border border-white/10">
        {/* Card Header */}
        <div className="p-4 md:p-6 pb-2 md:pb-3 flex flex-row items-start gap-3 md:gap-4">
          <div className="relative shrink-0">
            {!officialLogo || imgError ? (
              <div
                className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center text-white font-black text-base tracking-wide shadow-inner border-[1.5px] border-white/20 z-10"
                style={{ backgroundColor: badgeBg, clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                aria-hidden="true"
              >
                {badgeInitials}
              </div>
            ) : (
              <div
                className="relative w-12 h-12 md:w-14 md:h-14 bg-zinc-900 border-[1.5px] border-white/20 p-1 flex items-center justify-center z-10"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${officialLogo}`}
                  alt=""
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 pt-0.5 relative z-20">
            <h3 className="text-lg md:text-xl font-black text-white leading-tight">
              <Link href={`/tool/${slug}`} className="hover:underline decoration-white/30 underline-offset-4">
                {name}
              </Link>
            </h3>
            <span
              className={cn(
                "inline-block mt-1.5 text-[10px] font-black tracking-widest uppercase px-2.5 py-0.5 border rounded-full",
                access.cls, "bg-white/5"
              )}
            >
              {access.label}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="px-4 md:px-6 py-2 md:py-3 flex-1 relative z-20">
          <p className="text-[13px] md:text-sm font-medium text-zinc-300 line-clamp-3 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Card Footer */}
        <div className="p-4 md:p-6 pt-2 md:pt-3 flex gap-2 md:gap-3 relative z-20 mt-auto">
          <a
            href={officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${name} official website (opens in new tab)`}
            className="flex-1 min-h-11 bg-zinc-900 hover:bg-zinc-800 border-[1.5px] border-white/10 hover:border-white/30 text-white text-[11px] md:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer transition-colors rounded-xl"
          >
            <span>Website</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
          <Link
            href={`/tool/${slug}`}
            aria-label={`View ${name} details`}
            className={cn(
              "flex-1 min-h-11 text-white text-[11px] md:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 md:gap-2 cursor-pointer shadow-lg transition-all hover:brightness-125 rounded-xl bg-gradient-to-r",
              colors.from, colors.to
            )}
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
