"use client";

import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import FloatingHeader from '@/components/FloatingHeader';
import Act1Hero from '@/components/Act1Hero';
import Act1_5Hyperspeed from '@/components/Act1_5Hyperspeed';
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
      <FloatingHeader />
      
      <main className="relative w-full">
        <div id="hero">
          <Act1Hero />
        </div>
        <div id="hyperspeed">
          <Act1_5Hyperspeed />
        </div>
        <div id="philosophy">
          <Act2Philosophy />
        </div>
        <div id="portfolio">
          <Act3Portfolio />
        </div>
        <div id="team">
          <Act4Team />
        </div>
        <div id="services">
          <Act5Services />
        </div>
        <div id="alumni">
          <Act6Alumni />
        </div>
        <div id="cta">
          <Act7CTA />
        </div>
      </main>
    </SmoothScroll>
  );
}