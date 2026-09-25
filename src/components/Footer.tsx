import React from 'react';
import Link from 'next/link';
import { toolCount, categoryCount, mostRecentVerificationDate, formatVerificationDate } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-zinc-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-sm text-zinc-500">
          <span>&copy; {new Date().getFullYear()} Toolz Studio.</span>
          <span className="hidden sm:inline text-zinc-700">|</span>
          <span>
            {toolCount} tools · {categoryCount} categories · last checked {formatVerificationDate(mostRecentVerificationDate)}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-zinc-500">
          <Link href="/categories" className="hover:text-zinc-300 transition-colors">
            Browse Categories
          </Link>
          <span className="text-zinc-700">•</span>
          <span>
            Built with{' '}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-blue-400 font-medium transition-colors"
            >
              Next.js
            </a>
          </span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <p className="text-xs text-zinc-600 leading-relaxed max-w-3xl">
          Toolz Studio is an independent directory. Free-tier details are verified from each tool&rsquo;s official
          website as of the date shown and can change without notice — always confirm pricing on the official site.
          Trademarks belong to their respective owners.
        </p>
      </div>
    </footer>
  );
}
