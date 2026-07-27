import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-sm text-zinc-500 dark:text-zinc-400">
          <span>&copy; {currentYear} AI Tools Directory. All rights reserved.</span>
          <span className="hidden sm:inline text-zinc-300 dark:text-zinc-800">|</span>
          <span>Source data: July 2026 Compilation</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
          <Link href="/" className="hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors">
            Privacy Policy
          </Link>
          <span className="text-zinc-300 dark:text-zinc-800">•</span>
          <span>
            Built with{' '}
            <a 
              href="https://nextjs.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
            >
              Next.js
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
