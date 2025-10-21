"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingBookAct6Props {
  scrollY: number;
}

export default function FloatingBookAct6({ scrollY }: FloatingBookAct6Props) {
  const groupRef = useRef<THREE.Group>(null);
  const leftPageRef = useRef<THREE.Mesh>(null);
  const rightPageRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const t = (scrollY - 5000) / 1000;
    
    // Visibility and fade
    groupRef.current.visible = t > -0.2 && t < 1.2;
    
    // Fade in and out
    const opacity = t < 0 ? (1 + t * 5) : t > 1 ? Math.max(0, 1 - (t - 1) * 5) : 1;

    // Book opening animation
    const openProgress = Math.min(Math.max(t, 0), 1);
    const openAngle = openProgress * Math.PI * 0.25; // Open to 45 degrees

    if (leftPageRef.current) {
      leftPageRef.current.rotation.y = -openAngle;
      if (leftPageRef.current.material instanceof THREE.Material) {
        (leftPageRef.current.material as any).opacity = opacity;
      }
    }

    if (rightPageRef.current) {
      rightPageRef.current.rotation.y = openAngle;
      if (rightPageRef.current.material instanceof THREE.Material) {
        (rightPageRef.current.material as any).opacity = opacity;
      }
    }

    // Gentle floating
    groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Left page */}
      <mesh ref={leftPageRef} position={[-0.5, 0, 0]}>
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial 
          color="#d4af37" 
          transparent 
          opacity={1}
        />
      </mesh>
      {/* Right page */}
      <mesh ref={rightPageRef} position={[0.5, 0, 0]}>
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial 
          color="#d4af37" 
          transparent 
          opacity={1}
        />
      </mesh>
    </group>
  );
}