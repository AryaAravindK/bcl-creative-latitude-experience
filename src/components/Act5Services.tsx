"use client";

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ServiceOrbit({ services, selectedService, setSelectedService }: any) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRefs = useRef<THREE.Mesh[]>([]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    
    orbitRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const offset = (index / services.length) * Math.PI * 2;
      const radius = 5;
      mesh.position.x = Math.cos(clock.getElapsedTime() * 0.3 + offset) * radius;
      mesh.position.z = Math.sin(clock.getElapsedTime() * 0.3 + offset) * radius;
      mesh.position.y = Math.sin(clock.getElapsedTime() * 0.5 + offset) * 0.5;
      mesh.rotation.y = clock.getElapsedTime() * 0.5;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central BCL logo sphere */}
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

      {/* Service nodes */}
      {services.map((service: any, index: number) => (
        <mesh
          key={index}
          ref={(el) => { if (el) orbitRefs.current[index] = el; }}
          onClick={() => setSelectedService(index)}
        >
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color={selectedService === index ? "#00d4ff" : "#d4af37"}
            emissive={selectedService === index ? "#00d4ff" : "#d4af37"}
            emissiveIntensity={0.3}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Orbit rings */}
      {[3, 5, 7].map((radius, index) => (
        <mesh key={index} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.02, 16, 100]} />
          <meshBasicMaterial color="#ffffff" opacity={0.1} transparent />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ services, selectedService, setSelectedService }: any) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
      
      <ServiceOrbit 
        services={services}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
      />
    </>
  );
}

export default function Act5Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      title: "Brand Strategy",
      description: "Defining your unique voice and positioning in the market",
      icon: "🎯"
    },
    {
      title: "Experience Design",
      description: "Creating immersive digital and physical experiences",
      icon: "✨"
    },
    {
      title: "Brand Culture",
      description: "Building internal alignment and brand advocacy",
      icon: "🤝"
    },
    {
      title: "Visual Identity",
      description: "Crafting memorable logos, colors, and visual systems",
      icon: "🎨"
    },
    {
      title: "Alumni Memoirs",
      description: "Preserving and celebrating institutional legacies",
      icon: "📚"
    },
    {
      title: "Event Production",
      description: "Orchestrating unforgettable brand moments",
      icon: "🎭"
    }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      '.service-card',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        }
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black py-32 px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#00d4ff]">
            Solutions
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
            Comprehensive services that orbit around your vision
          </p>
        </div>

        {/* 3D Orbit Visualization */}
        <div className="h-[500px] mb-16">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 3, 10]} />
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
            <ServiceOrbit 
              services={services}
              selectedService={selectedService}
              setSelectedService={setSelectedService}
            />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card group relative p-6 rounded-xl border-2 transition-all duration-500 cursor-pointer ${
                selectedService === index
                  ? 'border-[#00d4ff] bg-[#00d4ff]/10 scale-105'
                  : 'border-white/10 bg-gray-900/30 hover:border-[#d4af37]'
              }`}
              onClick={() => setSelectedService(selectedService === index ? null : index)}
              onMouseEnter={() => setSelectedService(index)}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] to-[#00d4ff] rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500 -z-10" />
            </div>
          ))}
        </div>
      </div>

      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#d4af37]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#00d4ff]/10 rounded-full blur-[120px]" />
      </div>
    </section>
  );
}
