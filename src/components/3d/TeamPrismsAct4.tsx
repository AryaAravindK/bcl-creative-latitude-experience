"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface TeamPrismsAct4Props {
  scrollY: number;
}

export default function TeamPrismsAct4({ scrollY }: TeamPrismsAct4Props) {
  const groupRef = useRef<THREE.Group>(null);
  const teamCount = 6;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const t = (scrollY - 3000) / 1000;
    
    // Visibility and fade
    groupRef.current.visible = t > -0.2 && t < 1.2;
    
    // Fade in and out
    const opacity = t < 0 ? (1 + t * 5) : t > 1 ? Math.max(0, 1 - (t - 1) * 5) : 1;

    groupRef.current.children.forEach((floatGroup, i) => {
      const mesh = floatGroup.children[0];
      if (mesh instanceof THREE.Mesh) {
        // Orbital positioning
        const angle = (i / teamCount) * Math.PI * 2 + clock.getElapsedTime() * 0.2;
        mesh.position.x = Math.cos(angle) * 4;
        mesh.position.z = Math.sin(angle) * 4;
        
        // Face the center
        mesh.rotation.y = -angle;
        
        // Apply opacity
        if (mesh.material instanceof THREE.Material) {
          (mesh.material as any).opacity = opacity * 0.4;
        }
      }
    });
  });

  return (
    <group ref={groupRef}>
      {[...Array(teamCount)].map((_, i) => (
        <Float
          key={i}
          speed={1}
          rotationIntensity={0.1}
          floatIntensity={0.3}
        >
          <mesh>
            <boxGeometry args={[1.2, 1.8, 0.2]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? "#d4af37" : "#00d4ff"}
              transparent
              opacity={0.4}
              metalness={0.9}
              roughness={0.1}
              transmission={0.6}
              thickness={0.3}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
