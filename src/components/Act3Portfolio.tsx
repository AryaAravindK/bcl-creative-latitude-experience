"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Act3Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !scrollContainerRef.current) return;

    const scrollContainer = scrollContainerRef.current;
    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    gsap.to(scrollContainer, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        end: () => `+=${scrollWidth}`,
        invalidateOnRefresh: true
      }
    });
  }, []);

  const projects = [
    {
      title: "Velocity Motors",
      client: "Automotive Brand",
      concept: "Speed Meets Elegance",
      result: "320% increase in engagement",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop"
    },
    {
      title: "Lumina Beauty",
      client: "Cosmetics Launch",
      concept: "Glow From Within",
      result: "Sold out in 48 hours",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop"
    },
    {
      title: "NeoTech Summit",
      client: "Tech Conference",
      concept: "Future Unfolding",
      result: "5000+ attendees",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop"
    },
    {
      title: "Heritage Whiskey",
      client: "Spirits Brand",
      concept: "Timeless Craftsmanship",
      result: "Award-winning campaign",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&h=600&fit=crop"
    },
    {
      title: "Zenith Wellness",
      client: "Health & Fitness",
      concept: "Balance in Motion",
      result: "2M+ social impressions",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-bcl-black"
    >
      <div className="absolute top-16 left-8 z-10">
        <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold to-bcl-cyan">
          The Work
        </h2>
        <p className="text-xl text-white/70 mt-4">
          Experience-first storytelling
        </p>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex items-center h-full gap-8 px-8 pt-48"
      >
        {projects.map((project, index) => (
          <div
            key={index}
            className="group relative flex-shrink-0 w-[600px] h-[500px] cursor-pointer"
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-bcl-gold transition-all duration-500 transform group-hover:scale-105">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bcl-black via-bcl-black/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-bcl-cyan text-sm font-semibold mb-2 tracking-wider uppercase">
                    {project.client}
                  </p>
                  <h3 className="text-4xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-lg text-white/80 mb-2">
                    <span className="text-bcl-gold">Concept:</span> {project.concept}
                  </p>
                  <p className="text-lg text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="text-bcl-gold">Result:</span> {project.result}
                  </p>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
