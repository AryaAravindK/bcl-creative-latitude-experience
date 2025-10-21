"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Act2Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    itemsRef.current.forEach((item, index) => {
      if (!item) return;

      gsap.fromTo(
        item,
        {
          opacity: 0,
          x: -100,
          rotateY: -45,
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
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
      className="relative w-full min-h-screen bg-gradient-to-b from-bcl-black via-bcl-charcoal to-bcl-black py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl md:text-8xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold to-bcl-cyan">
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
              className="group relative bg-bcl-charcoal/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-bcl-gold/50 transition-all duration-500 transform hover:scale-105"
              style={{ perspective: '1000px' }}
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-3xl font-bold text-bcl-gold mb-4">
                {item.title}
              </h3>
              <p className="text-lg text-white/80 leading-relaxed">
                {item.description}
              </p>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-bcl-cyan/20 rounded-full blur-2xl group-hover:bg-bcl-gold/30 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Floating workspace items */}
        <div className="mt-32 relative h-64">
          <div className="absolute top-0 left-1/4 w-32 h-32 opacity-20 animate-float">
            <div className="w-full h-full bg-gradient-to-br from-bcl-gold to-bcl-cyan rounded-lg transform rotate-12" />
          </div>
          <div className="absolute bottom-0 right-1/4 w-24 h-24 opacity-20 animate-float-delayed">
            <div className="w-full h-full bg-gradient-to-br from-bcl-cyan to-bcl-gold rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
