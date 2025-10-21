"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface GlassPanelsAct2Props {
  scrollY: number;
}

export default function GlassPanelsAct2({ scrollY }: GlassPanelsAct2Props) {
  const groupRef = useRef<THREE.Group>(null);

  const panels = [
    { pos: [-3, 2, 0] as [number, number, number], color: "#d4af37" },
    { pos: [3, 2, 0] as [number, number, number], color: "#00d4ff" },
    { pos: [-3, -2, 0] as [number, number, number], color: "#d4af37" },
    { pos: [3, -2, 0] as [number, number, number], color: "#00d4ff" }
  ];

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const t = (scrollY - 1000) / 1000;
    
    // Visibility and fade
    groupRef.current.visible = t > -0.2 && t < 1.2;
    
    // Fade in and out
    const opacity = t < 0 ? (1 + t * 5) : t > 1 ? Math.max(0, 1 - (t - 1) * 5) : 1;
    groupRef.current.children.forEach((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.Material) {
        (child.material as any).opacity = opacity * 0.3;
      }
    });

    // Gentle rotation
    groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {panels.map((panel, i) => (
        <Float
          key={i}
          speed={2}
          rotationIntensity={0.2}
          floatIntensity={0.5}
        >
          <mesh position={panel.pos}>
            <boxGeometry args={[2.5, 1.5, 0.1]} />
            <meshPhysicalMaterial
              color={panel.color}
              transparent
              opacity={0.3}
              metalness={0.9}
              roughness={0.1}
              transmission={0.5}
              thickness={0.5}
              envMapIntensity={1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}