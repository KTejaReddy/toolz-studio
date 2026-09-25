'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, LayoutGrid, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MobileNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "md:hidden fixed top-0 left-0 right-0 z-[100] transition-all duration-300 h-14 flex items-center",
        scrolled ? "bg-zinc-950/90 backdrop-blur-xl border-b border-white/5 shadow-lg" : "bg-gradient-to-b from-zinc-950/80 to-transparent"
      )}
    >
      <div className="w-full px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-black text-lg tracking-tighter shrink-0" aria-label="Toolz Studio home">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-[3px] rotate-12" />
          </div>
          <span className="text-white">Toolz</span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Mobile">
          <Link
            href="/"
            aria-label="Home"
            className={cn("p-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors", pathname === '/' && "text-white bg-white/10")}
          >
            <Home className="w-5 h-5" />
          </Link>
          <Link
            href="/categories"
            aria-label="Categories"
            className={cn("p-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors", pathname.startsWith('/category') || pathname === '/categories' ? "text-white bg-white/10" : "")}
          >
            <LayoutGrid className="w-5 h-5" />
          </Link>
          <button
            type="button"
            aria-label="Search"
            onClick={() => router.push('/#search')}
            className="p-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </nav>
      </div>
    </header>
  );
}
