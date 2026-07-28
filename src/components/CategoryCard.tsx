'use client';

import React, { useState } from 'react';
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

export default function CategoryCard({ category }: CategoryCardProps) {
  const { name, slug, toolsCount } = category;
  const IconComponent = iconMap[slug] || Layers;
  const colors = getCategoryColors(slug);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate tilt
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateX.set(((y - centerY) / centerY) * -15);
    rotateY.set(((x - centerX) / centerX) * 15);

    // Spotlight
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  return (
    <div className="h-[320px] group relative perspective-[1200px]">
      <Link href={`/category/${slug}`} className="block h-full outline-none">
        
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{ 
            rotateX, 
            rotateY, 
            transformStyle: "preserve-3d",
            border: `1px solid ${colors.from}44`,
            boxShadow: isHovered 
              ? `0 20px 40px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.4), inset 0 0 30px ${colors.from}33`
              : `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 0 10px ${colors.from}11`
          }}
          className="w-full h-full relative flex flex-col rounded-[24px] bg-zinc-950/80 backdrop-blur-2xl overflow-hidden shadow-xl transition-all duration-300 group-hover:z-50 group-hover:-translate-y-2"
        >
          {/* Background Glow / Soft Gradient */}
          <div className={cn("absolute inset-0 opacity-20 pointer-events-none mix-blend-screen transition-opacity duration-500", isHovered ? "opacity-40" : "opacity-20")} style={{ background: `linear-gradient(135deg, ${colors.from}44, transparent)` }} />
          
          {/* Cinematic Top Light */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />

          {/* Sweeping Reflection on Hover */}
          {isHovered && (
            <motion.div 
              className="absolute inset-0 z-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transform -skew-x-12 pointer-events-none mix-blend-overlay"
              initial={{ x: '-150%' }}
              animate={{ x: '150%' }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          )}

          {/* Interactive Spotlight */}
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay z-10"
            style={{
              background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.6), transparent 50%)`,
            }}
          />

          {/* Content Wrapper */}
          <div 
            className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center pointer-events-none transform-gpu"
            style={{ transform: isHovered ? "translateZ(30px)" : "translateZ(0px)", transition: "transform 0.3s ease-out" }}
          >
            {/* Floating Square Icon Container */}
            <div 
              className={cn(
                "w-20 h-20 flex items-center justify-center mb-6 shadow-2xl transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-110 relative rounded-2xl bg-zinc-900 border-[1.5px] border-white/20",
                colors.text
              )}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-40 rounded-2xl", colors.from, colors.to)} />
              <IconComponent className="h-10 w-10 relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
            </div>
            
            <h3 className="font-black text-2xl tracking-tighter text-white mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] group-hover:scale-105 transition-transform duration-500">
              {name}
            </h3>
            
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-zinc-900 border border-white/10 transition-all duration-500 group-hover:bg-zinc-800 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 relative shadow-[0_0_15px_rgba(52,211,153,1)]" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
                {toolsCount} {toolsCount === 1 ? 'Node' : 'Nodes'}
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}
