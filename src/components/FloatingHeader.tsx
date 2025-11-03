"use client";

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';

export default function FloatingHeader() {
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const blur = useTransform(scrollYProgress, [0, 0.1], [0, 10]);

  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'philosophy', label: 'Philosophy' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'team', label: 'Team' },
    { id: 'services', label: 'Services' },
    { id: 'alumni', label: 'Alumni' },
    { id: 'cta', label: 'Contact' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.header
      style={{ opacity }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90vw] max-w-5xl"
    >
      <motion.div
        style={{
          backdropFilter: blur.get() > 0 ? `blur(${blur.get()}px)` : 'none',
        }}
        className="relative bg-white/5 border border-white/10 rounded-full px-6 py-3 shadow-2xl"
      >
        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-bcl-gold/10 via-transparent to-bcl-cyan/10 rounded-full" />
        
        {/* Glow effect */}
        <div className="absolute -inset-[1px] bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-full opacity-20 blur-sm" />

        <div className="relative flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold to-bcl-cyan hover:scale-110 transition-transform duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            BCL
          </motion.button>

          {/* Navigation Dock */}
          <nav className="flex items-center gap-1 bg-bcl-charcoal/30 backdrop-blur-md rounded-full px-3 py-2 border border-white/5">
            {sections.slice(1).map(({ id, label }) => (
              <motion.button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  activeSection === id
                    ? 'text-bcl-black'
                    : 'text-white/70 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeSection === id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </motion.button>
            ))}
          </nav>

          {/* CTA Button */}
          <motion.button
            onClick={() => scrollToSection('cta')}
            className="relative px-6 py-2 bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-full text-bcl-black font-semibold text-sm hover:shadow-lg hover:shadow-bcl-gold/50 transition-all duration-300 overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Start Project</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </motion.button>
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-bcl-gold/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 20 - 10],
                y: [0, Math.random() * 20 - 10],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
}