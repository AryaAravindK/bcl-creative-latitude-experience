"use client";

import { useEffect, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import GlobalCameraController from './GlobalCameraController';
import ParticleSystemAct1 from './3d/ParticleSystemAct1';
import GlassPanelsAct2 from './3d/GlassPanelsAct2';
import ProjectBubblesAct3 from './3d/ProjectBubblesAct3';
import TeamPrismsAct4 from './3d/TeamPrismsAct4';
import ServiceOrbitAct5 from './3d/ServiceOrbitAct5';
import FloatingBookAct6 from './3d/FloatingBookAct6';
import FinaleGlobeAct7 from './3d/FinaleGlobeAct7';

export default function ThreeJSBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={75} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
        <pointLight position={[0, 10, 0]} intensity={0.3} color="#ffffff" />
        
        {/* Global Camera Controller */}
        <GlobalCameraController scrollY={scrollY} />
        
        {/* 3D Elements for Each Act */}
        <Suspense fallback={null}>
          <ParticleSystemAct1 scrollY={scrollY} />
          <GlassPanelsAct2 scrollY={scrollY} />
          <ProjectBubblesAct3 scrollY={scrollY} />
          <TeamPrismsAct4 scrollY={scrollY} />
          <ServiceOrbitAct5 scrollY={scrollY} />
          <FloatingBookAct6 scrollY={scrollY} />
          <FinaleGlobeAct7 scrollY={scrollY} />
        </Suspense>
      </Canvas>
    </div>
  );
}