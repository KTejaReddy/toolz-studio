"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Tool } from "@/types";
import { getCategoryColors } from "@/lib/colors";

interface ToolHeaderClientProps {
  tool: Tool;
}

const ACCESS_CHIP: Record<Tool["accessType"], { label: string; cls: string }> = {
  free: { label: "FREE", cls: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30" },
  freemium: { label: "FREEMIUM", cls: "text-blue-300 bg-blue-500/10 border-blue-500/30" },
  open_source: { label: "OPEN SOURCE", cls: "text-purple-300 bg-purple-500/10 border-purple-500/30" },
  free_api: { label: "FREE API", cls: "text-amber-300 bg-amber-500/10 border-amber-500/30" },
  free_demo: { label: "FREE DEMO", cls: "text-teal-300 bg-teal-500/10 border-teal-500/30" },
};

export default function ToolHeaderClient({ tool }: ToolHeaderClientProps) {
  const [imgError, setImgError] = useState(false);
  const { name, officialLogo, badgeInitials, badgeBg, officialWebsite, category, categorySlug, accessType, verification } = tool;
  const colors = getCategoryColors(categorySlug);
  const access = ACCESS_CHIP[accessType];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} opacity-10`} />
      <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md" />

      <div className="relative p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 z-10">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className={`absolute -inset-2 bg-gradient-to-br ${colors.from} ${colors.to} opacity-20 rounded-3xl transition-opacity duration-500 group-hover:opacity-40`} style={{ transform: "scale(1.05)" }} />

            {!officialLogo || imgError ? (
              <div
                className="relative w-24 h-24 rounded-3xl flex items-center justify-center text-white font-extrabold text-3xl tracking-wide shrink-0 shadow-xl border border-white/20"
                style={{ backgroundColor: badgeBg }}
                aria-hidden="true"
              >
                {badgeInitials}
              </div>
            ) : (
              <div className="relative w-24 h-24 shrink-0 bg-zinc-900 border border-white/10 rounded-3xl p-3 flex items-center justify-center shadow-xl">
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${officialLogo}`}
                  alt=""
                  width={96}
                  height={96}
                  className="w-full h-full object-contain rounded-2xl"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn("self-start text-xs font-semibold px-3 py-1 rounded-full border shadow-sm", access.cls)}>
                {access.label}
              </span>
              {verification.status === "verified" && (
                <span className="inline-flex items-center gap-1 self-start text-xs font-semibold px-3 py-1 rounded-full border text-emerald-300 bg-emerald-500/10 border-emerald-500/30">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified
                </span>
              )}
              <span className={cn("self-start text-xs font-semibold px-3 py-1 rounded-full border shadow-sm", colors.text, colors.bg, colors.border)}>
                {category}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400 tracking-tight">
              {name}
            </h1>
          </div>
        </div>

        <a
          href={officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group relative overflow-hidden bg-gradient-to-r hover:opacity-90 text-white font-semibold rounded-2xl min-h-12 px-8 self-start sm:self-auto shrink-0 flex items-center justify-center gap-3 shadow-lg transition-all",
            colors.from, colors.to, colors.shadow
          )}
          aria-label={`Visit ${name} official website (opens in new tab)`}
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 text-lg text-white">Visit Official Website</span>
          <ExternalLink className="relative z-10 h-5 w-5 opacity-90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
