'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';

// Constants
const CORE_RADIUS = 2.5;

// --- Helper: Generate deterministic pseudo-random numbers based on slug ---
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

// --- Procedural Textures ---
// Generate a simple noise texture for clouds/surface
function createNoiseTexture(size = 256, seed = 1) {
  if (typeof document === 'undefined') return null; // SSR check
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
  radius: number;
  angle: number;
  speed: number;
  size: number;
  hasRings: boolean;
  orbitIndex: number;
  focusedPlanet: string | null;
  setFocusedPlanet: (slug: string | null) => void;
}

function Planet({ category, radius, angle, speed, size, hasRings, orbitIndex, focusedPlanet, setFocusedPlanet }: PlanetProps) {
  const router = useRouter();
  const groupRef = useRef<THREE.Group>(null!);
  const surfaceRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  
  const [hovered, setHovered] = useState(false);

  const isFocused = focusedPlanet === category.slug;
  const isAnyFocused = focusedPlanet !== null;

  // Generate deterministic planet traits
  const seed = hashString(category.slug);
  const baseHue = Math.abs(seed % 360) / 360;
  
  const planetColor = useMemo(() => new THREE.Color().setHSL(baseHue, 0.8, 0.5), [baseHue]);
  const atmosphereColor = useMemo(() => new THREE.Color().setHSL((baseHue + 0.1) % 1, 0.9, 0.6), [baseHue]);
  
  // Current orbit angle state
  const orbitAngle = useRef(angle);

  // Cloud texture
  const cloudTexture = useMemo(() => createNoiseTexture(128, seed), [seed]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // 1. Orbit Logic
    // Pause orbit if hovered or focused
    if (!hovered && !isFocused) {
      // Slow down other planets heavily if something is focused
      const currentSpeed = isAnyFocused ? speed * 0.1 : speed;
      orbitAngle.current += currentSpeed * delta;
    }
    
    // Target position calculation
    const targetX = Math.cos(orbitAngle.current) * radius;
    const targetZ = Math.sin(orbitAngle.current) * radius;
    let targetY = Math.sin(orbitAngle.current * 2 + seed) * (1 + orbitIndex * 0.5); // orbital inclination
    
    // If hovered but not focused, lift slightly towards camera
    if (hovered && !isFocused) {
      targetY += 1.5;
    }

    // Smooth position update
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.1);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.1);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1);

    // 2. Rotation Logic
    if (surfaceRef.current) surfaceRef.current.rotation.y += delta * 0.2;
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.25;
      cloudsRef.current.rotation.x += delta * 0.05;
    }
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.1;

    // 3. Hover Scale
    const targetScale = hovered ? 1.2 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <group ref={groupRef}>
      {/* Interaction Hitbox (slightly larger than planet) */}
      <mesh
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          setFocusedPlanet(category.slug);
          // Wait for camera to fly in, then route
          setTimeout(() => {
            router.push(`/category/${category.slug}`);
          }, 1500);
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
        <sphereGeometry args={[size * 1.5, 16, 16]} />
      </mesh>

      {/* Surface */}
      <mesh ref={surfaceRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial 
          color={planetColor} 
          roughness={0.7}
          metalness={0.2}
          bumpMap={cloudTexture}
          bumpScale={0.02}
        />
      </mesh>

      {/* Clouds */}
      {cloudTexture && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[size * 1.02, 32, 32]} />
          <meshStandardMaterial 
            map={cloudTexture}
            transparent 
            opacity={0.4} 
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            color="#ffffff"
          />
        </mesh>
      )}

      {/* Atmosphere Glow */}
      <mesh>
        <sphereGeometry args={[size * 1.15, 32, 32]} />
        <meshBasicMaterial 
          color={atmosphereColor} 
          transparent 
          opacity={hovered ? 0.3 : 0.15} 
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Rings */}
      {hasRings && (
        <mesh ref={ringRef} rotation={[-Math.PI / 2 + 0.3, 0, 0]}>
          <ringGeometry args={[size * 1.4, size * 2.2, 64]} />
          <meshStandardMaterial 
            color={atmosphereColor} 
            transparent 
            opacity={0.6} 
            side={THREE.DoubleSide}
            roughness={0.8}
            metalness={0.2}
          />
        </mesh>
      )}

      {/* Floating Glass UI Panel */}
      <Html 
        position={[0, size * 1.8, 0]} 
        center 
        zIndexRange={[100, 0]}
        style={{
          transition: 'all 0.3s ease',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(10px)',
          pointerEvents: 'none'
        }}
      >
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)] w-48">
          <div 
            className="w-12 h-12 mb-3 rounded-full flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            style={{ backgroundColor: `#${planetColor.getHexString()}` }}
          >
            {category.name.substring(0, 2).toUpperCase()}
          </div>
          
          <span className="text-white font-black text-sm text-center drop-shadow-md tracking-tight leading-tight mb-1">{category.name}</span>
          <div className="flex items-center gap-1.5 mt-2 px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_rgba(52,211,153,1)]" />
            <span className="text-zinc-300 text-[10px] font-bold uppercase tracking-wider">{category.toolsCount} Nodes</span>
          </div>
        </div>
      </Html>
    </group>
  );
}

