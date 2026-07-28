'use client';

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

// Constants
const CORE_RADIUS = 3;
const CAROUSEL_RADIUS = 12;

// --- Helper: Generate deterministic pseudo-random numbers ---
function hashString(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

function randomSeed(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function createNoiseTexture(size = 128, seed = 1) {
  if (typeof document === 'undefined') return null; 
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      const val = Math.floor(randomSeed(seed + x * 0.1 + y * 100) * 255);
      ctx.fillStyle = `rgba(255, 255, 255, ${val / 255})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

interface PlanetProps {
  category: Category;
  angle: number;
  isActive: boolean;
  onClick: () => void;
}

function Planet({ category, angle, isActive, onClick }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const surfaceRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);
  
  const seed = hashString(category.slug);
  const baseHue = Math.abs(seed % 360) / 360;
  
  const planetColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.7, 0.5), [baseHue]);
  const atmosphereColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.9, 0.6), [baseHue]);
  
  const cloudTexture = useMemo(() => createNoiseTexture(128, seed), [seed]);

  // Target positions
  const x = Math.sin(angle) * CAROUSEL_RADIUS;
  const z = Math.cos(angle) * CAROUSEL_RADIUS;

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smoothly interpolate position, scale, and opacity based on active state
    const targetScale = isActive ? 1.8 : 1.0;
    const currentScale = groupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.1);
    groupRef.current.scale.set(newScale, newScale, newScale);

    // Gently float active planet
    const floatY = isActive ? Math.sin(state.clock.elapsedTime * 2) * 0.2 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.1);

    // Rotate planet mesh
    if (surfaceRef.current) surfaceRef.current.rotation.y += delta * 0.2;
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.3;
      cloudsRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[x, 0, z]}>
      {/* Click Hitbox */}
      <mesh
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => { if(!isActive) document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { document.body.style.cursor = 'auto'; }}
      >
        <sphereGeometry args={[1.5, 16, 16]} />
      </mesh>

      {/* Surface */}
      <mesh ref={surfaceRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
          color={planetColor} 
          roughness={0.8}
          metalness={0.1}
          bumpMap={cloudTexture}
          bumpScale={0.03}
        />
      </mesh>

      {/* Clouds */}
      {cloudTexture && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[1.02, 32, 32]} />
          <meshStandardMaterial 
            map={cloudTexture}
            transparent 
            opacity={0.3} 
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            color="#ffffff"
          />
        </mesh>
      )}

      {/* Atmosphere Glow */}
      <mesh>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshBasicMaterial 
          color={atmosphereColor} 
          transparent 
          opacity={isActive ? 0.4 : 0.15} 
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Glass UI Panel (Only visible when active) */}
      <Html 
        position={[0, -1.8, 0]} 
        center 
        zIndexRange={[100, 0]}
        style={{
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: isActive ? 1 : 0,
          transform: isActive ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(-20px)',
          pointerEvents: isActive ? 'auto' : 'none',
        }}
      >
        <div 
          onClick={() => onClick()}
          className="flex flex-col items-center justify-center p-5 rounded-3xl bg-zinc-950/80 backdrop-blur-2xl border border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.15)] w-56 cursor-pointer group hover:bg-zinc-900/90 transition-colors"
        >
          <div className="w-16 h-16 mb-4 rounded-full flex items-center justify-center font-black text-xl text-white shadow-[0_0_20px_rgba(255,255,255,0.2)] border border-white/10 group-hover:scale-110 transition-transform duration-300"
               style={{ backgroundColor: `#${planetColor.getHexString()}` }}>
            {category.name.substring(0, 2).toUpperCase()}
          </div>
          
          <span className="text-white font-black text-lg text-center drop-shadow-md tracking-tight leading-tight mb-2">{category.name}</span>
          
          <div className="flex items-center gap-2 mt-1 px-3 py-1 rounded-full bg-white/10 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,1)]" />
            <span className="text-zinc-300 text-xs font-bold uppercase tracking-wider">{category.toolsCount} Nodes</span>
          </div>
        </div>
      </Html>
    </group>
  );
}

// --- AI Core ---
function AICore() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.2;
      coreRef.current.scale.setScalar(1 + Math.sin(time * 1.5) * 0.01);
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.03);
      (glowRef.current.material as THREE.Material).opacity = 0.4 + Math.sin(time * 3) * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[CORE_RADIUS, 64, 64]} />
        <meshStandardMaterial 
          color="#000000" 
          emissive="#ffffff"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      
      {/* Outer energy cage */}
      <mesh>
        <icosahedronGeometry args={[CORE_RADIUS * 1.1, 2]} />
        <meshBasicMaterial 
          color="#ffffff" 
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>
      
      <mesh ref={glowRef}>
        <sphereGeometry args={[CORE_RADIUS * 1.6, 32, 32]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.4} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false}
        />
      </mesh>

      <pointLight intensity={3} distance={50} color="#ffffff" decay={1.5} />
    </group>
  );
}

