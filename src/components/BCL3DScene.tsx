"use client";

import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Text3D, Center, MeshDistortMaterial, Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';

// Lenis smooth scroll simulation
const useSmoothScroll = () => {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return scrollY;
};

// Global Camera Controller - handles camera transitions between sections
const GlobalCameraController = ({ scrollY }) => {
  const { camera } = useThree();
  const totalHeight = 7000; // Total scroll height for all sections
  
  useFrame(() => {
    const progress = Math.min(scrollY / totalHeight, 1);
    
    // Act 1: Hero (0-1000px) - Zoom in from distance
    if (scrollY < 1000) {
      const t = scrollY / 1000;
      camera.position.z = 10 - t * 3;
      camera.position.y = 0;
      camera.rotation.x = 0;
    }
    // Act 2: Philosophy (1000-2000px) - Dolly left to right
    else if (scrollY < 2000) {
      const t = (scrollY - 1000) / 1000;
      camera.position.x = -5 + t * 10;
      camera.position.z = 7;
      camera.position.y = 0;
      camera.lookAt(0, 0, 0);
    }
    // Act 3: Portfolio (2000-3000px) - Orbital movement
    else if (scrollY < 3000) {
      const t = (scrollY - 2000) / 1000;
      const angle = t * Math.PI;
      camera.position.x = Math.sin(angle) * 8;
      camera.position.z = Math.cos(angle) * 8;
      camera.position.y = 2;
      camera.lookAt(0, 0, 0);
    }
    // Act 4: Team (3000-4000px) - Smooth orbit pan
    else if (scrollY < 4000) {
      const t = (scrollY - 3000) / 1000;
      const angle = Math.PI + t * Math.PI * 0.5;
      camera.position.x = Math.sin(angle) * 9;
      camera.position.z = Math.cos(angle) * 9;
      camera.position.y = 1;
      camera.lookAt(0, 0, 0);
    }
    // Act 5: Services (4000-5000px) - Rotational zoom
    else if (scrollY < 5000) {
      const t = (scrollY - 4000) / 1000;
      const angle = 1.5 * Math.PI + t * Math.PI;
      camera.position.x = Math.sin(angle) * (10 - t * 3);
      camera.position.z = Math.cos(angle) * (10 - t * 3);
      camera.position.y = 0;
      camera.lookAt(0, 0, 0);
    }
    // Act 6: Alumni (5000-6000px) - Downward tilt
    else if (scrollY < 6000) {
      const t = (scrollY - 5000) / 1000;
      camera.position.y = 1 - t * 3;
      camera.position.z = 8;
      camera.position.x = 0;
      camera.rotation.x = -t * 0.5;
    }
    // Act 7: CTA (6000-7000px) - Zoom out finale
    else {
      const t = Math.min((scrollY - 6000) / 1000, 1);
      camera.position.z = 8 + t * 12;
      camera.position.y = 0 + t * 5;
      camera.position.x = 0;
      camera.lookAt(0, 0, 0);
    }
  });
  
  return null;
};

// Act 1: Particle System
const ParticleSystem = () => {
  const particlesRef = useRef();
  const particleCount = 1000;
  
  const particles = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    particles[i * 3] = (Math.random() - 0.5) * 20;
    particles[i * 3 + 1] = (Math.random() - 0.5) * 20;
    particles[i * 3 + 2] = (Math.random() - 0.5) * 20;
    
    const isGold = Math.random() > 0.5;
    colors[i * 3] = isGold ? 0.95 : 0.0;
    colors[i * 3 + 1] = isGold ? 0.85 : 0.9;
    colors[i * 3 + 2] = isGold ? 0.0 : 1.0;
  }
  
  useFrame(({ clock }) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    
    const positions = particlesRef.current.geometry.attributes.position.array;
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
};

