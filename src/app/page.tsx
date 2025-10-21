"use client";

import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import BCL3DScene from '@/components/BCL3DScene';
import Act1Hero from '@/components/Act1Hero';
import Act2Philosophy from '@/components/Act2Philosophy';
import Act3Portfolio from '@/components/Act3Portfolio';
import Act4Team from '@/components/Act4Team';
import Act5Services from '@/components/Act5Services';
import Act6Alumni from '@/components/Act6Alumni';
import Act7CTA from '@/components/Act7CTA';
import SoundSystem from '@/components/SoundSystem';

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <SoundSystem />
      
      {/* Fixed 3D Background Canvas */}
      <BCL3DScene />
      
      {/* Scrollable Content */}
      <main className="relative z-10 w-full">
        <Act1Hero />
        <Act2Philosophy />
        <Act3Portfolio />
        <Act4Team />
        <Act5Services />
        <Act6Alumni />
        <Act7CTA />
      </main>
    </SmoothScroll>
  );
}