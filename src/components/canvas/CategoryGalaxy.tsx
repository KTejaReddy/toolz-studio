'use client';

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Constants
const CARD_WIDTH = 3.2;
const CARD_HEIGHT = 4.8;
const MAX_VISIBLE_DISTANCE = 3; 

// --- Helper: Generate deterministic pseudo-random numbers ---
function hashString(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

// --- Card Geometry Generators ---
function createCardShape(type: number, w: number, h: number) {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const cut = 0.4; // size of corner cuts

  // Start bottom left
  if (type === 0) {
    // Asymmetrical (Cut TL, BR)
    shape.moveTo(-hw, -hh + cut);
    shape.lineTo(-hw, hh - cut);
    shape.lineTo(-hw + cut, hh);
    shape.lineTo(hw, hh);
    shape.lineTo(hw, -hh + cut);
    shape.lineTo(hw - cut, -hh);
    shape.lineTo(-hw, -hh);
  } else if (type === 1) {
    // All 4 cut corners
    shape.moveTo(-hw + cut, -hh);
    shape.lineTo(-hw, -hh + cut);
    shape.lineTo(-hw, hh - cut);
    shape.lineTo(-hw + cut, hh);
    shape.lineTo(hw - cut, hh);
    shape.lineTo(hw, hh - cut);
    shape.lineTo(hw, -hh + cut);
    shape.lineTo(hw - cut, -hh);
  } else if (type === 2) {
    // Hex edge (pointed sides)
    shape.moveTo(-hw + cut, -hh);
    shape.lineTo(-hw, 0);
    shape.lineTo(-hw + cut, hh);
    shape.lineTo(hw - cut, hh);
    shape.lineTo(hw, 0);
    shape.lineTo(hw - cut, -hh);
  } else {
    // Standard slightly rounded rect equivalent (using small cuts for hard poly look)
    const r = 0.15;
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(-hw, -hh + r);
    shape.lineTo(-hw, hh - r);
    shape.lineTo(-hw + r, hh);
    shape.lineTo(hw - r, hh);
    shape.lineTo(hw, hh - r);
    shape.lineTo(hw, -hh + r);
    shape.lineTo(hw - r, -hh);
  }
  
  shape.closePath();
  return shape;
}

interface CardProps {
  category: Category;
  index: number;
  activeIndex: number;
  onClick: () => void;
}

function Card({ category, index, activeIndex, onClick }: CardProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  
  const seed = hashString(category.slug);
  const shapeType = seed % 4;
  const baseHue = Math.abs(seed % 360) / 360;
  
  const baseColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.7, 0.5), [baseHue]);
  const glowColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.9, 0.6), [baseHue]);

  const geometry = useMemo(() => {
    const shape = createCardShape(shapeType, CARD_WIDTH, CARD_HEIGHT);
    const extrudeSettings = {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center(); // Center the geometry geometry origin
    return geo;
  }, [shapeType]);

  // Determine visibility
  const diff = index - activeIndex;
  // Handle wraparound for infinite carousel feel? The prompt didn't strictly require infinite, but said "Neighbouring objects...".
  // Actually, standard Cover Flow is linear. Let's do linear cover flow.
  const isVisible = Math.abs(diff) <= MAX_VISIBLE_DISTANCE;

  useFrame((state) => {
    if (!groupRef.current || !isVisible) return;

    // Cover Flow Math
    // diff = index - activeIndex
    // if diff == 0, x = 0, z = 4, rotY = 0
    // if diff < 0, x = diff * 2.5 - 1.5, z = -Math.abs(diff)*0.5, rotY = 0.5
    // if diff > 0, x = diff * 2.5 + 1.5, z = -Math.abs(diff)*0.5, rotY = -0.5
    
    let targetX = 0;
    let targetZ = 0;
    let targetRotY = 0;
    let targetScale = 1.0;

    if (diff === 0) {
      targetX = 0;
      targetZ = 5;
      targetRotY = 0;
      targetScale = 1.25;
    } else {
      const sign = Math.sign(diff);
      const absDiff = Math.abs(diff);
      targetX = diff * 2.2 + (sign * 2.0);
      targetZ = -absDiff * 1.5;
      targetRotY = sign * -0.4; // tilt inward
      targetScale = 1.0 - (absDiff * 0.05); // slightly shrink further cards
    }

    // Apply Hover Lift & Tilt (Only for active card)
    if (diff === 0 && hovered) {
      targetZ += 0.5; // Lift towards camera
      const tiltX = (state.pointer.y * Math.PI) / 12;
      const tiltY = (state.pointer.x * Math.PI) / 12;
      // Lerp mesh rotation for tilt
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, tiltX, 0.1);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, tiltY, 0.1);
    } else {
      // Idle state
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, 0.1);
    }

    // Smooth position/scale lerp for cover flow transitions
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.08);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
    
    const currentScale = groupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.08);
    groupRef.current.scale.setScalar(newScale);
    
    // Animate glow intensity on active card
    const mat = meshRef.current.material as THREE.MeshPhysicalMaterial;
    if (mat) {
      const targetEmissive = (diff === 0) ? (hovered ? 0.8 : 0.4) : 0.05;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 0.1);
    }
  });

  return (
    <group ref={groupRef} visible={isVisible}>
      {/* Mesh and Materials */}
      <mesh 
        ref={meshRef} 
        geometry={geometry}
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
        <meshPhysicalMaterial 
          color="#050505"
          emissive={glowColor}
          emissiveIntensity={0.1}
          metalness={0.9}
          roughness={0.2}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.4}
          ior={1.5}
          thickness={0.2}
        />

        {/* Integrated HTML UI projected perfectly flat onto the card face */}
        <Html 
          position={[0, 0, 0.06]} // Just barely in front of the card surface
          transform 
          occlude="blending"
          style={{
            width: '320px', // Represents the physical width mapping
            height: '480px',
            pointerEvents: 'none',
          }}
        >
          <div className="w-full h-full flex flex-col items-center justify-between p-8 rounded-xl opacity-90 transition-opacity">
            {/* Top Right Label */}
            <div className="w-full flex justify-end">
              <div 
                className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white border rounded-full backdrop-blur-md shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                style={{ borderColor: `#${glowColor.getHexString()}`, backgroundColor: `#${glowColor.getHexString()}33` }}
              >
                Access
              </div>
            </div>

            {/* Center Logo & Name */}
            <div className="flex flex-col items-center justify-center -mt-8">
              <div 
                className="w-24 h-24 mb-6 rounded-2xl flex items-center justify-center font-black text-4xl text-white shadow-[0_0_30px_rgba(255,255,255,0.1)] border border-white/20 backdrop-blur-xl"
                style={{ backgroundColor: `#${baseColor.getHexString()}88` }}
              >
                {category.name.substring(0, 2).toUpperCase()}
              </div>
              <h3 className="text-white font-black text-2xl text-center tracking-tight leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {category.name}
              </h3>
            </div>

            {/* Bottom Tool Count */}
            <div className="w-full flex justify-center pb-2">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/50 border border-white/10 backdrop-blur-lg">
                <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,1)]" />
                <span className="text-zinc-200 text-xs font-black uppercase tracking-widest">{category.toolsCount} Nodes Active</span>
              </div>
            </div>
          </div>
        </Html>
      </mesh>
    </group>
  );
}

