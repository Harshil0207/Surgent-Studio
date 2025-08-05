import React, { useEffect, useRef } from 'react';
import Story from './Story';
import Values from './Values';
import Photos from './Photos';
import Careers from '../../Components/Careers';
import FullLogo from '../../Components/FullLogo';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';

const Separator = () => (
  <div className="relative w-full h-32 bg-black overflow-hidden">
    {/* Gradient Line */}
    <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    {/* Center Decorative Element */}
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-4">
      <div className="w-2 h-2 bg-white/40 rounded-full" />
      <div className="w-3 h-3 bg-white/60 rounded-full" />
      <div className="w-2 h-2 bg-white/40 rounded-full" />
    </div>
    {/* Side Accents */}
    <div className="absolute top-1/2 left-8 transform -translate-y-1/2 w-1 h-1 bg-white/30 rounded-full" />
    <div className="absolute top-1/2 right-8 transform -translate-y-1/2 w-1 h-1 bg-white/30 rounded-full" />
  </div>
);

const AboutPages = () => {
  const heroRef = useRef(null);
  const pageRef = useRef(null);
  const transitionRef = useRef(null);

  useEffect(() => {
    // Smooth scrolling with Lenis
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 0.8,
      smoothTouch: true,
      touchMultiplier: 1.5,
      infinite: false,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    // Page slide-in transition from top
    if (transitionRef.current) {
      gsap.fromTo(
        transitionRef.current,
        { y: '-100vh', opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out' }
      );
    }
  }, []);

  useEffect(() => {
    // Fade-in animation for hero section
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 60, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out', delay: 0.5 }
      );
    }
  }, []);

  return (
    <div ref={transitionRef} className="min-h-screen w-full">
      <div ref={pageRef} className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-black via-gray-900 to-black">
        {/* Hero Section with Video Background */}
        <div ref={heroRef} className="relative w-full flex items-center justify-center min-h-screen overflow-hidden">
          {/* Video background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 scale-105"
            style={{ minHeight: '100vh', minWidth: '100vw', filter: 'brightness(0.7) contrast(1.2) saturate(1.1)' }}
          >
            <source src="https://cdn.sanity.io/files/eto2856s/production/cba799b0c735fca435debc59943fbe5c8d5c9c9b.mp4" type="video/mp4" />
          </video>
          {/* Animated overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent z-10 pointer-events-none" />
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10 z-10 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.12),transparent_60%)] animate-pulse" style={{ animationDuration: '4s', animationTimingFunction: 'ease-in-out' }} />
          </div>
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <div className="text-white text-center font-black text-3xl md:text-7xl lg:text-8xl leading-tight drop-shadow-2xl uppercase tracking-tight px-2 md:px-0">
              Storytelling<br />across film, tv,<br />
              <div className="flex flex-row items-center justify-center gap-4 mt-4">
                <span className="text-2xl md:text-5xl lg:text-7xl">games</span>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-[90px] md:w-[160px] lg:w-[200px] h-auto rounded-2xl shadow-2xl mx-2 border-2 border-white/20"
                  style={{ maxWidth: '30vw', boxShadow: '0 8px 32px 0 rgba(0,0,0,0.25)' }}
                >
                  <source src="https://cdn.sanity.io/files/eto2856s/production/cba799b0c735fca435debc59943fbe5c8d5c9c9b.mp4" type="video/mp4" />
                </video>
                <span className="text-2xl md:text-5xl lg:text-7xl">And platforms</span>
              </div>
            </div>
          </div>
        </div>
        {/* Main About Story Section */}
        <div className="relative z-10 w-full">
          <Separator />
          <Story />
          <Separator />
          <Values />
          <Separator />
          <Photos />
          <Separator />
          <Careers />
          <Separator />
          <FullLogo />
          <Separator />
        </div>
      </div>
    </div>
  );
};

export default AboutPages;