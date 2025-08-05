import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Careers = () => {
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    // GSAP animations for fade-in effects
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.fromTo(headingRef.current, 
      { opacity: 0, y: 60, scale: 0.9 }, 
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo(textRef.current, 
      { opacity: 0, y: 40, x: -20 }, 
      { opacity: 1, y: 0, x: 0, duration: 1, ease: 'power3.out' }, 
      '-=0.5'
    )
    .fromTo(buttonRef.current, 
      { opacity: 0, y: 30, scale: 0.8 }, 
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }, 
      '-=0.3'
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F04f0807cdca4e14466de9d329a0170b977d9f65e-1920x1080.png%3Fw%3D2560%26h%3D1440&w=1920&q=75"
          alt="Careers Background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      
      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl space-y-8">
          {/* Badge */}
          <div className="inline-block">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 uppercase tracking-wider">
              We're Hiring
            </span>
          </div>
          
          {/* Main Heading */}
          <div ref={headingRef} className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none">
              Latest
              <span className="block text-4xl md:text-6xl lg:text-7xl font-light text-white/80 mt-2">
                Opportunities
              </span>
            </h1>
          </div>
          
          {/* Description */}
          <div ref={textRef} className="max-w-2xl space-y-6">
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed tracking-wide">
              Join our team of creative visionaries and technical innovators. We're looking for passionate individuals who share our commitment to pushing the boundaries of storytelling and technology.
            </p>
            
           
          </div>
          
          {/* CTA Button */}
          <div ref={buttonRef} className="pt-4">
            <button className="group relative inline-flex items-center px-8 py-4 bg-white text-black font-bold tracking-wider uppercase rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <span className="relative z-10">View Open Positions</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-white group-hover:bg-transparent transition-colors duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">View Open Positions</span>
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">15+</div>
              <div className="text-sm text-white/60 uppercase tracking-wider">Open Positions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Remote</div>
              <div className="text-sm text-white/60 uppercase tracking-wider">Friendly</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Global</div>
              <div className="text-sm text-white/60 uppercase tracking-wider">Team</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-white/10 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-20 w-24 h-24 border border-white/5 rounded-full animate-pulse delay-1000" />
    </div>
  );
};

export default Careers;
