'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: 'Submit Tool', href: '/submit' },
    { label: 'About', href: '/about' },
  ];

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

          <div className="flex items-center gap-4 z-50">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-300 hover:text-white bg-white/5 border border-white/10 backdrop-blur-md active:scale-95 transition-all">
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-300 hover:text-white bg-white/5 border border-white/10 backdrop-blur-md active:scale-95 transition-all"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%', transition: { duration: 0.3 } }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[90] bg-zinc-950/95 backdrop-blur-3xl flex flex-col pt-24 px-6 md:hidden"
          >
            {/* Ambient Lighting */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-purple-500/10 to-transparent pointer-events-none mix-blend-screen" />
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-pink-500/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="flex-1 overflow-y-auto">
              <nav className="flex flex-col gap-2 relative z-10">
                {menuItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link 
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 active:bg-white/10 transition-colors group"
                    >
                      <span className="text-2xl font-bold text-white tracking-wide">{item.label}</span>
                      <ChevronRight className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 relative z-10"
              >
                <div className="p-6 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
                  <h3 className="text-white font-bold text-lg mb-2">Premium Submission</h3>
                  <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                    Get your AI tool featured on the front page of the universe.
                  </p>
                  <button className="w-full py-3 rounded-full bg-white text-black font-bold text-sm shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95 transition-transform">
                    Submit Tool
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
