'use client';

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Constants
const CAROUSEL_RADIUS = 18;
const BASE_PLANET_SIZE = 0.7;
const MAX_VISIBLE_DISTANCE = 3; // Center + 3 on each side = 7 max visible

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

function createNoiseTexture(size = 256, seed = 1) {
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
  isVisible: boolean;
  onClick: () => void;
}

function Planet({ category, angle, isActive, isVisible, onClick }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const surfaceRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  
  const seed = hashString(category.slug);
  const baseHue = Math.abs(seed % 360) / 360;
  
  const planetColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.6, 0.4), [baseHue]);
  const atmosphereColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.9, 0.6), [baseHue]);
  
  const cloudTexture = useMemo(() => createNoiseTexture(256, seed), [seed]);

  // Target positions in the circle
  const x = Math.sin(angle) * CAROUSEL_RADIUS;
  const z = Math.cos(angle) * CAROUSEL_RADIUS;

  useFrame((state, delta) => {
    if (!groupRef.current || !isVisible) return;

    // Scale logic
    const targetScale = isActive ? 1.15 : 1.0;
    const currentScale = groupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.1);
    groupRef.current.scale.set(newScale, newScale, newScale);

    // Gently float active planet
    const floatY = isActive ? Math.sin(state.clock.elapsedTime * 1.5) * 0.15 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.08);

    // Subtle rotation
    if (surfaceRef.current) surfaceRef.current.rotation.y += delta * 0.1;
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.15;
      cloudsRef.current.rotation.x += delta * 0.02;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[x, 0, z]} visible={isVisible}>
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
        <sphereGeometry args={[BASE_PLANET_SIZE * 1.5, 16, 16]} />
      </mesh>

      {/* Surface */}
      <mesh ref={surfaceRef}>
        <sphereGeometry args={[BASE_PLANET_SIZE, 64, 64]} />
        <meshStandardMaterial 
          color={planetColor} 
          roughness={0.7}
          metalness={0.3}
          bumpMap={cloudTexture}
          bumpScale={0.05}
        />
      </mesh>

      {/* Clouds */}
      {cloudTexture && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[BASE_PLANET_SIZE * 1.02, 32, 32]} />
          <meshStandardMaterial 
            map={cloudTexture}
            transparent 
            opacity={0.35} 
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            color="#ffffff"
          />
        </mesh>
      )}

      {/* Active Glowing Orbital Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[BASE_PLANET_SIZE * 1.5, 0.015, 16, 100]} />
        <meshBasicMaterial 
          color={atmosphereColor} 
          transparent 
          opacity={isActive ? 0.6 : 0} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[BASE_PLANET_SIZE * 1.5, 0.05, 16, 100]} />
        <meshBasicMaterial 
          color={atmosphereColor} 
          transparent 
          opacity={isActive ? 0.2 : 0} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh>
        <sphereGeometry args={[BASE_PLANET_SIZE * 1.15, 32, 32]} />
        <meshBasicMaterial 
          color={atmosphereColor} 
          transparent 
          opacity={isActive ? 0.3 : 0.1} 
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Compact Glass UI Panel */}
      <Html 
        position={[0, -BASE_PLANET_SIZE * 1.6, 0]} 
        center 
        zIndexRange={[100, 0]}
        style={{
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)', // Spring-like ease
          opacity: isActive ? 1 : 0,
          transform: isActive ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(-10px)',
          pointerEvents: isActive ? 'auto' : 'none',
        }}
      >
        <div 
          onClick={() => onClick()}
          className="flex items-center gap-4 px-4 py-3 rounded-full bg-zinc-950/70 backdrop-blur-xl border border-white/10 shadow-[0_10_40px_rgba(0,0,0,0.5)] cursor-pointer group hover:bg-zinc-900/80 transition-colors whitespace-nowrap"
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm text-white shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-white/5"
               style={{ backgroundColor: `#${planetColor.getHexString()}` }}>
            {category.name.substring(0, 2).toUpperCase()}
          </div>
          
          <div className="flex flex-col">
            <span className="text-white font-black text-sm tracking-tight">{category.name}</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_rgba(52,211,153,0.8)]" />
              <span className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider">{category.toolsCount} Nodes</span>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}

