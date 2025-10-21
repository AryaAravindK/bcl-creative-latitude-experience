"use client";

import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Glass Shard Component with reflections
function GlassShard({ position, rotation, scale, delay = 0 }: { position: [number, number, number], rotation: [number, number, number], scale: [number, number, number], delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!meshRef.current) return;
    
    gsap.fromTo(
      meshRef.current.position,
      { 
        x: (Math.random() - 0.5) * 20,
        y: (Math.random() - 0.5) * 20,
        z: (Math.random() - 0.5) * 20 
      },
      {
        x: position[0],
        y: position[1],
        z: position[2],
        duration: 2,
        delay: delay,
        ease: 'power3.out'
      }
    );
  }, [position, delay]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5 + delay) * 0.2;
    meshRef.current.rotation.x = Math.cos(clock.getElapsedTime() * 0.3 + delay) * 0.1;
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[1, 2, 0.1]} />
      <meshPhysicalMaterial
        color="#1a1a2e"
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={0.7}
        transmission={0.9}
        thickness={0.5}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

// Particle System with flow field
function ParticleSystem() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 1500;

  const particles = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    particles[i * 3] = (Math.random() - 0.5) * 30;
    particles[i * 3 + 1] = (Math.random() - 0.5) * 30;
    particles[i * 3 + 2] = (Math.random() - 0.5) * 30;

    const isGold = Math.random() > 0.5;
    colors[i * 3] = isGold ? 0.95 : 0.0;
    colors[i * 3 + 1] = isGold ? 0.85 : 0.9;
    colors[i * 3 + 2] = isGold ? 0.0 : 1.0;
  }

  useFrame(({ clock }) => {
    if (!particlesRef.current) return;
    
    particlesRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3 + 1] += Math.sin(clock.getElapsedTime() + i * 0.1) * 0.002;
      
      // Flow field effect
      const x = positions[i3];
      const z = positions[i3 + 2];
      positions[i3] += Math.sin(clock.getElapsedTime() * 0.5 + z * 0.1) * 0.002;
      positions[i3 + 2] += Math.cos(clock.getElapsedTime() * 0.5 + x * 0.1) * 0.002;
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles}
          itemSize={3}
          args={[particles, 3]}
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
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Camera controller with scroll-based movement
function CameraController() {
  const { camera } = useThree();
  const cameraRef = useRef(camera);

  useEffect(() => {
    cameraRef.current = camera;
    
    // Initial camera position
    gsap.set(camera.position, { z: 15, y: 0 });
    
    // Slow zoom-in on load
    gsap.to(camera.position, {
      z: 10,
      duration: 3,
      ease: 'power2.out'
    });

    // Scroll-triggered camera movement
    ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: '+=100vh',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Dolly out and rotate slightly
        camera.position.z = 10 - progress * 5;
        camera.position.x = progress * 2;
        camera.rotation.y = progress * 0.2;
      }
    });
  }, [camera]);

  useFrame(() => {
    // Subtle breathing effect
    cameraRef.current.position.y = Math.sin(Date.now() * 0.0005) * 0.2;
  });

  return null;
}

// Light beams effect
function LightBeams() {
  const beamsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!beamsRef.current) return;
    beamsRef.current.rotation.z = clock.getElapsedTime() * 0.05;
  });

  return (
    <group ref={beamsRef}>
      {[...Array(6)].map((_, i) => (
        <mesh
          key={i}
          position={[0, 0, -2]}
          rotation={[0, 0, (i / 6) * Math.PI * 2]}
        >
          <planeGeometry args={[0.1, 15]} />
          <meshBasicMaterial
            color="#d4af37"
            transparent
            opacity={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

// Main scene
function Scene() {
  return (
    <>
      <CameraController />
      <Environment preset="night" />
      
      {/* Ambient lighting */}
      <ambientLight intensity={0.3} />
      
      {/* Key lights with colors */}
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#d4af37" />
      <pointLight position={[-10, -10, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[0, -10, -10]} intensity={0.8} color="#ff00ff" />
      
      {/* Rim light */}
      <spotLight
        position={[0, 10, -10]}
        angle={0.5}
        penumbra={1}
        intensity={0.5}
        color="#00d4ff"
      />
      
      <LightBeams />
      <ParticleSystem />
      
      {/* Glass shards forming BCL */}
      <GlassShard position={[-3, 1, 0]} rotation={[0, 0.2, 0]} scale={[1.2, 1.5, 1]} delay={0.2} />
      <GlassShard position={[-3, -1, 0]} rotation={[0, -0.1, 0]} scale={[1.2, 1.5, 1]} delay={0.4} />
      <GlassShard position={[-1, 1.5, 0.5]} rotation={[0, 0.3, 0]} scale={[1, 1.2, 1]} delay={0.6} />
      <GlassShard position={[-1, 0, 0.5]} rotation={[0, -0.2, 0]} scale={[1, 1.2, 1]} delay={0.8} />
      <GlassShard position={[-1, -1.5, 0.5]} rotation={[0, 0.1, 0]} scale={[1, 1.2, 1]} delay={1.0} />
      <GlassShard position={[1.5, 1.5, 0]} rotation={[0, -0.3, 0]} scale={[1, 1.2, 1]} delay={1.2} />
      <GlassShard position={[1.5, 0, 0]} rotation={[0, 0.2, 0]} scale={[1, 1.2, 1]} delay={1.4} />
      <GlassShard position={[1.5, -1.5, 0]} rotation={[0, -0.1, 0]} scale={[1, 1.2, 1]} delay={1.6} />
    </>
  );
}

export default function Act1Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!taglineRef.current) return;

    const chars = taglineRef.current.querySelectorAll('.char');
    
    gsap.fromTo(
      chars,
      { 
        opacity: 0, 
        y: 100, 
        rotateX: -90,
        filter: 'blur(10px)'
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: 'blur(0px)',
        duration: 1.2,
        stagger: 0.03,
        ease: 'power3.out',
        delay: 2.5
      }
    );
  }, []);

  const taglineText = "It's not just creativity. It's strategy with soul.";

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Three.js Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows gl={{ antialias: true, alpha: false }}>
          <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={75} />
          <Scene />
        </Canvas>
      </div>

      {/* BCL Logo overlay */}
      <div className="absolute z-10 text-center pointer-events-none">
        <h1 
          className="text-[20vw] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#00d4ff] to-[#d4af37]"
          style={{
            textShadow: '0 0 40px rgba(212, 175, 55, 0.3)',
            filter: 'drop-shadow(0 0 20px rgba(0, 212, 255, 0.3))'
          }}
        >
          BCL
        </h1>
      </div>

      {/* Tagline with glass effect */}
      <div
        ref={taglineRef}
        className="absolute bottom-32 z-20 text-center px-8 max-w-4xl"
      >
        <p className="text-2xl md:text-4xl font-semibold text-white/90 leading-relaxed perspective-1000">
          {taglineText.split('').map((char, i) => (
            <span
              key={i}
              className="char inline-block"
              style={{ 
                transformStyle: 'preserve-3d',
                textShadow: '0 0 20px rgba(255, 255, 255, 0.3)'
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>

      {/* Scroll indicator with glow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#d4af37] rounded-full flex items-start justify-center p-2 shadow-[0_0_20px_rgba(212,175,55,0.5)]">
          <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
        </div>
      </div>
    </section>
  );
}