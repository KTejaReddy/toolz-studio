'use client';

import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, MeshReflectorMaterial, Stars, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Constants
const CARD_WIDTH = 3.6;
const CARD_HEIGHT = 5.4;
const CARD_RADIUS = 0.4;
const MAX_VISIBLE_DISTANCE = 2; // Center + 2 left + 2 right = 5 visible

// --- Exact Color Mapping ---
function getCategoryColor(name: string) {
  const n = name.toLowerCase();
  if (n.includes('general')) return '#00d4ff'; // Electric Blue
  if (n.includes('coding') || n.includes('code')) return '#b533ff'; // Purple
  if (n.includes('study') || n.includes('learn')) return '#10b981'; // Emerald
  if (n.includes('writ')) return '#f97316'; // Orange
  if (n.includes('image') || n.includes('art')) return '#ff33aa'; // Pink
  if (n.includes('video')) return '#ef4444'; // Red
  if (n.includes('voice') || n.includes('audio')) return '#06b6d4'; // Cyan
  if (n.includes('automat')) return '#fbbf24'; // Gold
  if (n.includes('research') || n.includes('pdf')) return '#14b8a6'; // Teal
  if (n.includes('web') || n.includes('site')) return '#6366f1'; // Indigo
  if (n.includes('career') || n.includes('job')) return '#22c55e'; // Green
  
  // Deterministic fallback based on length
  const fallbacks = ['#00d4ff', '#b533ff', '#ff33aa', '#f97316', '#10b981'];
  return fallbacks[name.length % fallbacks.length];
}

function createRoundedRectShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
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
  
  const neonColor = useMemo(() => new THREE.Color(getCategoryColor(category.name)), [category.name]);

  const geometry = useMemo(() => {
    const shape = createRoundedRectShape(CARD_WIDTH, CARD_HEIGHT, CARD_RADIUS);
    const extrudeSettings = {
      depth: 0.15,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center(); 
    return geo;
  }, []);

  const diff = index - activeIndex;
  const isVisible = Math.abs(diff) <= MAX_VISIBLE_DISTANCE;

  useFrame((state) => {
    if (!groupRef.current || !isVisible) return;

    let targetX = 0;
    let targetZ = 0;
    let targetRotY = 0;
    let targetScale = 1.0;

    if (diff === 0) {
      targetX = 0;
      targetZ = 4;
      targetRotY = 0;
      targetScale = 1.15;
    } else {
      const sign = Math.sign(diff);
      const absDiff = Math.abs(diff);
      // Beautiful layered spacing
      targetX = diff * 3.0 + (sign * 0.5);
      targetZ = -absDiff * 2.5;
      targetRotY = sign * -0.25; 
      targetScale = 1.0 - (absDiff * 0.1); 
    }

    const targetY = diff === 0 ? Math.sin(state.clock.elapsedTime * 2) * 0.15 : 0;

    // Hover Lift & Tilt (Only active card)
    if (diff === 0 && hovered) {
      targetZ += 0.5;
      const tiltX = (state.pointer.y * Math.PI) / 10;
      const tiltY = (state.pointer.x * Math.PI) / 10;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, tiltX, 0.1);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, tiltY, 0.1);
    } else {
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, 0.1);
    }

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.08);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.08);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
    
    const currentScale = groupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.08);
    groupRef.current.scale.setScalar(newScale);
  });

  return (
    <group ref={groupRef} visible={isVisible}>
      <mesh 
        ref={meshRef} 
        geometry={geometry}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        {/* Luxury Glass Material */}
        <meshPhysicalMaterial 
          color="#050505"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.5}
          ior={1.5}
          thickness={0.5}
          envMapIntensity={2}
        />
        
        {/* Neon Edge Glow */}
        <Edges scale={1.01} threshold={15} color={neonColor} />

        {/* Embedded UI Projection */}
        <Html 
          position={[0, 0, 0.1]} 
          transform 
          occlude="blending"
          style={{ width: '360px', height: '540px', pointerEvents: 'none' }}
        >
          <div className="w-full h-full flex flex-col items-center justify-between p-10 rounded-[2.5rem] bg-gradient-to-b from-white/5 to-transparent border border-white/10 shadow-[inset_0_0_80px_rgba(255,255,255,0.02)] backdrop-blur-sm transition-all duration-500"
               style={{ 
                 boxShadow: diff === 0 ? `inset 0 0 100px ${neonColor.getHexString()}15` : 'none',
                 borderColor: diff === 0 ? `#${neonColor.getHexString()}55` : 'rgba(255,255,255,0.1)'
               }}>
            
            {/* Center Logo in glowing Hexagon */}
            <div className="flex-1 flex flex-col items-center justify-center -mt-6">
              <div 
                className="w-32 h-32 mb-8 flex items-center justify-center font-black text-5xl text-white backdrop-blur-2xl transition-all duration-500 relative"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', // Hexagon shape
                  backgroundColor: `#${neonColor.getHexString()}44`,
                  boxShadow: diff === 0 ? `0 0 50px #${neonColor.getHexString()}88` : 'none'
                }}
              >
                {/* Inner Hexagon for border effect */}
                <div 
                  className="absolute inset-1 flex items-center justify-center"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    backgroundColor: '#0a0a0c'
                  }}
                >
                  <span style={{ textShadow: `0 0 20px #${neonColor.getHexString()}` }}>
                    {category.name.substring(0, 2).toUpperCase()}
                  </span>
                </div>
              </div>

              <h3 className="text-white font-black text-3xl text-center tracking-tight leading-tight drop-shadow-2xl">
                {category.name}
              </h3>
            </div>

            {/* Bottom Tool Count Badge */}
            <div className="w-full flex justify-center pb-2">
              <div 
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border backdrop-blur-xl transition-all duration-500"
                style={{ 
                  backgroundColor: `#${neonColor.getHexString()}15`,
                  borderColor: `#${neonColor.getHexString()}44`
                }}
              >
                <span className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: `#${neonColor.getHexString()}` }} />
                <span className="text-white text-xs font-bold uppercase tracking-widest">{category.toolsCount} Tools</span>
              </div>
            </div>
          </div>
        </Html>
      </mesh>
    </group>
  );
}

