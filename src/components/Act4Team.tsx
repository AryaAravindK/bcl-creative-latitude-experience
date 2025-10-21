"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Act4Team() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedMember, setSelectedMember] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.team-card');
    
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 100,
          rotateX: -45,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          delay: index * 0.1
        }
      );
    });
  }, []);

  const team = [
    {
      name: "Sarah Chen",
      role: "Creative Director",
      quote: "We don't just create ads. We craft emotion.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    },
    {
      name: "Marcus Rodriguez",
      role: "Brand Strategist",
      quote: "Every brand has a story waiting to be told.",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop"
    },
    {
      name: "Elena Volkova",
      role: "Experience Designer",
      quote: "Design is empathy made visible.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
    },
    {
      name: "James Mitchell",
      role: "Motion Director",
      quote: "Motion is the language of modern storytelling.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop"
    },
    {
      name: "Aisha Patel",
      role: "Content Strategist",
      quote: "Words shape worlds. Choose them wisely.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop"
    },
    {
      name: "Oliver Zhang",
      role: "Technical Lead",
      quote: "Technology amplifies creativity, not replaces it.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-bcl-black via-bcl-charcoal/50 to-bcl-black py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold to-bcl-cyan">
            The Humans
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
            Behind every great brand is a team that believes in the power of storytelling
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="team-card group relative cursor-pointer"
              onClick={() => setSelectedMember(selectedMember === index ? null : index)}
              style={{ perspective: '1000px' }}
            >
              <div className="relative h-[400px] rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-bcl-gold transition-all duration-500 transform group-hover:scale-105">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bcl-black via-bcl-black/80 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-bcl-cyan text-sm font-semibold mb-4 tracking-wider uppercase">
                    {member.role}
                  </p>
                  
                  {/* Quote appears on hover/click */}
                  <div className={`transform transition-all duration-500 ${
                    selectedMember === index 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'
                  }`}>
                    <p className="text-white/90 italic text-lg leading-relaxed border-l-2 border-bcl-gold pl-4">
                      "{member.quote}"
                    </p>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
              </div>

              {/* Floating animation */}
              <div className="absolute -top-2 -right-2 w-20 h-20 bg-bcl-cyan/30 rounded-full blur-2xl animate-pulse" />
            </div>
          ))}
        </div>

        {/* Warm lighting effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bcl-gold/5 rounded-full blur-[100px]" />
        </div>
      </div>
    </section>
  );
}
