import React, { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';

const Details = () => {
  const imageRef = useRef(null);
  const textRef = useRef(null);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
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

  // Enhanced GSAP fade-in animation for image and text
  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(imageRef.current, 
        { opacity: 0, y: 80, scale: 0.8, rotationY: -15 }, 
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          rotationY: 0,
          duration: 1.5, 
          ease: 'power3.out',
          delay: 0.2
        }
      );
    }
    if (textRef.current) {
      gsap.fromTo(textRef.current, 
        { opacity: 0, y: 80, x: 60 }, 
        { 
          opacity: 1, 
          y: 0, 
          x: 0, 
          duration: 1.5, 
          delay: 0.6, 
          ease: 'power3.out' 
        }
      );
    }
  }, []);

  // Enhanced GSAP hover effect for image with smooth transitions
  const handleImageHover = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        maxWidth: '100%',
        height: '85vh',
        borderRadius: 0,
        scale: 1.05,
        rotationY: 5,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: function() {
          // Add subtle shadow effect during hover
          gsap.set(imageRef.current, {
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
          });
        }
      });
    }
  };
  
  const handleImageLeave = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        maxWidth: '40rem',
        height: '70vh',
        borderRadius: '1rem',
        scale: 1,
        rotationY: 0,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: function() {
          // Restore original shadow
          gsap.set(imageRef.current, {
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          });
        }
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>
      
      {/* Left: Image */}
      <div className="flex-1 flex items-center justify-center p-12 relative">
        <img
          ref={imageRef}
          src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F4a796d5bd558809ed5032a86ce4290ae700cbf00-6893x4480.png%3Frect%3D1207%2C0%2C4480%2C4480%26w%3D1280%26h%3D1280%26dpr%3D2&w=1920&q=75"
          alt="About Visual"
          className="w-full max-w-2xl h-[70vh] object-cover rounded-2xl shadow-2xl cursor-pointer transform-gpu will-change-transform"
          onMouseEnter={handleImageHover}
          onMouseLeave={handleImageLeave}
        />
      </div>
      
      {/* Separator */}
      <div className="w-px bg-gradient-to-b from-transparent via-white/20 to-transparent mx-8" />
      
      {/* Right: Text */}
      <div ref={textRef} className="flex-1 flex flex-col justify-center p-12 space-y-8">
        <div className="space-y-6">
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-none">
            About
            <span className="block text-4xl md:text-5xl font-light text-white/60 mt-2">
              Surgent Studios
            </span>
          </h2>
          
          <div className="space-y-6 text-lg text-white/80 leading-relaxed max-w-2xl">
            <p className="uppercase tracking-wider font-medium">
              Surgent Studios is dedicated to building worlds that transcend the media they inhabit. Our unique approach to creativity blends storytelling, technology, and artistry to deliver unforgettable experiences.
            </p>
            
            <p className="uppercase tracking-wider font-medium">
              From games to films and beyond, we believe in the power of imagination and innovation. Our team is passionate about pushing boundaries and creating work that inspires audiences around the globe.
            </p>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-sm text-white/60 uppercase tracking-wider">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10+</div>
              <div className="text-sm text-white/60 uppercase tracking-wider">Years</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-sm text-white/60 uppercase tracking-wider">Passion</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;