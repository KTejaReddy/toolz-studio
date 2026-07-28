'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';

interface PlanetProps {
  category: Category;
  radius: number;
  angle: number;
  speed: number;
}

function Planet({ category, radius, angle, speed }: PlanetProps) {
  const router = useRouter();
  const meshRef = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  
  // To avoid complex tailwind-to-hex parsing, we can generate a deterministic color based on the slug.
  const planetColor = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < category.slug.length; i++) {
      hash = category.slug.charCodeAt(i) + ((hash << 5) - hash);
    }
    const color = new THREE.Color();
    color.setHSL(Math.abs(hash % 360) / 360, 0.8, 0.6);
    return color;
  }, [category.slug]);

  // Orbit animation
  useFrame((state) => {
    if (groupRef.current) {
      // Calculate new position based on time and speed
      const t = state.clock.getElapsedTime() * speed + angle;
      groupRef.current.position.x = Math.cos(t) * radius;
      groupRef.current.position.z = Math.sin(t) * radius;
      
      // Rotate the planet itself
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.01;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Planet Mesh */}
      <mesh
        ref={meshRef}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={() => {
          document.body.style.cursor = 'auto';
          router.push(`/category/${category.slug}`);
        }}
      >
        <sphereGeometry args={[hovered ? 0.7 : 0.5, 32, 32]} />
        <meshStandardMaterial 
          color={planetColor} 
          emissive={planetColor}
          emissiveIntensity={hovered ? 0.6 : 0.2}
          roughness={0.4}
        />
      </mesh>

      {/* HTML Label on Hover */}
      {hovered && (
        <Html center distanceFactor={15} zIndexRange={[100, 0]}>
          <div className="pointer-events-none whitespace-nowrap">
            <div className="px-4 py-2 rounded-xl bg-zinc-950/90 border border-white/20 shadow-2xl flex flex-col items-center justify-center translate-y-[-140%]">
              <span className="text-white font-bold text-sm drop-shadow-md">{category.name}</span>
              <span className="text-zinc-400 text-xs font-semibold">{category.toolsCount} Nodes</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function OrbitRing({ radius }: { radius: number }) {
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
      opacity={0.1}
      transparent
      lineWidth={1}
    />
  );
}

export function CategoryGalaxyScene({ categories }: { categories: Category[] }) {
  const galaxyRef = useRef<THREE.Group>(null!);

  // Distribute categories into 3 orbits
  const planets = useMemo(() => {
    const orbits = [
      { radius: 4, count: 5, speed: 0.1 },
      { radius: 7, count: 7, speed: 0.05 },
      { radius: 10, count: 8, speed: 0.025 },
    ];
    
    let categoryIndex = 0;
    const result = [];

    for (const orbit of orbits) {
      for (let i = 0; i < orbit.count; i++) {
        if (categoryIndex >= categories.length) break;
        
        result.push({
          category: categories[categoryIndex],
          radius: orbit.radius,
          angle: (i / orbit.count) * Math.PI * 2,
          speed: orbit.speed
        });
        
        categoryIndex++;
      }
    }
    return result;
  }, [categories]);

  // Slowly rotate the entire galaxy
  useFrame((state) => {
    if (galaxyRef.current) {
      galaxyRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
      galaxyRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1; // Gentle wobble
    }
  });

  return (
    <group ref={galaxyRef} rotation={[0.2, 0, 0]}>
      {/* Central Black Hole / Core */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#000000" />
        {/* Core Glow */}
        <mesh>
          <sphereGeometry args={[1.8, 32, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.02} blending={THREE.AdditiveBlending} />
        </mesh>
      </mesh>

      {/* Orbit Rings */}
      <OrbitRing radius={4} />
      <OrbitRing radius={7} />
      <OrbitRing radius={10} />

      {/* Planets */}
      {planets.map((p) => (
        <Planet key={p.category.slug} {...p} />
      ))}
    </group>
  );
}

export default function CategoryGalaxy({ categories }: { categories: Category[] }) {
  return (
    <div className="w-full h-[600px] md:h-[700px] relative rounded-3xl overflow-hidden border border-white/5 bg-zinc-950/50">
      <Canvas camera={{ position: [0, 8, 20], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <CategoryGalaxyScene categories={categories} />
      </Canvas>
      {/* Subtle overlay vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] rounded-3xl" />
    </div>
  );
}
