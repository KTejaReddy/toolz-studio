'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function MobileNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (

    <>
      <header 
        className={cn(
          "md:hidden fixed top-0 left-0 right-0 z-[100] transition-all duration-300 h-16 flex items-center",
          scrolled ? "bg-zinc-950/80 backdrop-blur-xl border-b border-white/5 shadow-lg" : "bg-transparent"
        )}
      >
        <div className="w-full px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-black text-xl tracking-tighter shrink-0 z-50">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
              <div className="w-[14px] h-[14px] bg-white rounded-[4px] rotate-12 transition-transform duration-500" />
            </div>
            <span className="text-white">Toolz</span>
          </Link>
        </div>
      </header>
    </>
  );
}