// --- Carousel Scene ---
function CarouselScene({ categories, activeIndex, onPlanetClick }: { categories: Category[], activeIndex: number, onPlanetClick: (slug: string) => void }) {
  const carouselGroup = useRef<THREE.Group>(null!);

  const angleStep = (Math.PI * 2) / categories.length;

  useFrame(() => {
    if (carouselGroup.current) {
      // The active index determines how much we rotate the entire carousel
      // so the active planet is always at angle 0 (which is z = CAROUSEL_RADIUS, x = 0).
      const targetRotation = -activeIndex * angleStep;
      
      // Smooth interpolation using lerp
      // We need to handle rotation wrapping smoothly, but for a simple lerp on a continuous value it works fine 
      // if we don't snap the index abruptly across the 0/length boundary, or if we do, we just lerp the rotation value directly.
      carouselGroup.current.rotation.y = THREE.MathUtils.lerp(
        carouselGroup.current.rotation.y,
        targetRotation,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} color="#111122" />
      <directionalLight position={[10, 20, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-10, -20, -10]} intensity={0.5} color="#4444ff" />

      {/* Very faint, minimal background stars */}
      <Stars radius={100} depth={50} count={1000} factor={3} saturation={0} fade speed={0.5} />

      <AICore />

      <group ref={carouselGroup}>
        {categories.map((cat, i) => {
          const angle = i * angleStep;
          return (
            <Planet 
              key={cat.slug} 
              category={cat} 
              angle={angle} 
              isActive={i === activeIndex}
              onClick={() => onPlanetClick(cat.slug)}
            />
          );
        })}
      </group>
    </>
  );
}

export default function CategoryGalaxy({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % categories.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + categories.length) % categories.length);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [categories.length]);

  // Swipe / Wheel state
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchStartX.current - touchEndX;

    if (deltaX > 50) next();
    if (deltaX < -50) prev();
    
    touchStartX.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaX > 20 || e.deltaY > 20) {
      next();
    } else if (e.deltaX < -20 || e.deltaY < -20) {
      prev();
    }
  };

  const handlePlanetClick = (slug: string) => {
    const index = categories.findIndex((c) => c.slug === slug);
    if (index === activeIndex) {
      // If clicking the active one, navigate
      router.push(`/category/${slug}`);
    } else {
      // Otherwise, rotate to it
      setActiveIndex(index);
    }
  };

  return (
    <div 
      className="w-full h-[600px] md:h-[800px] relative rounded-3xl overflow-hidden border border-white/5 bg-[#010103] shadow-[0_0_80px_rgba(0,0,0,0.6)] touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onWheel={(e) => {
        // Only prevent default on horizontal wheel to allow vertical page scroll
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
        }
        handleWheel(e);
      }}
    >
      {/* 
        Camera is positioned slightly elevated (y=4) and back (z=28).
        It looks slightly downwards towards the center.
        The front planet will be at z=12.
        The AI core is at z=0.
      */}
      <Canvas camera={{ position: [0, 5, 26], fov: 40 }} dpr={[1, 2]}>
        <React.Suspense fallback={null}>
          <CarouselScene 
            categories={categories} 
            activeIndex={activeIndex} 
            onPlanetClick={handlePlanetClick} 
          />
        </React.Suspense>
      </Canvas>
      
      {/* Minimal Gradient Fog Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#010103] via-transparent to-[#010103] opacity-60" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,1)] rounded-3xl" />
      
      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:scale-110 transition-all pointer-events-auto"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:scale-110 transition-all pointer-events-auto"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute top-6 left-6 md:top-8 md:left-8 pointer-events-none z-10">
        <h3 className="text-white font-black text-2xl tracking-tight flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,1)]" />
          AI ECOSYSTEM
        </h3>
        <p className="text-zinc-500 text-sm font-bold tracking-widest mt-1">CAROUSEL</p>
      </div>
      
      {/* Indicator Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-2 pointer-events-none">
        {categories.map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === activeIndex ? "w-6 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" : "w-1.5 bg-white/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}