// --- Minimal Background ---
function BackgroundEnvironment() {
  return (
    <>
      <ambientLight intensity={1.5} color="#ffffff" />
      <directionalLight position={[0, 10, 20]} intensity={2.5} color="#ffffff" />
      <directionalLight position={[-20, -10, -10]} intensity={1} color="#aaccff" />
      <directionalLight position={[20, -10, -10]} intensity={1} color="#ffaacc" />
      
      {/* Dedicated spotlight for the center active card */}
      <spotLight 
        position={[0, 5, 15]} 
        target-position={[0, 0, 5]} 
        intensity={3} 
        angle={Math.PI / 6} 
        penumbra={1} 
        distance={30}
        color="#ffffff"
      />
    </>
  );
}

// --- Carousel Scene ---
function CarouselScene({ categories, activeIndex, onCardClick }: { categories: Category[], activeIndex: number, onCardClick: (slug: string) => void }) {
  return (
    <>
      <BackgroundEnvironment />

      {/* Cards container */}
      <group position={[0, 0, -2]}>
        {categories.map((cat, i) => (
          <Card 
            key={cat.slug} 
            category={cat} 
            index={i} 
            activeIndex={activeIndex}
            onClick={() => onCardClick(cat.slug)}
          />
        ))}
      </group>
    </>
  );
}

export default function CategoryGalaxy({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => Math.min(prev + 1, categories.length - 1));
  const prev = () => setActiveIndex((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const handleCardClick = (slug: string) => {
    const index = categories.findIndex((c) => c.slug === slug);
    if (index === activeIndex) {
      router.push(`/category/${slug}`);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div 
      className="w-full h-[600px] md:h-[750px] relative rounded-3xl overflow-hidden border border-white/5 bg-[#030305] shadow-[0_0_80px_rgba(0,0,0,0.8)] touch-pan-y select-none"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
        handleWheel(e);
      }}
    >
      {/* 
        Camera is positioned directly in front for a perfect Cover Flow presentation.
      */}
      <Canvas camera={{ position: [0, 0, 15], fov: 40 }} dpr={[1, 2]}>
        <React.Suspense fallback={null}>
          <CarouselScene 
            categories={categories} 
            activeIndex={activeIndex} 
            onCardClick={handleCardClick} 
          />
        </React.Suspense>
      </Canvas>
      
      {/* Luxury Vignette & Fog */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#030305] via-transparent to-transparent opacity-90" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,1)] rounded-3xl" />
      
      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center pointer-events-none z-10">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          disabled={activeIndex === 0}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)] disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center pointer-events-none z-10">
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          disabled={activeIndex === categories.length - 1}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)] disabled:opacity-30 disabled:pointer-events-none"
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
