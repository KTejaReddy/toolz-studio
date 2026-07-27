'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, Code2, GraduationCap, FileText, PenTool, BarChart3, Image as ImageIcon, 
  Video, Mic, Music, Globe, Layout, Presentation, ClipboardList, Briefcase, 
  Bot, Cpu, Server, Smartphone, Share2, Layers 
} from 'lucide-react';
import { Category } from '@/types';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { getCategoryColors } from '@/lib/colors';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const SHAPES = [
  // Shard
  "polygon(15% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%, 0% 15%)",
  // Hexagon Prism
  "polygon(20% 0%, 80% 0%, 100% 50%, 80% 100%, 20% 100%, 0% 50%)",
  // Diamond Cut
  "polygon(50% 0%, 100% 15%, 100% 85%, 50% 100%, 0% 85%, 0% 15%)",
  // Slanted Trapezoid
  "polygon(0% 10%, 90% 0%, 100% 90%, 10% 100%)"
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'general-ai-assistants': Sparkles,
  'ai-coding': Code2,
  'study-learning': GraduationCap,
  'pdf-research': FileText,
  'writing': PenTool,
  'data-analysis': BarChart3,
  'image-generation': ImageIcon,
  'video-ai': Video,
  'voice-ai': Mic,
  'audio-music': Music,
  'website-builders': Globe,
  'ui-ux': Layout,
  'presentations': Presentation,
  'productivity': ClipboardList,
  'career': Briefcase,
  'ai-agents': Bot,
  'automation': Cpu,
  'cloud-devops': Server,
  'mobile-development': Smartphone,
  'content-creation': Share2,
};

export default function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const { name, slug, toolsCount } = category;
  const IconComponent = iconMap[slug] || Layers;
  const colors = getCategoryColors(slug);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate tilt
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateX.set(((y - centerY) / centerY) * -20);
    rotateY.set(((x - centerX) / centerX) * 20);

    // Spotlight
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const shape = SHAPES[index % SHAPES.length];

  // Randomize floating animation speeds/directions based on index
  const duration = 4 + (index % 3);
  const yOffset = index % 2 === 0 ? 15 : -15;

  return (
    <Link href={`/category/${slug}`} className="block group relative perspective-[1200px] w-64 h-80 outline-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 60 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.7, y: -60 }}
        viewport={{ once: false, amount: 0.1, margin: "-50px" }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        className="w-full h-full relative"
      >
          <motion.div
          animate={{ 
            y: [0, yOffset, 0],
            rotateZ: [0, index % 2 === 0 ? 1 : -1, 0],
          }}
          transition={{ 
            duration: duration,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          className="w-full h-full relative"
        >
          {/* Intense Glowing Aura - Constantly Visible (Matches ToolCard) */}
          <div className={cn("absolute -inset-2 pointer-events-none bg-gradient-to-br blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000", colors.from, colors.to)} style={{ clipPath: shape }} />
          
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ 
              rotateX, 
              rotateY, 
              transformStyle: "preserve-3d",
              clipPath: shape
            }}
            className="w-full h-full relative flex flex-col bg-zinc-950/80 overflow-hidden shadow-xl transition-all duration-300 group-hover:z-50 backdrop-blur-md"
          >
            {/* Crisp Faux border (Matches ToolCard) */}
            <div className="absolute inset-0 pointer-events-none p-[2px] bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity" style={{ clipPath: shape }}>
              <div className={cn("absolute inset-0 bg-gradient-to-br", colors.from, colors.to)} />
              <div className="absolute inset-[2px] bg-zinc-950/95" style={{ clipPath: shape }} />
            </div>

            {/* Intense Internal Glow - Always On (Matches ToolCard) */}
            <div className={cn(
              "absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-current to-transparent mix-blend-screen",
              colors.text
            )} />

            {/* Interactive Spotlight */}
            <motion.div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay z-10"
              style={{
                background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.6), transparent 50%)`,
              }}
            />

            {/* Content Wrapper */}
            <div 
              className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center pointer-events-none"
              style={{ transform: "translateZ(80px)" }}
            >
              {/* Floating Geometric Icon Container */}
              <div 
                className={cn(
                  "w-20 h-20 flex items-center justify-center mb-6 shadow-2xl transition-all duration-500 group-hover:-translate-y-6 group-hover:scale-125 relative before:absolute before:inset-0 before:bg-white/10 before:backdrop-blur-md",
                  colors.bg, colors.text
                )}
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent" />
                <IconComponent className="h-10 w-10 relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
              </div>
              
              <h3 className="font-black text-2xl tracking-tighter text-white mb-3 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] group-hover:scale-110 transition-transform duration-500">
                {name}
              </h3>
              
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-none bg-white/10 border border-white/20 backdrop-blur-xl transition-all duration-500 group-hover:bg-white/20" style={{ clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)" }}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute opacity-75" />
                <span className="w-2 h-2 rounded-full bg-emerald-400 relative shadow-[0_0_15px_rgba(52,211,153,1)]" />
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white">
                  {toolsCount} {toolsCount === 1 ? 'Node' : 'Nodes'}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </Link>
  );
}
