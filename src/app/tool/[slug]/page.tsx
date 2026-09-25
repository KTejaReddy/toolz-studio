import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ToolHeaderClient from "@/components/ToolHeaderClient";
import SimilarTools from "@/components/SimilarTools";
import RelatedTools from "@/components/RelatedTools";
import { getTool, tools, formatVerificationDate, toolCount } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ChevronRight, Check, Award, Lightbulb, Users, ShieldAlert, MonitorSmartphone } from "lucide-react";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};

  const accessLabel = tool.accessType === "open_source" ? "Open Source" : tool.accessType === "free" ? "Free" : "Freemium";

  return {
    title: `${tool.name} — ${accessLabel} AI Tool`,
    description: `${tool.description.slice(0, 150)}… Verified ${accessLabel.toLowerCase()} access. Last checked ${formatVerificationDate(tool.verification.lastVerified)}.`,
    alternates: { canonical: `/tool/${tool.slug}` },
    openGraph: {
      title: `${tool.name} — ${accessLabel} AI Tool | ${SITE_NAME}`,
      description: tool.description.slice(0, 200),
      url: `/tool/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${tool.name} — ${accessLabel} AI Tool`,
      description: tool.description.slice(0, 200),
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const allTools = tools;
  const v = tool.verification;
  const accessLabel =
    tool.accessType === "open_source" ? "Open Source" : tool.accessType === "free" ? "Free" : "Freemium";
  const accessColor =
    tool.accessType === "open_source"
      ? "text-purple-400 bg-purple-500/10 border-purple-500/30"
      : tool.accessType === "free"
        ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
        : "text-blue-400 bg-blue-500/10 border-blue-500/30";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    applicationCategory: tool.category,
    url: `${SITE_URL}/tool/${tool.slug}`,
    description: tool.description,
    operatingSystem: tool.platforms.join(", "),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description: tool.pricing.notes || `${accessLabel} access`,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Categories", item: `${SITE_URL}/categories` },
      { "@type": "ListItem", position: 3, name: tool.category, item: `${SITE_URL}/category/${tool.categorySlug}` },
      { "@type": "ListItem", position: 4, name: tool.name, item: `${SITE_URL}/tool/${tool.slug}` },
    ],
  };

  return (
    <div className="py-6 pb-20 space-y-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href={`/category/${tool.categorySlug}`} className="hover:text-white transition-colors truncate">
          {tool.category}
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <span className="text-zinc-300 truncate" aria-current="page">{tool.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-10">
          <ToolHeaderClient tool={tool} />

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">What is {tool.name}?</h2>
            <p className="text-lg text-zinc-400 leading-relaxed font-normal">{tool.description}</p>
          </div>

          {/* Key Features */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Award className="h-6 w-6 text-blue-400" />
              Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tool.features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-medium text-zinc-300 leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Lightbulb className="h-6 w-6 text-yellow-400" />
              Real-World Use Cases
            </h2>
            <div className="space-y-4">
              {tool.useCases.map((useCase, idx) => (
                <div key={idx} className="flex items-start gap-5 p-5 bg-white/5 border border-white/10 rounded-2xl shadow-sm backdrop-blur-sm">
                  <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 text-zinc-300 font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-base text-zinc-400 leading-relaxed font-normal pt-1">{useCase}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Free limitations — only when known */}
          {tool.limitations.length > 0 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <ShieldAlert className="h-6 w-6 text-orange-400" />
                Free Tier Limitations
              </h2>
              <p className="text-sm text-zinc-500">What you get without paying — as documented by {tool.name} itself.</p>
              <ul className="space-y-3">
                {tool.limitations.map((lim, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-orange-500/[0.04] border border-orange-500/20">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                    <span className="text-sm text-zinc-300 leading-relaxed">{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column (Sidebar) */}
        <div className="space-y-6">
          {/* Verification card — data-driven */}
          <div className="bg-white/5 border border-white/10 rounded-3xl shadow-xl overflow-hidden backdrop-blur-md">
            <div className="p-6 border-b border-white/10 flex flex-row items-center gap-3">
              <BadgeCheckIcon />
              <h3 className="text-xl font-bold text-white m-0">Verification</h3>
            </div>
            <div className="p-6 space-y-4">
              {v.status === "verified" ? (
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  <Check className="h-4 w-4 stroke-[3]" />
                  Verified free access
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm font-semibold text-yellow-400">
                  Needs re-review
                </div>
              )}
              <dl className="space-y-3 text-sm divide-y divide-white/5">
                <div className="flex justify-between gap-3 pb-3">
                  <dt className="text-zinc-400">Last checked</dt>
                  <dd className="font-semibold text-zinc-200">{formatVerificationDate(v.lastVerified)}</dd>
                </div>
                <div className="flex justify-between gap-3 pb-3">
                  <dt className="text-zinc-400">Method</dt>
                  <dd className="font-semibold text-zinc-200">Official website</dd>
                </div>
                <div className="flex justify-between gap-3 pt-1">
                  <dt className="text-zinc-400">Source</dt>
                  <dd>
                    <a
                      href={v.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-400 hover:text-blue-300 hover:underline break-all"
                    >
                      {new URL(v.sourceUrl).hostname.replace(/^www\./, "")}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Access & Pricing card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl shadow-xl overflow-hidden backdrop-blur-md">
            <div className="p-6 border-b border-white/10">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Access</h3>
            </div>
            <div className="p-6 space-y-4 text-sm divide-y divide-white/5">
              <div className="flex justify-between py-1 items-center">
                <span className="text-zinc-400">Access type</span>
                <span className={`font-semibold text-xs px-3 py-1 rounded-full border ${accessColor}`}>{accessLabel}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-zinc-400">Free tier</span>
                <span className="font-semibold text-emerald-400">{tool.pricing.free ? "Yes" : "No"}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-zinc-400">Credit card</span>
                <span className="font-semibold text-zinc-200">{tool.pricing.creditCardRequired ? "Required" : "Not required"}</span>
              </div>
              <div className="flex justify-between pt-3 items-center">
                <span className="text-zinc-400">Category</span>
                <Link href={`/category/${tool.categorySlug}`} className="font-semibold text-blue-400 hover:text-blue-300 hover:underline">
                  {tool.category}
                </Link>
              </div>
            </div>
          </div>

          {/* Platforms — only listed when known */}
          {tool.platforms.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-3xl shadow-xl overflow-hidden backdrop-blur-md">
              <div className="p-6 border-b border-white/10 flex items-center gap-2">
                <MonitorSmartphone className="h-4 w-4 text-zinc-400" />
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Platforms</h3>
              </div>
              <div className="p-6 flex flex-wrap gap-2">
                {tool.platforms.map((p, idx) => (
                  <span key={idx} className="text-xs font-semibold text-zinc-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Best For card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl shadow-xl overflow-hidden backdrop-blur-md">
            <div className="p-6 border-b border-white/10 flex flex-row items-center gap-3">
              <Users className="h-6 w-6 text-purple-400 shrink-0" />
              <h3 className="text-xl font-bold text-white m-0">Best For</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {tool.bestFor.map((audience, idx) => (
                  <span key={idx} className="text-sm font-semibold text-zinc-300 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full shadow-inner">
                    {audience}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-white/10 my-8" />

      <SimilarTools currentTool={tool} allTools={allTools} />
      <RelatedTools currentTool={tool} allTools={allTools} />

      <p className="text-xs text-zinc-600 text-center pt-8">
        Part of {SITE_NAME}&rsquo;s index of {toolCount} free-access AI tools. Details verified {formatVerificationDate(v.lastVerified)} from the official website — offerings change, so confirm on {tool.name}&rsquo;s site before committing.
      </p>
    </div>
  );
}

function BadgeCheckIcon() {
  return (
    <svg className="h-6 w-6 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
