"use client";

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemAct1Props {
  scrollY: number;
}

export default function ParticleSystemAct1({ scrollY }: ParticleSystemAct1Props) {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 1000;

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Initial scattered positions
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Gold and cyan colors
      const isGold = Math.random() > 0.5;
      colors[i * 3] = isGold ? 0.95 : 0.0;
      colors[i * 3 + 1] = isGold ? 0.85 : 0.9;
      colors[i * 3 + 2] = isGold ? 0.0 : 1.0;
    }

    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    if (!particlesRef.current) return;

    // Visibility based on scroll
    const t = scrollY / 1000;
    particlesRef.current.visible = t < 1.2;
    
    // Fade out as we scroll away
    if (particlesRef.current.material instanceof THREE.PointsMaterial) {
      particlesRef.current.material.opacity = Math.max(0, 1 - t);
    }

    // Gentle rotation
    particlesRef.current.rotation.y = clock.getElapsedTime() * 0.05;

    // Floating animation
    const positionsArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positionsArray[i3 + 1] = positions[i3 + 1] + Math.sin(clock.getElapsedTime() + i) * 0.5;
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}