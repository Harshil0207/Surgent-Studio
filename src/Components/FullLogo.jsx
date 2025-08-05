import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FullLogo = () => {
  const textRef = useRef(null);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Enhanced GSAP animation for text entrance
    gsap.fromTo(textRef.current, 
      { 
        opacity: 0, 
        scale: 0.5, 
        y: 150,
        rotationY: -30,
        filter: 'blur(20px)'
      }, 
      { 
        opacity: 1, 
        scale: 1, 
        y: 0, 
        rotationY: 0,
        filter: 'blur(0px)',
        duration: 2, 
        ease: 'power3.out',
        delay: 0.5
      }
    );

    // Continuous floating animation
    gsap.to(textRef.current, {
      y: -20,
      duration: 3,
      ease: 'power2.inOut',
      repeat: -1,
      yoyo: true,
      delay: 2.5
    });
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Primary Video Background with Enhanced Styling */}
      <div className="absolute inset-0 transform scale-110">
        <iframe
          ref={videoRef}
          src="https://player.vimeo.com/video/1028463497?h=1822b92732&muted=1&autoplay=1&loop=1&transparent=0&background=1&app_id=122963"
          className="w-full h-full object-cover filter brightness-75 contrast-125 saturate-110"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Full Logo Video"
          style={{
            transform: 'scale(1.1)',
            filter: 'brightness(0.7) contrast(1.3) saturate(1.2) hue-rotate(5deg)',
          }}
        />
      </div>
      
      {/* Secondary Video Layer for Depth with Blur Effect */}
      <div className="absolute inset-0 opacity-20 transform scale-105">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{
            filter: 'blur(2px) brightness(0.8) contrast(1.1)',
            transform: 'scale(1.05)',
          }}
        >
          <source src="https://player.vimeo.com/video/1028463497?h=1822b92732&muted=1&autoplay=1&loop=1&transparent=0&background=1&app_id=122963" type="video/mp4" />
        </video>
      </div>
      
      {/* Enhanced Overlay with Multiple Gradient Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent" />
      
      {/* Animated Background Pattern with Enhanced Styling */}
      <div className="absolute inset-0 opacity-15">
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_60%)] animate-pulse"
          style={{
            animationDuration: '4s',
            animationTimingFunction: 'ease-in-out',
          }}
        />
      </div>
      
      {/* Text with Enhanced Video Masking Effect */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <h1 
          ref={textRef}
          className="text-8xl md:text-[120px] lg:text-[140px] xl:text-[160px] font-black uppercase tracking-tight select-none relative transform-gpu will-change-transform"
          style={{
            background: 'url(https://player.vimeo.com/video/1028463497?h=1822b92732&muted=1&autoplay=1&loop=1&transparent=0&background=1&app_id=122963)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 50px rgba(255,255,255,0.5)) brightness(1.2)',
          }}
        >
          SURGENT
        </h1>
      </div>
      
      {/* Enhanced Glow Effects with Multiple Layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent pointer-events-none" />
      
      {/* Animated Floating Particles with Enhanced Styling */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-white/40 rounded-full animate-pulse shadow-lg" 
             style={{ animationDuration: '3s' }} />
        <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-white/50 rounded-full animate-pulse delay-1000 shadow-md" 
             style={{ animationDuration: '2.5s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-white/30 rounded-full animate-pulse delay-2000 shadow-lg" 
             style={{ animationDuration: '3.5s' }} />
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-white/45 rounded-full animate-pulse delay-1500 shadow-sm" 
             style={{ animationDuration: '2s' }} />
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-white/25 rounded-full animate-pulse delay-3000 shadow-md" 
             style={{ animationDuration: '4s' }} />
      </div>
      
      {/* Decorative Lines with Enhanced Styling */}
      <div className="absolute top-20 left-20 w-40 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent shadow-sm" />
      <div className="absolute bottom-20 right-20 w-40 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent shadow-sm" />
      <div className="absolute top-1/2 left-10 w-px h-40 bg-gradient-to-b from-transparent via-white/30 to-transparent shadow-sm" />
      <div className="absolute top-1/2 right-10 w-px h-40 bg-gradient-to-b from-transparent via-white/30 to-transparent shadow-sm" />
    </div>
  );
};

export default FullLogo;