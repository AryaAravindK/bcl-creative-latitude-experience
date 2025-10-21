"use client";

import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Glass ribbon component
function GlassRibbon({ position, delay = 0 }: { position: [number, number, number], delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!meshRef.current) return;
    
    gsap.fromTo(
      meshRef.current.scale,
      { x: 0, y: 0, z: 0 },
      {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.5,
        delay,
        ease: 'elastic.out(1, 0.5)'
      }
    );
  }, [delay]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() + delay) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[1, 0.3, 16, 32]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          resolution={512}
          transmission={0.95}
          roughness={0.1}
          thickness={0.5}
          ior={1.5}
          chromaticAberration={0.5}
          anisotropy={1}
          distortion={0.2}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#d4af37"
        />
      </mesh>
    </Float>
  );
}

// Camera dolly controller for dolly left to right
function CameraController() {
  const { camera } = useThree();
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Find the section element
    sectionRef.current = document.querySelector('[data-act="philosophy"]');
    
    if (!sectionRef.current) return;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Dolly left to right
        camera.position.x = -8 + progress * 16; // -8 to 8
        camera.position.z = 12 - progress * 2; // Slight zoom in
        camera.rotation.y = -progress * 0.3; // Slight rotation following movement
      }
    });
  }, [camera]);

  return null;
}

// Light beam effects
function LightBeams() {
  const beamRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!beamRef.current) return;
    beamRef.current.rotation.z = clock.getElapsedTime() * 0.1;
  });

  return (
    <group ref={beamRef}>
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 5,
            0,
            Math.sin((i / 8) * Math.PI * 2) * 5
          ]}
          rotation={[0, (i / 8) * Math.PI * 2, 0]}
        >
          <planeGeometry args={[0.2, 20]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? "#d4af37" : "#00d4ff"}
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

// Floating particles
function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 500;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  useFrame(({ clock }) => {
    if (!particlesRef.current) return;
    const pos = particlesRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3 + 1] += Math.sin(clock.getElapsedTime() + i) * 0.001;
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#d4af37"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <CameraController />
      <Environment preset="night" />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 5]} intensity={2} color="#d4af37" />
      <pointLight position={[-10, -10, 5]} intensity={1.5} color="#00d4ff" />
      
      <LightBeams />
      <FloatingParticles />
      
      {/* Glass ribbons */}
      <GlassRibbon position={[-4, 0, 0]} delay={0.2} />
      <GlassRibbon position={[0, 0, -2]} delay={0.4} />
      <GlassRibbon position={[4, 0, 0]} delay={0.6} />
    </>
  );
}

export default function Act2Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      if (!item) return;

      gsap.fromTo(
        item,
        {
          opacity: 0,
          x: -100,
          rotateY: -45,
          scale: 0.8,
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }, []);

  const philosophyItems = [
    {
      title: "Strategy First",
      description: "Everything we build rests on strategy. Creativity is just the visible part.",
      icon: "📐"
    },
    {
      title: "Emotion Driven",
      description: "We don't just create ads. We craft experiences that resonate at the human level.",
      icon: "💡"
    },
    {
      title: "Design Excellence",
      description: "Every pixel, every frame, every transition is intentional. Beauty meets purpose.",
      icon: "✨"
    },
    {
      title: "Story Architects",
      description: "Your brand is a narrative waiting to unfold. We're here to tell it right.",
      icon: "📖"
    }
  ];

  return (
    <section
      ref={sectionRef}
      data-act="philosophy"
      className="relative w-full min-h-screen bg-gradient-to-b from-black via-gray-900 to-black py-32 px-8 overflow-hidden"
    >
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas>
          <Scene />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-6xl md:text-8xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#00d4ff]">
          Our Creed
        </h2>
        
        <p className="text-xl md:text-2xl text-center text-white/70 mb-20 max-w-3xl mx-auto">
          We believe in the power of thoughtful design and strategic storytelling
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
          {philosophyItems.map((item, index) => (
            <div
              key={index}
              ref={(el) => { itemsRef.current[index] = el; }}
              className="group relative bg-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#d4af37]/50 transition-all duration-500 transform hover:scale-105"
              style={{ perspective: '1000px' }}
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-3xl font-bold text-[#d4af37] mb-4">
                {item.title}
              </h3>
              <p className="text-lg text-white/80 leading-relaxed">
                {item.description}
              </p>
              
              {/* Glow effect */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#00d4ff]/20 rounded-full blur-3xl group-hover:bg-[#d4af37]/30 transition-all duration-500" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#d4af37]/20 rounded-full blur-3xl group-hover:bg-[#00d4ff]/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}