'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import ToolPlanet from '../ToolPlanet';
import data from '@/data/tools-data.json';
import Link from 'next/link';
import { motion } from 'framer-motion';

const FEATURED_SLUGS = [
  'chatgpt',
  'claude',
  'google-gemini',
  'cursor',
  'perplexity-ai',
  'github-copilot'
];

function OrbitingPlanet({ tool, radius, angleOffset, speed, size }: { tool: any, radius: number, angleOffset: number, speed: number, size: 'sm' | 'md' | 'lg' }) {
  const ref = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();
    const currentAngle = angleOffset + time * speed;
    
    // Calculate orbital position
    ref.current.position.x = Math.cos(currentAngle) * radius;
    ref.current.position.z = Math.sin(currentAngle) * radius;
    
    // Add slight vertical bobbing
    ref.current.position.y = Math.sin(time * 2 + angleOffset) * 0.5;
  });

  return (
    <group ref={ref}>
      <Html transform center style={{ pointerEvents: 'auto' }}>
        <div style={{ transform: `scale(${size === 'lg' ? 0.4 : size === 'md' ? 0.3 : 0.2})` }}>
          <ToolPlanet tool={tool} size={size} orbitDelay={0} />
        </div>
      </Html>
    </group>
  );
}

function GravityWell() {
  const ref = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      ref.current.rotation.z = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[2, 1]} />
        <meshStandardMaterial 
          color="#8B5CF6" 
          wireframe 
          transparent 
          opacity={0.3} 
          emissive="#3B82F6" 
          emissiveIntensity={0.5} 
        />
      </mesh>
    </Float>
  );
}

export default function HeroCanvas() {
  const featuredTools = data.tools.filter((t) => FEATURED_SLUGS.includes(t.slug));

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 2, 12], fov: 45 }} dpr={[1, 1]} gl={{ antialias: false, powerPreference: "high-performance" }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#EC4899" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3B82F6" />
        
        <group rotation={[0.2, 0, 0]}>
          <GravityWell />
          
          {/* Orbiting Tools mapped to HTML overlays */}
          {featuredTools[0] && <OrbitingPlanet tool={featuredTools[0]} radius={4} angleOffset={0} speed={0.2} size="lg" />}
          {featuredTools[1] && <OrbitingPlanet tool={featuredTools[1]} radius={5.5} angleOffset={2.1} speed={0.15} size="md" />}
          {featuredTools[2] && <OrbitingPlanet tool={featuredTools[2]} radius={7} angleOffset={4.2} speed={0.1} size="sm" />}
          {featuredTools[3] && <OrbitingPlanet tool={featuredTools[3]} radius={3.5} angleOffset={1.5} speed={0.25} size="md" />}
          {featuredTools[4] && <OrbitingPlanet tool={featuredTools[4]} radius={6} angleOffset={3.5} speed={0.12} size="lg" />}
          {featuredTools[5] && <OrbitingPlanet tool={featuredTools[5]} radius={4.5} angleOffset={5.5} speed={0.18} size="sm" />}
        </group>
      </Canvas>
    </div>
  );
}
