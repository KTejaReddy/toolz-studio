'use client';

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Constants
const CAROUSEL_RADIUS = 18;
const MAX_VISIBLE_DISTANCE = 3; 

// --- Helper: Generate deterministic pseudo-random numbers ---
function hashString(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

// --- Geometry Generators ---
function getArtifactGeometry(shapeIndex: number) {
  switch (shapeIndex) {
    case 0: return <boxGeometry args={[1.8, 1.8, 0.4]} />; // Floating Panel
    case 1: return <cylinderGeometry args={[1.2, 1.2, 1.5, 6]} />; // Hex Prism
    case 2: return <octahedronGeometry args={[1.5, 0]} />; // Diamond/Crystal
    case 3: return <boxGeometry args={[1.4, 1.4, 1.4]} />; // Glass Cube
    case 4: return <cylinderGeometry args={[1.3, 1.3, 1.5, 3]} />; // Triangle Prism
    case 5: return <dodecahedronGeometry args={[1.4, 0]} />; // Dodecahedron
    case 6: return <cylinderGeometry args={[1.4, 1.4, 0.5, 32]} />; // Glass Disc
    default: return <boxGeometry args={[1.6, 2, 0.2]} />; // Default Slab
  }
}

interface ArtifactProps {
  category: Category;
  angle: number;
  isActive: boolean;
  isVisible: boolean;
  onClick: () => void;
}

function Artifact({ category, angle, isActive, isVisible, onClick }: ArtifactProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);
  const innerMeshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  
  const seed = hashString(category.slug);
  const shapeIndex = seed % 7;
  const baseHue = Math.abs(seed % 360) / 360;
  
  const baseColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.8, 0.5), [baseHue]);
  const glowColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.9, 0.6), [baseHue]);

  const x = Math.sin(angle) * CAROUSEL_RADIUS;
  const z = Math.cos(angle) * CAROUSEL_RADIUS;

  useFrame((state, delta) => {
    if (!groupRef.current || !isVisible) return;

    // Scale logic
    const targetScale = isActive ? 1.2 : 1.0;
    const currentScale = groupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.1);
    groupRef.current.scale.setScalar(newScale);

    // Gently float active artifact
    const floatY = isActive ? Math.sin(state.clock.elapsedTime * 2) * 0.2 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.08);

    // Hover parallax & Rotation
    if (meshRef.current && innerMeshRef.current) {
      if (hovered && isActive) {
        // Mouse follow tilt
        const targetRotX = (state.pointer.y * Math.PI) / 8;
        const targetRotY = (state.pointer.x * Math.PI) / 8;
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 0.1);
      } else {
        // Idle slow rotation
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1);
        meshRef.current.rotation.y += delta * 0.1;
      }
      
      innerMeshRef.current.rotation.copy(meshRef.current.rotation);
      // Inner mesh spins slightly faster for complex refraction
      innerMeshRef.current.rotation.y += delta * 0.2;
      innerMeshRef.current.rotation.z += delta * 0.1;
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
        onPointerOver={(e) => { 
          e.stopPropagation();
          setHovered(true); 
          document.body.style.cursor = 'pointer'; 
        }}
        onPointerOut={(e) => { 
          e.stopPropagation();
          setHovered(false); 
          document.body.style.cursor = 'auto'; 
        }}
      >
        <sphereGeometry args={[2.5, 16, 16]} />
      </mesh>

      {/* Main Glass Artifact */}
      <mesh ref={meshRef}>
        {getArtifactGeometry(shapeIndex)}
        <meshPhysicalMaterial 
          color={baseColor}
          transmission={1} 
          opacity={1}
          metalness={0.1}
          roughness={0.1}
          ior={1.5}
          thickness={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2}
          emissive={glowColor}
          emissiveIntensity={isActive ? (hovered ? 0.3 : 0.1) : 0}
        />
      </mesh>

      {/* Inner Holographic Core (adds complex reflections) */}
      <mesh ref={innerMeshRef} scale={0.6}>
        {getArtifactGeometry((shapeIndex + 1) % 7)}
        <meshBasicMaterial 
          color={glowColor} 
          wireframe 
          transparent 
          opacity={isActive ? 0.3 : 0.1} 
          blending={THREE.AdditiveBlending} 
        />
      </mesh>

      {/* Integrated HTML Label Projected strictly on the front face */}
      {/* 
        By pushing it slightly forward (+1.5 on Z relative to group) 
        and using transform, it feels integrated into the glass surface 
        or hovering just in front of it in true 3D space. 
      */}
      <Html 
        position={[0, 0, 1.2]} 
        transform 
        occlude="blending"
        style={{
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          opacity: isActive ? (hovered ? 1 : 0.8) : 0,
          pointerEvents: 'none',
        }}
      >
        <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] w-40 transform-gpu">
          <div 
            className="w-16 h-16 mb-3 rounded-xl flex items-center justify-center font-black text-2xl text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/20"
            style={{ backgroundColor: `#${baseColor.getHexString()}` }}
          >
            {category.name.substring(0, 2).toUpperCase()}
          </div>
          
          <span className="text-white font-bold text-sm text-center tracking-tight leading-tight mb-2 drop-shadow-md">{category.name}</span>
          
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/10 border border-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_rgba(52,211,153,0.8)]" />
            <span className="text-zinc-300 text-[10px] font-black uppercase tracking-widest">{category.toolsCount}</span>
          </div>
        </div>
      </Html>
    </group>
  );
}