// --- Orbital Ring ---
function OrbitRing({ radius, isHovered }: { radius: number, isHovered: boolean }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius]);

  return (
    <Line
      points={points}
      color="white"
      opacity={isHovered ? 0.3 : 0.05}
      transparent
      lineWidth={isHovered ? 2 : 1}
    />
  );
}

// --- AI Core ---
function AICore() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.5;
      coreRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.02);
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.05);
      (glowRef.current.material as THREE.Material).opacity = 0.3 + Math.sin(time * 5) * 0.1;
    }
  });

  return (
    <group>
      {/* Physical Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[CORE_RADIUS, 2]} />
        <meshStandardMaterial 
          color="#000000" 
          emissive="#ffffff"
          emissiveIntensity={0.2}
          wireframe
        />
      </mesh>
      
      {/* Intense Core Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[CORE_RADIUS * 1.5, 32, 32]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false}
        />
      </mesh>

      {/* Point Light to cast light on planets */}
      <pointLight position={[0, 0, 0]} intensity={4} distance={100} color="#ffffff" decay={1.5} />
    </group>
  );
}

// --- Camera Controller ---
function CameraController({ focusedPlanet }: { focusedPlanet: string | null }) {
  const { camera } = useThree();

  useFrame((state) => {
    if (focusedPlanet) {
      // Find the focused planet's position. This is a bit tricky because the planet computes its own position.
      // For a flawless AAA experience, we can approximate the zoom towards the center for now, or just push the camera down.
      // We will simply zoom the camera dramatically forward.
      const targetPos = new THREE.Vector3(0, 2, 8); // Zooming right into the galaxy
      camera.position.lerp(targetPos, 0.02);
    } else {
      // Idle slow pan
      const time = state.clock.getElapsedTime();
      const panX = Math.sin(time * 0.1) * 5;
      const panZ = 30 + Math.cos(time * 0.1) * 5;
      
      camera.position.lerp(new THREE.Vector3(panX, 15, panZ), 0.05);
      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}

export function CategoryGalaxyScene({ categories }: { categories: Category[] }) {
  const galaxyRef = useRef<THREE.Group>(null!);
  const [focusedPlanet, setFocusedPlanet] = useState<string | null>(null);

  // Distribute categories into 4 complex orbits
  const planetsData = useMemo(() => {
    const orbits = [
      { radius: 8, count: 4, speed: 0.15 },
      { radius: 13, count: 5, speed: 0.1 },
      { radius: 18, count: 6, speed: 0.08 },
      { radius: 24, count: 5, speed: 0.05 },
    ];
    
    let categoryIndex = 0;
    const result = [];

    for (let orbitIdx = 0; orbitIdx < orbits.length; orbitIdx++) {
      const orbit = orbits[orbitIdx];
      for (let i = 0; i < orbit.count; i++) {
        if (categoryIndex >= categories.length) break;
        
        const cat = categories[categoryIndex];
        const seed = hashString(cat.slug);
        
        result.push({
          category: cat,
          radius: orbit.radius,
          angle: (i / orbit.count) * Math.PI * 2 + (seed % 10), // add random starting phase
          speed: orbit.speed * (seed % 2 === 0 ? 1 : -1), // some orbit backwards
          size: 0.8 + (seed % 10) / 10, // sizes between 0.8 and 1.7
          hasRings: seed % 4 === 0, // 25% chance of rings
          orbitIndex: orbitIdx
        });
        
        categoryIndex++;
      }
    }
    return result;
  }, [categories]);

  useFrame((state) => {
    if (galaxyRef.current && !focusedPlanet) {
      // Entire galaxy rotates very slowly
      galaxyRef.current.rotation.y = state.clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <>
      <CameraController focusedPlanet={focusedPlanet} />
      
      {/* Lighting setup */}
      <ambientLight intensity={0.1} color="#222244" />
      <directionalLight position={[20, 30, 20]} intensity={1.5} color="#ffffff" castShadow />
      <directionalLight position={[-20, -30, -20]} intensity={0.5} color="#8888ff" />

      {/* Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <group ref={galaxyRef}>
        <AICore />

        {/* Dynamic Orbits */}
        {[8, 13, 18, 24].map((radius) => (
          <OrbitRing key={radius} radius={radius} isHovered={false} />
        ))}

        {/* Planets */}
        {planetsData.map((p) => (
          <Planet 
            key={p.category.slug} 
            {...p} 
            focusedPlanet={focusedPlanet} 
            setFocusedPlanet={setFocusedPlanet} 
          />
        ))}
      </group>
    </>
  );
}

export default function CategoryGalaxy({ categories }: { categories: Category[] }) {
  return (
    <div className="w-full h-[800px] relative rounded-3xl overflow-hidden border border-white/10 bg-[#030308] shadow-[0_0_100px_rgba(0,0,0,0.8)]">
      <Canvas camera={{ position: [0, 15, 30], fov: 45 }} dpr={[1, 2]}>
        <React.Suspense fallback={null}>
          <CategoryGalaxyScene categories={categories} />
        </React.Suspense>
      </Canvas>
      
      {/* Vignette Overlay to blend with website */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,1)] rounded-3xl" />
      
      <div className="absolute top-6 left-6 pointer-events-none z-10">
        <h3 className="text-white font-black text-2xl tracking-tight flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,1)]" />
          AI ECOSYSTEM
        </h3>
        <p className="text-zinc-400 text-sm font-semibold mt-1">REAL-TIME SECTOR MAP</p>
      </div>
    </div>
  );
}
