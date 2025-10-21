"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FinaleGlobeAct7Props {
  scrollY: number;
}

export default function FinaleGlobeAct7({ scrollY }: FinaleGlobeAct7Props) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const t = (scrollY - 6000) / 1000;
    
    // Visibility and fade
    meshRef.current.visible = t > -0.2;
    
    // Fade in
    const opacity = t < 0 ? (1 + t * 5) : t > 1 ? Math.max(0, 1 - (t - 1) * 5) : 1;
    if (meshRef.current.material instanceof THREE.Material) {
      (meshRef.current.material as any).opacity = opacity;
    }

    // Gentle rotation
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.1;

    // Scale animation
    const scale = 1 + Math.sin(clock.getElapsedTime() * 0.8) * 0.1;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial
        color="#d4af37"
        emissive="#d4af37"
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={1}
      />
    </mesh>
  );
}
