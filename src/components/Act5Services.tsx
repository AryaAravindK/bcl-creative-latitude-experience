"use client";

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Brand Strategy",
    description: "Defining your unique voice and positioning in the market",
    icon: "🎯",
    color: "#d4af37",
    position: [5, 0, 0] as [number, number, number],
  },
  {
    title: "Experience Design",
    description: "Creating immersive digital and physical experiences",
    icon: "✨",
    color: "#00d4ff",
    position: [2.5, 4.33, 0] as [number, number, number],
  },
  {
    title: "Brand Culture",
    description: "Building internal alignment and brand advocacy",
    icon: "🤝",
    color: "#d4af37",
    position: [-2.5, 4.33, 0] as [number, number, number],
  },
  {
    title: "Visual Identity",
    description: "Crafting memorable logos, colors, and visual systems",
    icon: "🎨",
    color: "#00d4ff",
    position: [-5, 0, 0] as [number, number, number],
  },
  {
    title: "Alumni Memoirs",
    description: "Preserving and celebrating institutional legacies",
    icon: "📚",
    color: "#d4af37",
    position: [-2.5, -4.33, 0] as [number, number, number],
  },
  {
    title: "Event Production",
    description: "Orchestrating unforgettable brand moments",
    icon: "🎭",
    color: "#00d4ff",
    position: [2.5, -4.33, 0] as [number, number, number],
  },
];

function ServiceNode({ 
  service, 
  index, 
  selectedService, 
  setSelectedService, 
  orbitRef 
}: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  const isSelected = selectedService === index;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    
    if (!isSelected) {
      // Gentle floating animation when not selected
      meshRef.current.position.y = service.position[1] + Math.sin(clock.getElapsedTime() * 0.5 + index) * 0.2;
    }
    
    // Rotate the node
    meshRef.current.rotation.y += 0.01;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3 + index) * 0.1;
    
    // Scale effect on hover or selection
    const targetScale = isSelected ? 1.5 : hovered ? 1.2 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  useEffect(() => {
    if (isSelected && meshRef.current && orbitRef.current) {
      // Stop auto-rotation
      orbitRef.current.autoRotate = false;
      
      // Calculate target position for camera
      const nodePosition = new THREE.Vector3(...service.position);
      const cameraOffset = new THREE.Vector3(0, 0, 3);
      const targetPosition = nodePosition.clone().add(cameraOffset);
      
      // Animate camera to look at the selected node
      gsap.to(camera.position, {
        x: targetPosition.x,
        y: targetPosition.y,
        z: targetPosition.z,
        duration: 1.5,
        ease: 'power3.inOut',
      });
      
      gsap.to(orbitRef.current.target, {
        x: nodePosition.x,
        y: nodePosition.y,
        z: nodePosition.z,
        duration: 1.5,
        ease: 'power3.inOut',
      });

      // Show text after camera animation
      setTimeout(() => {
        if (textRef.current) {
          gsap.to(textRef.current.material, {
            opacity: 1,
            duration: 0.5,
          });
        }
      }, 800);
    } else if (textRef.current) {
      // Hide text when deselected
      gsap.to(textRef.current.material, {
        opacity: 0,
        duration: 0.3,
      });
    }
    
    // Reset camera when nothing is selected
    if (selectedService === null && orbitRef.current) {
      orbitRef.current.autoRotate = true;
      gsap.to(camera.position, {
        x: 0,
        y: 3,
        z: 10,
        duration: 1.5,
        ease: 'power3.inOut',
      });
      gsap.to(orbitRef.current.target, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.5,
        ease: 'power3.inOut',
      });
    }
  }, [isSelected, selectedService, camera, service.position, orbitRef]);

  return (
    <group position={service.position}>
      <mesh
        ref={meshRef}
        onClick={() => setSelectedService(isSelected ? null : index)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color={service.color}
          emissive={service.color}
          emissiveIntensity={isSelected ? 0.8 : hovered ? 0.5 : 0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* 3D Text floating above node */}
      <Text
        ref={textRef}
        position={[0, 1.2, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
        material-transparent
        material-opacity={0}
      >
        {service.icon}
      </Text>
      
      {/* HTML overlay for detailed text when selected */}
      {isSelected && (
        <Html
          position={[0, -1.5, 0]}
          center
          style={{
            width: '300px',
            pointerEvents: 'none',
          }}
        >
          <div className="bg-gray-800/90 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <h3 className="text-xl font-bold text-[#d4af37] mb-2">
              {service.title}
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}

function ServiceOrbit({ selectedService, setSelectedService }: any) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current || selectedService !== null) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.1;
  });

  return (
    <>
      <OrbitControls
        ref={orbitRef}
        enableZoom={false}
        enablePan={false}
        autoRotate={selectedService === null}
        autoRotateSpeed={0.5}
      />
      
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

        {/* 3D Text on central sphere */}
        <Text
          position={[0, 0, 1.1]}
          fontSize={0.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#000000"
        >
          BCL
        </Text>

        {/* Service nodes */}
        {services.map((service, index) => (
          <ServiceNode
            key={index}
            service={service}
            index={index}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            orbitRef={orbitRef}
          />
        ))}

        {/* Orbit rings */}
        {[3, 5, 7].map((radius, index) => (
          <mesh key={index} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, 0.02, 16, 100]} />
            <meshBasicMaterial color="#ffffff" opacity={0.1} transparent />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function Act5Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<number | null>(null);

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
      id="services"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black py-32 px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#00d4ff]">
            Solutions
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
            Click on any node to explore our services
          </p>
        </div>

        {/* 3D Orbit Visualization */}
        <div className="h-[600px] mb-16">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 3, 10]} />
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
            <ServiceOrbit 
              selectedService={selectedService}
              setSelectedService={setSelectedService}
            />
          </Canvas>
        </div>

        {/* Instructions */}
        <div className="text-center text-white/50 text-sm">
          {selectedService === null ? (
            <p>🖱️ Click any node to explore • Drag to rotate view</p>
          ) : (
            <p>Click the node again to return to overview</p>
          )}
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