// --- Ethereal AI Core ---
function AICore() {
  const glowRef = useRef<THREE.Mesh>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  const particleData = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 2;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(time * 1.5) * 0.05);
      (glowRef.current.material as THREE.Material).opacity = 0.15 + Math.sin(time * 2) * 0.05;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.1;
      particlesRef.current.rotation.x = time * 0.05;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Soft Ethereal Core Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial 
          color="#aaccff" 
          transparent 
          opacity={0.15} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.05} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false}
        />
      </mesh>

      {/* Orbiting particles */}
      <points ref={particlesRef} geometry={particleData}>
        <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
      
      {/* Dim core light */}
      <pointLight intensity={0.5} distance={30} color="#aaccff" decay={2} />
    </group>
  );
}

// --- Carousel Scene ---
function CarouselScene({ categories, activeIndex, onPlanetClick }: { categories: Category[], activeIndex: number, onPlanetClick: (slug: string) => void }) {
  const carouselGroup = useRef<THREE.Group>(null!);
  const angleStep = (Math.PI * 2) / categories.length;

  useFrame(() => {
    if (carouselGroup.current) {
      const targetRotation = -activeIndex * angleStep;
      
      // Use spherical interpolation for perfect wrap-around (if we implemented a quaternion), 
      // but since we don't snap activeIndex around 0->length instantly, simple lerp on continuous Y is very smooth.
      carouselGroup.current.rotation.y = THREE.MathUtils.lerp(
        carouselGroup.current.rotation.y,
        targetRotation,
        0.05 // Heavier, more luxurious momentum
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.1} color="#050510" />
      <directionalLight position={[10, 20, 10]} intensity={1.0} color="#ffffff" />
      
      {/* Subtle spotlight focusing solely on the active (front) planet */}
      <spotLight 
        position={[0, 5, CAROUSEL_RADIUS + 5]} 
        target-position={[0, 0, CAROUSEL_RADIUS]} 
        intensity={2.5} 
        angle={Math.PI / 8} 
        penumbra={1} 
        distance={20}
        decay={1.5}
        color="#ffffff"
      />

      {/* Faint luxury background */}
      <Stars radius={100} depth={50} count={800} factor={2} saturation={0} fade speed={0.2} />

      <AICore />

      <group ref={carouselGroup}>
        {categories.map((cat, i) => {
          const angle = i * angleStep;
          
          // Calculate shortest distance in the ring to determine visibility
          let dist = Math.abs(i - activeIndex);
          dist = Math.min(dist, categories.length - dist);
          const isVisible = dist <= MAX_VISIBLE_DISTANCE;

          return (
            <Planet 
              key={cat.slug} 
              category={cat} 
              angle={angle} 
              isActive={i === activeIndex}
              isVisible={isVisible}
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

  // Touch / Drag swipe
  const touchStartX = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - e.clientX;
    
    // threshold for swipe
    if (deltaX > 40) next();
    if (deltaX < -40) prev();
    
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
      router.push(`/category/${slug}`);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div 
      className="w-full h-[600px] md:h-[800px] relative rounded-3xl overflow-hidden border border-white/5 bg-[#000000] shadow-[0_0_80px_rgba(0,0,0,0.8)] touch-pan-y select-none"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
        }
        handleWheel(e);
      }}
    >
      {/* 
        Camera zoomed out to z=35.
        Wider FOV for cinematic feel.
      */}
      <Canvas camera={{ position: [0, 6, 35], fov: 45 }} dpr={[1, 2]}>
        <React.Suspense fallback={null}>
          <CarouselScene 
            categories={categories} 
            activeIndex={activeIndex} 
            onPlanetClick={handlePlanetClick} 
          />
        </React.Suspense>
      </Canvas>
      
      {/* Luxury Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.8)_100%)]" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,1)] rounded-3xl" />
      
      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      
      {/* Elegant minimalist header */}
      <div className="absolute top-8 left-8 pointer-events-none z-10 flex items-center gap-3 opacity-60">
        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
        <p className="text-white text-xs font-bold tracking-[0.2em] uppercase">Sector Showcase</p>
      </div>
    </div>
  );
}
