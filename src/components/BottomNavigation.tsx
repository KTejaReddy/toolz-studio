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
        <div className="relative flex items-center justify-between w-full px-2 py-2 bg-zinc-950/40 backdrop-blur-3xl border border-white/20 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.3)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.label} href={item.href} passHref legacyBehavior>
                <a className="relative flex flex-col items-center justify-center w-14 h-14 cursor-pointer outline-none tap-highlight-transparent group">
                  {/* The Physical glowing button behind active icon */}
                  {isActive && (
                    <motion.div
                      layoutId="active-dock-orb"
                      className="absolute inset-0 bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 rounded-full shadow-[0_10px_30px_rgba(192,132,252,0.8),_inset_0_2px_2px_rgba(255,255,255,0.6)]"
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    />
                  )}

                  <motion.div
                    animate={{ 
                      y: isActive ? -12 : 0,
                      scale: isActive ? 1.15 : 1
                    }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className={cn(
                      "relative flex flex-col items-center justify-center w-12 h-12 rounded-full transition-colors z-20",
                      isActive ? "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" : "text-zinc-400 group-hover:text-white"
                    )}
                  >
                    <Icon className="w-[24px] h-[24px] relative z-20" strokeWidth={isActive ? 2.5 : 2} />
                  </motion.div>
                  
                  {/* Magnetic dot indicator below orb */}
                  {isActive && (
                    <motion.div 
                      layoutId="active-nav-dot"
                      className="absolute -bottom-1.5 w-1 h-1 bg-purple-300 rounded-full shadow-[0_0_12px_rgba(216,180,254,1)]"
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    />
                  )}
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
