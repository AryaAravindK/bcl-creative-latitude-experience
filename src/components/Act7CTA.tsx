"use client";

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function GlowingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.1;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial
        color="#d4af37"
        emissive="#d4af37"
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

export default function Act7CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      '.cta-text',
      { opacity: 0, y: 100, scale: 0.8 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        }
      }
    );
  }, []);

  useEffect(() => {
    if (!formRef.current) return;

    if (showForm) {
      gsap.fromTo(
        formRef.current,
        { x: '100%', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, [showForm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    alert('Thank you! We\'ll be in touch soon.');
    setShowForm(false);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-bcl-black via-bcl-charcoal to-bcl-black flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} />
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
          <GlowingSphere />
        </Canvas>
      </div>

      {/* Sunrise gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-bcl-gold/20 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <div className="cta-text">
          <h2 className="text-6xl md:text-9xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-bcl-gold via-white to-bcl-cyan leading-tight">
            Your Story<br />Deserves to Be Seen
          </h2>
          
          <p className="text-2xl md:text-3xl text-white/80 mb-12 leading-relaxed">
            Let's create your latitude
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="group relative px-12 py-6 bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-full text-bcl-black text-xl font-bold hover:scale-110 transition-all duration-500 shadow-2xl hover:shadow-bcl-gold/50 overflow-hidden"
          >
            <span className="relative z-10">Start a Project</span>
            
            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 group-hover:animate-ping" />
            
            {/* Glow effect */}
            <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-bcl-gold to-bcl-cyan opacity-50 blur-lg group-hover:opacity-75 transition-opacity duration-500" />
          </button>

          {/* Contact info */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-white/60">
            <a href="mailto:hello@bcl.studio" className="hover:text-bcl-gold transition-colors duration-300">
              hello@bcl.studio
            </a>
            <span className="hidden md:block">•</span>
            <a href="tel:+1234567890" className="hover:text-bcl-cyan transition-colors duration-300">
              +1 (234) 567-890
            </a>
          </div>
        </div>
      </div>

      {/* Sliding Contact Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-bcl-black/80 backdrop-blur-sm">
          <div
            ref={formRef}
            className="w-full md:w-[600px] h-full bg-gradient-to-br from-bcl-charcoal to-bcl-black border-l-4 border-bcl-gold p-12 overflow-y-auto shadow-2xl"
          >
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-8 right-8 text-white/60 hover:text-white text-4xl font-light transition-colors duration-300"
            >
              ×
            </button>

            <h3 className="text-4xl font-bold text-bcl-gold mb-4">
              Let's Talk
            </h3>
            <p className="text-white/70 mb-8">
              Tell us about your vision, and we'll help bring it to life.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white/80 mb-2 font-semibold">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-bcl-black/50 border-2 border-white/10 rounded-lg text-white focus:border-bcl-gold focus:outline-none transition-colors duration-300"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-semibold">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-bcl-black/50 border-2 border-white/10 rounded-lg text-white focus:border-bcl-gold focus:outline-none transition-colors duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-semibold">
                  Company / Organization
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-bcl-black/50 border-2 border-white/10 rounded-lg text-white focus:border-bcl-gold focus:outline-none transition-colors duration-300"
                  placeholder="Acme Inc."
                />
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-semibold">
                  Tell Us About Your Project *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-bcl-black/50 border-2 border-white/10 rounded-lg text-white focus:border-bcl-gold focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="I'm looking for..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-bcl-gold to-bcl-cyan rounded-lg text-bcl-black text-lg font-bold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-bcl-gold/50"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-bcl-gold/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>
    </section>
  );
}
