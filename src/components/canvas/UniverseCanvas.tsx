'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Starfield() {
  const ref = useRef<THREE.Points>(null!);

  // Generate random points in a sphere - highly optimized count for 60FPS target
  const [positions, colors] = useMemo(() => {
    const count = 300; // Minimal count for ambient effect without GPU overload
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorA = new THREE.Color('#3B82F6'); // blue
    const colorB = new THREE.Color('#8B5CF6'); // purple
    const colorC = new THREE.Color('#10B981'); // emerald
    const tempColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const r = 20 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions.set([x, y, z], i * 3);

      const mixRatio = Math.random();
      if (mixRatio < 0.33) {
        tempColor.copy(colorA);
      } else if (mixRatio < 0.66) {
        tempColor.copy(colorB);
      } else {
        tempColor.copy(colorC);
      }
      
      tempColor.offsetHSL(0, 0, (Math.random() - 0.5) * 0.2);
      colors.set([tempColor.r, tempColor.g, tempColor.b], i * 3);
    }
    return [positions, colors];
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Ultra-slow, constant rotation. No pointer tracking to prevent mouse-move lag.
    ref.current.rotation.x -= delta * 0.01;
    ref.current.rotation.y -= delta * 0.015;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

export default function UniverseCanvas() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#020205]">
      {/* Locked DPR to 1 to prevent massive overdraw on retina screens behind DOM */}
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }} dpr={[1, 1]} gl={{ antialias: false, powerPreference: "high-performance" }}>
        <ambientLight intensity={0.2} />
        <Starfield />
      </Canvas>
    </div>
  );
}
