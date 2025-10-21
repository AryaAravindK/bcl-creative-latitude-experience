"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Act6Alumni() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      title: "Class of 2015",
      subtitle: "Where Dreams Began",
      content: "Every journey starts with a single step. For the Class of 2015, that step was filled with hope, ambition, and endless possibilities.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
      testimonial: "BCL captured our story in a way that brought tears to our eyes."
    },
    {
      title: "The Golden Years",
      subtitle: "Memories That Last",
      content: "Through laughter, challenges, and triumphs, these moments shaped who we became. Each face tells a story worth remembering.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop",
      testimonial: "Our alumni memoir became a treasured keepsake for generations."
    },
    {
      title: "Legacy Forward",
      subtitle: "Inspiring Tomorrow",
      content: "The bonds formed here transcend time. These stories inspire the next generation to dream bigger and reach higher.",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop",
      testimonial: "A beautiful tribute to our shared history and bright future."
    }
  ];

  useEffect(() => {
    if (!sectionRef.current || !bookRef.current) return;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 50%',
      onEnter: () => {
        gsap.to(bookRef.current, {
          rotateY: 0,
          scale: 1,
          duration: 1.5,
          ease: 'power3.out'
        });
      }
    });
  }, []);

  useEffect(() => {
    if (!bookRef.current) return;

    gsap.to('.page-content', {
      opacity: 0,
      x: -50,
      duration: 0.3,
      onComplete: () => {
        gsap.to('.page-content', {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    });
  }, [currentPage]);

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-bcl-black via-bcl-charcoal to-bcl-black py-32 px-8 flex items-center justify-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold to-bcl-cyan">
            Alumni Memoirs
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
            We help you relive the stories that made you
          </p>
        </div>

        {/* Book Container */}
        <div
          ref={bookRef}
          className="relative max-w-5xl mx-auto perspective-[2000px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative bg-bcl-charcoal rounded-2xl shadow-2xl overflow-hidden border-4 border-bcl-gold/30">
            {/* Book Pages */}
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
              {/* Left Page - Image */}
              <div className="relative overflow-hidden bg-bcl-black">
                <Image
                  src={pages[currentPage].image}
                  alt={pages[currentPage].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bcl-charcoal/50" />
              </div>

              {/* Right Page - Content */}
              <div className="page-content p-12 flex flex-col justify-between bg-gradient-to-br from-bcl-charcoal to-bcl-black">
                <div>
                  <h3 className="text-4xl font-bold text-bcl-gold mb-3">
                    {pages[currentPage].title}
                  </h3>
                  <p className="text-xl text-bcl-cyan mb-6 font-semibold">
                    {pages[currentPage].subtitle}
                  </p>
                  <p className="text-lg text-white/80 leading-relaxed mb-8">
                    {pages[currentPage].content}
                  </p>
                  
                  {/* Testimonial */}
                  <div className="border-l-4 border-bcl-gold pl-6 py-4">
                    <p className="text-white/90 italic text-lg">
                      "{pages[currentPage].testimonial}"
                    </p>
                  </div>
                </div>

                {/* Page Navigation */}
                <div className="flex items-center justify-between mt-8">
                  <button
                    onClick={prevPage}
                    disabled={currentPage === 0}
                    className="px-6 py-3 bg-bcl-gold/20 border-2 border-bcl-gold rounded-lg text-white font-semibold hover:bg-bcl-gold hover:text-bcl-black transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    ← Previous
                  </button>
                  
                  <div className="flex gap-2">
                    {pages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPage(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          currentPage === index
                            ? 'bg-bcl-gold w-8'
                            : 'bg-white/30 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={nextPage}
                    disabled={currentPage === pages.length - 1}
                    className="px-6 py-3 bg-bcl-cyan/20 border-2 border-bcl-cyan rounded-lg text-white font-semibold hover:bg-bcl-cyan hover:text-bcl-black transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>

            {/* Book spine effect */}
            <div className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-bcl-gold via-bcl-cyan to-bcl-gold opacity-50" />
          </div>

          {/* Dust particles effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-bcl-gold/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* Warm lighting for emotional tone */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-bcl-gold/10 rounded-full blur-[150px]" />
        </div>
      </div>
    </section>
  );
}
