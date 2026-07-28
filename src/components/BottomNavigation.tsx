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
      <div className="relative mx-auto max-w-[340px] pointer-events-auto flex items-center justify-center">
        
        {/* Core Capsule */}
        <div className="relative flex items-center justify-between w-full px-2 py-2 bg-[#050508]/80 backdrop-blur-3xl border border-white/10 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.05)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.label} href={item.href} passHref legacyBehavior>
                <a className="relative flex flex-col items-center justify-center w-14 h-14 cursor-pointer outline-none tap-highlight-transparent">
                  <motion.div
                    animate={{ 
                      y: isActive ? -8 : 0,
                      scale: isActive ? 1.1 : 1
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={cn(
                      "relative flex flex-col items-center justify-center w-12 h-12 rounded-full transition-colors z-20",
                      isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                    )}
                  >
                    {/* Active Icon Background Glow */}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-glow"
                        className="absolute inset-[-10px] bg-gradient-to-t from-purple-500/40 to-transparent blur-md rounded-full pointer-events-none"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    
                    <Icon className="w-[24px] h-[24px] relative z-20 drop-shadow-md" strokeWidth={isActive ? 2.5 : 2} />
                    
                    {/* Active Indicator Dot */}
                    {isActive && (
                      <motion.div 
                        layoutId="active-nav-dot"
                        className="absolute -bottom-2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]"
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      />
                    )}
                  </motion.div>
                </a>
              </Link>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        .tap-highlight-transparent {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </div>
  );
}
