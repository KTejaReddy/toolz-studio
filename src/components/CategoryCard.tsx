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
          animate={{ y: [-2, 2, -2] }}
          transition={{ y: { duration: 5 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" } }}
          style={{ 
            rotateX, 
            rotateY, 
            transformStyle: "preserve-3d",
            boxShadow: isHovered 
              ? `0 30px 60px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.4), inset 0 0 40px ${colors.from}44`
              : `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 0 10px ${colors.from}11`
          }}
          className="w-full h-full relative flex flex-col rounded-[24px] bg-zinc-950/80 backdrop-blur-3xl overflow-hidden shadow-xl transition-all duration-500 group-hover:z-50"
        >
          {/* Continuous Animated Neon Light Sweep Border */}
          <div className="absolute inset-0 z-0 p-[2px] rounded-[24px] pointer-events-none" style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}>
            <div className="absolute inset-[-100%] w-[300%] h-[300%] animate-[spin_6s_linear_infinite]" style={{ background: `conic-gradient(from 0deg, transparent 0 280deg, ${colors.from} 320deg, ${colors.to} 360deg)` }} />
          </div>
          <div className="absolute inset-0 rounded-[24px] pointer-events-none border border-white/5" />

          {/* Liquid Glass Background Layers (Mesh + Bloom + Noise) */}
          <div className={cn("absolute inset-0 opacity-20 pointer-events-none mix-blend-screen transition-opacity duration-700", isHovered ? "opacity-50" : "opacity-20")} style={{ background: `radial-gradient(circle at 50% 0%, ${colors.from}66, transparent 70%)` }} />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.15] mix-blend-overlay pointer-events-none" />
          
          {/* Animated Background Mesh Gradient */}
          <motion.div 
            className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-20 mix-blend-screen pointer-events-none"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ background: `conic-gradient(from 0deg, transparent 0 200deg, ${colors.to}55 300deg, transparent 360deg)` }}
          />
          
          {/* Cinematic Top Light */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />

          {/* Glowing Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none" style={{ borderTop: `2px solid ${colors.from}`, borderLeft: `2px solid ${colors.from}`, borderTopLeftRadius: '24px', opacity: isHovered ? 1 : 0.2, transition: 'opacity 0.5s' }} />
          <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none" style={{ borderBottom: `2px solid ${colors.to}`, borderRight: `2px solid ${colors.to}`, borderBottomRightRadius: '24px', opacity: isHovered ? 1 : 0.2, transition: 'opacity 0.5s' }} />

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

          {/* Content Wrapper pushed out in Z-space */}
          <div 
            className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center pointer-events-none transform-gpu"
            style={{ transform: isHovered ? "translateZ(40px)" : "translateZ(10px)", transition: "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)" }}
          >
            {/* Intense backglow for floating icon */}
            <div className={cn("absolute top-1/4 w-32 h-32 blur-2xl transition-opacity duration-500", isHovered ? "opacity-100" : "opacity-30", colors.bg)} style={{ background: `radial-gradient(circle, ${colors.from}, transparent 60%)` }} />

            {/* Floating Square Icon Container */}
            <motion.div 
              className={cn(
                "w-20 h-20 flex items-center justify-center mb-6 shadow-[0_15px_30px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.3)] relative rounded-[18px] bg-[#0a0a0f]/90 backdrop-blur-md border border-white/20 z-20",
                colors.text
              )}
              animate={isHovered ? { rotateY: 15, rotateX: 10, z: 20 } : { rotateY: 0, rotateX: 0, z: 0 }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-40 rounded-[18px]", colors.from, colors.to)} />
              <IconComponent className="h-10 w-10 relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
            </motion.div>
            
            <h3 className="font-black text-[28px] tracking-tighter text-white mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] group-hover:text-white transition-colors duration-500 relative z-20" style={{ transform: "translateZ(30px)" }}>
              {name}
            </h3>
            
            <div 
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-full backdrop-blur-md shadow-[0_10px_20px_rgba(0,0,0,0.6)] transition-all duration-500 relative z-20",
                isHovered ? "bg-white/10 border border-white/30" : "bg-black/60 border border-white/10"
              )}
              style={{ transform: "translateZ(50px)" }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 relative shadow-[0_0_15px_rgba(52,211,153,1)] animate-pulse" />
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white">
                {toolsCount} {toolsCount === 1 ? 'Node' : 'Nodes'}
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}
