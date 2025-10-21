"use client";

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundSystem() {
  const [isMuted, setIsMuted] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Check localStorage for saved preference
    const savedMuteState = localStorage.getItem('bcl-sound-muted');
    if (savedMuteState !== null) {
      setIsMuted(savedMuteState === 'true');
    }
  }, []);

  useEffect(() => {
    // Save mute preference
    localStorage.setItem('bcl-sound-muted', isMuted.toString());

    if (!isMuted) {
      initAudio();
    } else {
      stopAudio();
    }

    return () => stopAudio();
  }, [isMuted]);

  const initAudio = () => {
    if (typeof window === 'undefined') return;

    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create ambient hum
      oscillatorRef.current = audioContextRef.current.createOscillator();
      gainNodeRef.current = audioContextRef.current.createGain();

      oscillatorRef.current.type = 'sine';
      oscillatorRef.current.frequency.setValueAtTime(110, audioContextRef.current.currentTime); // Low ambient hum
      
      gainNodeRef.current.gain.setValueAtTime(0.03, audioContextRef.current.currentTime); // Very subtle

      oscillatorRef.current.connect(gainNodeRef.current);
      gainNodeRef.current.connect(audioContextRef.current.destination);
      
      oscillatorRef.current.start();

      // Modulate with scroll
      const handleScroll = () => {
        if (!gainNodeRef.current || !oscillatorRef.current || !audioContextRef.current) return;
        
        const scrollPercentage = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        const newFrequency = 110 + (scrollPercentage * 50); // Modulate frequency based on scroll
        oscillatorRef.current.frequency.setValueAtTime(newFrequency, audioContextRef.current.currentTime);
      };

      window.addEventListener('scroll', handleScroll);

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    } catch (error) {
      console.error('Audio initialization failed:', error);
    }
  };

  const stopAudio = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
      } catch (e) {
        // Already stopped
      }
      oscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const playClickSound = () => {
    if (isMuted || !audioContextRef.current) return;

    try {
      const clickOsc = audioContextRef.current.createOscillator();
      const clickGain = audioContextRef.current.createGain();

      clickOsc.frequency.setValueAtTime(800, audioContextRef.current.currentTime);
      clickGain.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
      clickGain.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.1);

      clickOsc.connect(clickGain);
      clickGain.connect(audioContextRef.current.destination);

      clickOsc.start();
      clickOsc.stop(audioContextRef.current.currentTime + 0.1);
    } catch (error) {
      console.error('Click sound failed:', error);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('[role="button"]')) {
        playClickSound();
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [isMuted]);

  return (
    <button
      onClick={() => setIsMuted(!isMuted)}
      className="fixed bottom-8 right-8 z-[9998] p-4 bg-bcl-gold/20 backdrop-blur-sm border-2 border-bcl-gold rounded-full hover:bg-bcl-gold hover:scale-110 transition-all duration-300 group shadow-lg"
      aria-label={isMuted ? "Unmute sound" : "Mute sound"}
    >
      {isMuted ? (
        <VolumeX className="w-6 h-6 text-bcl-gold group-hover:text-bcl-black transition-colors duration-300" />
      ) : (
        <Volume2 className="w-6 h-6 text-bcl-gold group-hover:text-bcl-black transition-colors duration-300" />
      )}
    </button>
  );
}