// Act 2: Floating Glass Panels
const GlassPanels = ({ scrollY }) => {
  const groupRef = useRef();
  const philosophies = [
    { text: "Strategy First", pos: [-3, 2, 0], color: "#d4af37" },
    { text: "Emotion Driven", pos: [3, 2, 0], color: "#00d4ff" },
    { text: "Design Excellence", pos: [-3, -2, 0], color: "#d4af37" },
    { text: "Story Architects", pos: [3, -2, 0], color: "#00d4ff" }
  ];
  
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = (scrollY - 1000) / 1000;
    groupRef.current.visible = t > 0 && t < 1.2;
  });
  
  return (
    <group ref={groupRef}>
      {philosophies.map((item, i) => (
        <Float key={i} speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <mesh position={item.pos}>
            <boxGeometry args={[2.5, 1.5, 0.1]} />
            <meshPhysicalMaterial
              color={item.color}
              transparent
              opacity={0.3}
              metalness={0.9}
              roughness={0.1}
              transmission={0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

// Act 3: Project Bubbles
const ProjectBubbles = ({ scrollY }) => {
  const groupRef = useRef();
  const projects = [
    { pos: [-4, 0, 0], color: "#d4af37" },
    { pos: [-2, 1, 0], color: "#00d4ff" },
    { pos: [0, -1, 0], color: "#d4af37" },
    { pos: [2, 1, 0], color: "#00d4ff" },
    { pos: [4, 0, 0], color: "#d4af37" }
  ];
  
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = (scrollY - 2000) / 1000;
    groupRef.current.visible = t > 0 && t < 1.2;
    
    groupRef.current.children.forEach((child, i) => {
      child.rotation.y = clock.getElapsedTime() * 0.3 + i;
      child.position.y += Math.sin(clock.getElapsedTime() + i) * 0.002;
    });
  });
  
  return (
    <group ref={groupRef}>
      {projects.map((project, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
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
};

// Act 4: Team Prisms
const TeamPrisms = ({ scrollY }) => {
  const groupRef = useRef();
  const teamCount = 6;
  
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = (scrollY - 3000) / 1000;
    groupRef.current.visible = t > 0 && t < 1.2;
    
    groupRef.current.children.forEach((child, i) => {
      const angle = (i / teamCount) * Math.PI * 2 + clock.getElapsedTime() * 0.2;
      child.position.x = Math.cos(angle) * 4;
      child.position.z = Math.sin(angle) * 4;
      child.rotation.y = -angle;
    });
  });
  
  return (
    <group ref={groupRef}>
      {[...Array(teamCount)].map((_, i) => (
        <Float key={i} speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
          <mesh>
            <boxGeometry args={[1.2, 1.8, 0.2]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? "#d4af37" : "#00d4ff"}
              transparent
              opacity={0.4}
              metalness={0.9}
              roughness={0.1}
              transmission={0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

// Act 5: Service Orbit
const ServiceOrbit = ({ scrollY }) => {
  const groupRef = useRef();
  const services = 6;
  
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = (scrollY - 4000) / 1000;
    groupRef.current.visible = t > 0 && t < 1.2;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.3;
  });
  
  return (
    <group ref={groupRef}>
      {/* Central sphere */}
      <Sphere args={[1, 32, 32]}>
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </Sphere>
      
      {/* Orbiting service nodes */}
      {[...Array(services)].map((_, i) => {
        const angle = (i / services) * Math.PI * 2;
        const radius = 3;
        return (
          <mesh
            key={i}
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
};

// Act 6: Floating Book
const FloatingBook = ({ scrollY }) => {
  const groupRef = useRef();
  
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = (scrollY - 5000) / 1000;
    groupRef.current.visible = t > 0 && t < 1.2;
    
    // Open book animation
    const openAngle = Math.min(t * Math.PI * 0.25, Math.PI * 0.25);
    groupRef.current.children[0].rotation.y = -openAngle;
    groupRef.current.children[1].rotation.y = openAngle;
  });
  
  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Left page */}
      <mesh position={[-0.5, 0, 0]}>
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial color="#d4af37" />
      </mesh>
      {/* Right page */}
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial color="#d4af37" />
      </mesh>
    </group>
  );
};

// Act 7: Finale Sphere
const FinaleSphere = ({ scrollY }) => {
  const meshRef = useRef();
  
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = (scrollY - 6000) / 1000;
    meshRef.current.visible = t > 0;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.1;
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
      />
    </mesh>
  );
};

// Main Scene Component
const Scene = ({ scrollY }) => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
      
      <GlobalCameraController scrollY={scrollY} />
      
      <Suspense fallback={null}>
        <ParticleSystem />
        <GlassPanels scrollY={scrollY} />
        <ProjectBubbles scrollY={scrollY} />
        <TeamPrisms scrollY={scrollY} />
        <ServiceOrbit scrollY={scrollY} />
        <FloatingBook scrollY={scrollY} />
        <FinaleSphere scrollY={scrollY} />
      </Suspense>
    </>
  );
};

// Main 3D Scene Component
export default function BCL3DScene() {
  const scrollY = useSmoothScroll();
  
  return (
    <div className="fixed inset-0 z-0">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <Scene scrollY={scrollY} />
      </Canvas>
    </div>
  );
}