// --- Minimal Background ---
function BackgroundEnvironment() {
  const fogRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (fogRef.current) {
      fogRef.current.position.y = Math.sin(time * 0.5) * 2 - 10;
      fogRef.current.rotation.x = -Math.PI / 2 + Math.sin(time * 0.2) * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight position={[10, 20, 10]} intensity={2} color="#ffffff" />
      <directionalLight position={[-10, -10, -10]} intensity={1} color="#aaccff" />
      <directionalLight position={[0, 0, 15]} intensity={1.5} color="#ffffff" />

      {/* Soft Aurora / Ground Fog */}
      <mesh ref={fogRef} position={[0, -10, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial 
          color="#111122" 
          transparent 
          opacity={0.3} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

// --- Carousel Scene ---
function CarouselScene({ categories, activeIndex, onArtifactClick }: { categories: Category[], activeIndex: number, onArtifactClick: (slug: string) => void }) {
  const carouselGroup = useRef<THREE.Group>(null!);
  const angleStep = (Math.PI * 2) / categories.length;

  useFrame(() => {
    if (carouselGroup.current) {
      const targetRotation = -activeIndex * angleStep;
      carouselGroup.current.rotation.y = THREE.MathUtils.lerp(
        carouselGroup.current.rotation.y,
        targetRotation,
        0.05
      );
    }
  });

  return (
    <>
      <BackgroundEnvironment />

      <group ref={carouselGroup}>
        {categories.map((cat, i) => {
          const angle = i * angleStep;
          let dist = Math.abs(i - activeIndex);
          dist = Math.min(dist, categories.length - dist);
          const isVisible = dist <= MAX_VISIBLE_DISTANCE;

          return (
            <Artifact 
              key={cat.slug} 
              category={cat} 
              angle={angle} 
              isActive={i === activeIndex}
              isVisible={isVisible}
              onClick={() => onArtifactClick(cat.slug)}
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [categories.length]);

  const touchStartX = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - e.clientX;
    if (deltaX > 40) next();
    if (deltaX < -40) prev();
    touchStartX.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaX > 20 || e.deltaY > 20) next();
    else if (e.deltaX < -20 || e.deltaY < -20) prev();
  };

  const handleArtifactClick = (slug: string) => {
    const index = categories.findIndex((c) => c.slug === slug);
    if (index === activeIndex) {
      router.push(`/category/${slug}`);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div 
      className="w-full h-[600px] md:h-[800px] relative rounded-3xl overflow-hidden border border-white/5 bg-[#010103] shadow-[0_0_80px_rgba(0,0,0,0.8)] touch-pan-y select-none"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
        handleWheel(e);
      }}
    >
      {/* 
        Camera is slightly elevated to give a great view of the 3D artifacts.
      */}
      <Canvas camera={{ position: [0, 2, 28], fov: 45 }} dpr={[1, 2]}>
        <React.Suspense fallback={null}>
          <CarouselScene 
            categories={categories} 
            activeIndex={activeIndex} 
            onArtifactClick={handleArtifactClick} 
          />
        </React.Suspense>
      </Canvas>
      
      {/* Luxury Vignette & Fog */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#010103] via-transparent to-transparent opacity-80" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,1)] rounded-3xl" />
      
      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center pointer-events-none z-10">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center pointer-events-none z-10">
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      
      {/* Elegant minimalist header */}
      <div className="absolute top-8 left-8 pointer-events-none z-20 flex items-center gap-3 opacity-80">
        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
        <p className="text-white text-xs font-bold tracking-[0.2em] uppercase">Modules Base</p>
      </div>
    </div>
  );
}