// --- Glowing Center Pedestal ---
function CenterPedestal({ activeCategory }: { activeCategory: Category }) {
  const neonColor = useMemo(() => new THREE.Color(getCategoryColor(activeCategory.name)), [activeCategory.name]);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group position={[0, -3.2, 4]}>
      {/* Base disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 0.1, 64]} />
        <meshStandardMaterial color="#050505" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Glowing ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[2.0, 2.2, 64]} />
        <meshBasicMaterial color={neonColor} transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Point light to cast color on the floor */}
      <pointLight position={[0, 1, 0]} color={neonColor} intensity={2} distance={10} decay={2} />
    </group>
  );
}

// --- Environment & Floor ---
function BackgroundEnvironment() {
  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight position={[0, 10, 10]} intensity={2.0} color="#ffffff" />
      <directionalLight position={[-10, 0, -10]} intensity={1.5} color="#4455aa" />
      
      <Stars radius={50} depth={20} count={1000} factor={3} saturation={1} fade speed={0.5} />

      {/* Highly Polished Reflective Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, 0]}>
        <planeGeometry args={[100, 100]} />
        <MeshReflectorMaterial
          blur={[400, 100]} // Blur ground reflections (width, height)
          resolution={512}
          mixBlur={1} // How much blur mixes with surface roughness (default = 1)
          mixStrength={40} // Strength of the reflections
          roughness={0.2}
          depthScale={1.2} // Scale the depth factor (0 = no depth, default = 0)
          minDepthThreshold={0.4} // Lower edge for the depthTexture interpolation (default = 0)
          maxDepthThreshold={1.4} // Upper edge for the depthTexture interpolation (default = 0)
          color="#050505"
          metalness={0.8}
          mirror={1}
        />
      </mesh>
    </>
  );
}

// --- Carousel Scene ---
function CarouselScene({ categories, activeIndex, onCardClick }: { categories: Category[], activeIndex: number, onCardClick: (slug: string) => void }) {
  return (
    <>
      <BackgroundEnvironment />
      <CenterPedestal activeCategory={categories[activeIndex]} />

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

  const handlePointerDown = (e: React.PointerEvent) => { touchStartX.current = e.clientX; };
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
    if (index === activeIndex) router.push(`/category/${slug}`);
    else setActiveIndex(index);
  };

  return (
    <div 
      className="w-full h-[650px] md:h-[850px] relative rounded-[3rem] overflow-hidden border border-white/5 bg-[#030305] shadow-[0_0_100px_rgba(0,0,0,0.9)] touch-pan-y select-none"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
        handleWheel(e);
      }}
    >
      <Canvas camera={{ position: [0, 1, 16], fov: 40 }} dpr={[1, 2]}>
        <React.Suspense fallback={null}>
          <CarouselScene categories={categories} activeIndex={activeIndex} onCardClick={handleCardClick} />
        </React.Suspense>
      </Canvas>
      
      {/* Premium Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#030305] via-transparent to-transparent opacity-80" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,1)] rounded-[3rem]" />
      
      {/* Premium Circular Glass Navigation Buttons */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center pointer-events-none z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          disabled={activeIndex === 0}
          className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 pointer-events-auto shadow-[0_0_30px_rgba(0,0,0,0.5)] disabled:opacity-30 disabled:pointer-events-none hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center pointer-events-none z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          disabled={activeIndex === categories.length - 1}
          className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 pointer-events-auto shadow-[0_0_30px_rgba(0,0,0,0.5)] disabled:opacity-30 disabled:pointer-events-none hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
