"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectBubblesAct3Props {
  scrollY: number;
}

export default function ProjectBubblesAct3({ scrollY }: ProjectBubblesAct3Props) {
  const groupRef = useRef<THREE.Group>(null);

  const projects = [
    { pos: [-4, 0, 0] as [number, number, number], color: "#d4af37" },
    { pos: [-2, 1, 0] as [number, number, number], color: "#00d4ff" },
    { pos: [0, -1, 0] as [number, number, number], color: "#d4af37" },
    { pos: [2, 1, 0] as [number, number, number], color: "#00d4ff" },
    { pos: [4, 0, 0] as [number, number, number], color: "#d4af37" }
  ];

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const t = (scrollY - 2000) / 1000;
    
    // Visibility and fade
    groupRef.current.visible = t > -0.2 && t < 1.2;
    
    // Fade in and out
    const opacity = t < 0 ? (1 + t * 5) : t > 1 ? Math.max(0, 1 - (t - 1) * 5) : 1;

    groupRef.current.children.forEach((floatGroup, i) => {
      const mesh = floatGroup.children[0];
      if (mesh instanceof THREE.Mesh) {
        // Rotation animation
        mesh.rotation.y = clock.getElapsedTime() * 0.3 + i;
        mesh.rotation.x = Math.sin(clock.getElapsedTime() + i) * 0.2;
        
        // Floating animation
        const yOffset = Math.sin(clock.getElapsedTime() * 0.5 + i) * 0.3;
        mesh.position.y = yOffset;
        
        // Apply opacity
        if (mesh.material instanceof THREE.Material) {
          (mesh.material as any).opacity = opacity * 0.6;
        }
      }
    });
  });

  return (
    <group ref={groupRef}>
      {projects.map((project, i) => (
        <Float
          key={i}
          speed={1.5}
          rotationIntensity={0.3}
          floatIntensity={0.8}
        >
          <Sphere args={[0.8, 32, 32]} position={project.pos}>
            <MeshDistortMaterial
              color={project.color}
              transparent
              opacity={0.6}
              distort={0.3}
              speed={2}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}