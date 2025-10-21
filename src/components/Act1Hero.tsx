"use client";

import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ParticleSystem() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 1000;

  useEffect(() => {
    if (!particlesRef.current) return;

    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    
    // Animate particles to form BCL letters
    gsap.to(positions, {
      duration: 3,
      ease: 'power2.inOut',
      delay: 0.5,
      onUpdate: () => {
        if (particlesRef.current) {
          particlesRef.current.geometry.attributes.position.needsUpdate = true;
        }
      }
    });
  }, []);

  const particles = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  // Create particle positions (initially scattered)
  for (let i = 0; i < particleCount; i++) {
    particles[i * 3] = (Math.random() - 0.5) * 20;
    particles[i * 3 + 1] = (Math.random() - 0.5) * 20;
    particles[i * 3 + 2] = (Math.random() - 0.5) * 20;

    // Color (gold and cyan)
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
      positions[i3 + 1] += Math.sin(clock.getElapsedTime() + i) * 0.001;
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
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Act1Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !taglineRef.current) return;

    // Animate tagline
    const chars = taglineRef.current.querySelectorAll('.char');
    
    gsap.fromTo(
      chars,
      { opacity: 0, y: 50, rotateX: -90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1,
        stagger: 0.03,
        ease: 'power3.out',
        delay: 2
      }
    );

    // Scroll-triggered animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        if (taglineRef.current) {
          gsap.to(taglineRef.current, {
            opacity: 1 - progress * 2,
            y: progress * 100,
            duration: 0.1
          });
        }
      }
    });
  }, []);

  const taglineText = "It's not just creativity. It's strategy with soul.";

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Three.js Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
          <ParticleSystem />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* BCL Logo */}
      <div className="absolute z-10 text-center">
        <h1 className="text-[20vw] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold via-bcl-cyan to-bcl-gold">
          BCL
        </h1>
      </div>

      {/* Tagline */}
      <div
        ref={taglineRef}
        className="absolute bottom-32 z-20 text-center px-8 max-w-4xl"
      >
        <p className="text-2xl md:text-4xl font-semibold text-white/90 leading-relaxed perspective-1000">
          {taglineText.split('').map((char, i) => (
            <span
              key={i}
              className="char inline-block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-bcl-gold rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-bcl-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
