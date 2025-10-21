"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ServiceOrbitAct5Props {
  scrollY: number;
}

export default function ServiceOrbitAct5({ scrollY }: ServiceOrbitAct5Props) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRefs = useRef<THREE.Mesh[]>([]);
  const services = 6;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const t = (scrollY - 4000) / 1000;
    
    // Visibility and fade
    groupRef.current.visible = t > -0.2 && t < 1.2;
    
    // Fade in and out
    const opacity = t < 0 ? (1 + t * 5) : t > 1 ? Math.max(0, 1 - (t - 1) * 5) : 1;
    groupRef.current.children.forEach((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.Material) {
        (child.material as any).opacity = opacity;
      }
    });

    // Rotation
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    
    // Orbit animation for service nodes
    orbitRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const offset = (index / services) * Math.PI * 2;
      const radius = 3;
      mesh.position.x = Math.cos(clock.getElapsedTime() * 0.3 + offset) * radius;
      mesh.position.z = Math.sin(clock.getElapsedTime() * 0.3 + offset) * radius;
      mesh.position.y = Math.sin(clock.getElapsedTime() * 0.5 + offset) * 0.5;
      mesh.rotation.y = clock.getElapsedTime() * 0.5;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central sphere */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Orbiting service nodes */}
      {[...Array(services)].map((_, i) => {
        const angle = (i / services) * Math.PI * 2;
        const radius = 3;
        return (
          <mesh
            key={i}
            ref={(el) => { if (el) orbitRefs.current[i] = el; }}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle * 2) * 0.5,
              Math.sin(angle) * radius
            ]}
          >
            <boxGeometry args={[0.6, 0.6, 0.6]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#d4af37" : "#00d4ff"}
              emissive={i % 2 === 0 ? "#d4af37" : "#00d4ff"}
              emissiveIntensity={0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}
