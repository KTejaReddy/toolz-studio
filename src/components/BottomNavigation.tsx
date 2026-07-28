'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, LayoutGrid, Star, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function BottomNavigation() {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Search', href: '/search' },
    { icon: LayoutGrid, label: 'Categories', href: '/categories' },
    { icon: Star, label: 'Favorites', href: '/favorites' },
    { icon: Menu, label: 'Menu', href: '#menu' },
  ];

  return (
    <div className="md:hidden fixed bottom-6 left-4 right-4 z-[100] pointer-events-none">
      <div className="relative mx-auto max-w-[320px] pointer-events-auto">
        {/* Glow behind */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-blue-500/30 rounded-full blur-md opacity-70"></div>
        
        <div className="relative flex items-center justify-between px-3 py-2 bg-[#050508]/80 backdrop-blur-2xl border border-white/10 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.05)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.label} href={item.href} passHref legacyBehavior>
                <motion.a
                  className={cn(
                    "relative flex flex-col items-center justify-center w-12 h-12 rounded-full transition-colors",
                    isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                  )}
                  whileTap={{ scale: 0.9 }}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="bottom-nav-active"
                      className="absolute inset-0 bg-white/10 rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                  <Icon className="w-[22px] h-[22px] relative z-10" strokeWidth={isActive ? 2.5 : 2} />
                  {/* Subtle dot for active state */}
                  {isActive && (
                    <span className="absolute bottom-1.5 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]" />
                  )}
                </motion.a>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
