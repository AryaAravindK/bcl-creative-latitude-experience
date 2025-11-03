"use client";

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BillboardContent {
  title: string;
  subtitle: string;
  color: string;
}

// Road component
function Road() {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* Main road */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 400]} />
        <meshBasicMaterial color="#080808" />
      </mesh>

      {/* Island/divider */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[2, 400]} />
        <meshBasicMaterial color="#0a0a0a" />
      </mesh>

      {/* Broken lines */}
      {[...Array(40)].map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.02, (i - 20) * 10]}
        >
          <planeGeometry args={[0.2, 4]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      ))}

      {/* Side shoulder lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, 0.02, 0]}>
        <planeGeometry args={[0.3, 400]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5, 0.02, 0]}>
        <planeGeometry args={[0.3, 400]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

// Light sticks component
function LightSticks() {
  return (
    <group>
      {[...Array(20)].map((_, i) => {
        const z = (i - 10) * 20;
        return (
          <group key={i}>
            <mesh position={[-6, 1.5, z]}>
              <boxGeometry args={[0.12, 1.5, 0.1]} />
              <meshBasicMaterial color="#03B3C3" emissive="#03B3C3" emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[6, 1.5, z]}>
              <boxGeometry args={[0.12, 1.5, 0.1]} />
              <meshBasicMaterial color="#03B3C3" emissive="#03B3C3" emissiveIntensity={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Car lights component
function CarLights() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, index) => {
      const speed = index % 2 === 0 ? 2 : -3;
      child.position.z += speed * 0.1;

      if (child.position.z > 200) {
        child.position.z = -200;
      } else if (child.position.z < -200) {
        child.position.z = 200;
      }
    });
  });

  const leftColors = ['#D856BF', '#6750A2', '#C247AC'];
  const rightColors = ['#03B3C3', '#0E5EA5', '#324555'];

  return (
    <group ref={groupRef}>
      {[...Array(30)].map((_, i) => {
        const z = (Math.random() - 0.5) * 400;
        const length = 10 + Math.random() * 30;
        const radius = 0.05 + Math.random() * 0.09;

        return (
          <group key={i}>
            <mesh position={[-2.5, 0.2, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[radius, radius, length, 8]} />
              <meshBasicMaterial
                color={leftColors[Math.floor(Math.random() * leftColors.length)]}
                transparent
                opacity={0.8}
              />
            </mesh>
            <mesh position={[2.5, 0.2, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[radius, radius, length, 8]} />
              <meshBasicMaterial
                color={rightColors[Math.floor(Math.random() * rightColors.length)]}
                transparent
                opacity={0.8}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// BCL Billboard component
function BCLBillboard({ position, content }: { position: [number, number, number], content: BillboardContent }) {
  return (
    <group position={position}>
      {/* Billboard frame */}
      <mesh>
        <boxGeometry args={[8, 4, 0.2]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>

      {/* Billboard content background */}
      <mesh position={[0, 0, 0.11]}>
        <planeGeometry args={[7.6, 3.6]} />
        <meshBasicMaterial color={content.color} />
      </mesh>

      {/* Title text */}
      <Text
        position={[0, 0.8, 0.15]}
        fontSize={0.6}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Poppins-Bold.woff"
        maxWidth={7}
      >
        {content.title}
      </Text>

      {/* Subtitle text */}
      <Text
        position={[0, -0.2, 0.15]}
        fontSize={0.35}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={7}
      >
        {content.subtitle}
      </Text>

      {/* Glow effect */}
      <pointLight position={[0, 0, 2]} intensity={2} color={content.color} distance={10} />
    </group>
  );
}

// Camera controller with scroll
function CameraController({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree();

  useFrame(() => {
    const targetZ = -20 + scrollProgress * 150;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
  });

  return null;
}

// Main scene
function Scene({ billboards, scrollProgress }: { billboards: BillboardContent[], scrollProgress: number }) {
  return (
    <>
      <CameraController scrollProgress={scrollProgress} />
      <fog attach="fog" args={['#000000', 50, 200]} />

      <ambientLight intensity={0.2} />

      <Road />
      <LightSticks />
      <CarLights />

      {/* BCL Billboards on both sides of the road */}
      {billboards.map((content, index) => (
        <group key={index}>
          <BCLBillboard
            position={[-7.5, 3, (index - Math.floor(billboards.length / 2)) * 60]}
            content={content}
          />
          <BCLBillboard
            position={[7.5, 3, (index - Math.floor(billboards.length / 2)) * 60 + 30]}
            content={content}
          />
        </group>
      ))}
    </>
  );
}

export default function Act1_5Hyperspeed() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [billboards, setBillboards] = useState<BillboardContent[]>([
    {
      title: "BCL STUDIO",
      subtitle: "Creative Latitude",
      color: "#d4af37"
    },
    {
      title: "STRATEGY FIRST",
      subtitle: "Design with Purpose",
      color: "#00d4ff"
    },
    {
      title: "BOLD VISIONS",
      subtitle: "Unforgettable Stories",
      color: "#d4af37"
    },
    {
      title: "YOUR BRAND",
      subtitle: "Elevated",
      color: "#00d4ff"
    }
  ]);

  useEffect(() => {
    if (!sectionRef.current) return;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      }
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[200vh] bg-black"
    >
      <div className="sticky top-0 h-screen w-full">
        <Canvas
          camera={{ position: [0, 8, -20], rotation: [-Math.PI / 8, 0, 0], fov: 90 }}
        >
          <Scene billboards={billboards} scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      {/* Overlay text */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-10">
        <div className="text-center">
          <h2
            className="text-6xl md:text-8xl font-bold text-white/10 tracking-wider"
            style={{
              opacity: 1 - scrollProgress,
              transform: `translateY(${scrollProgress * 100}px)`
            }}
          >
            ACCELERATING CREATIVITY
          </h2>
        </div>
      </div>
    </section>
  );
}
