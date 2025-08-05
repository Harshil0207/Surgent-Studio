import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [showImage, setShowImage] = useState(true);
  const videoRef = useRef(null);
  const h1Ref = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowImage(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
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

    // Update ScrollTrigger on Lenis scroll
    lenis.on('scroll', ScrollTrigger.update);

    // GSAP ScrollTrigger animation for h1 movement to fixed position
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: (self) => {
          // When animation completes, make the element fixed
          // if (self.progress >= 0.99) {
          //   gsap.set(h1Ref.current, {
          //     position: 'fixed',
          //     top: '2rem',
          //     left: '2rem',
          //     zIndex: 1000,
          //     scale: 0.4,
          //     x: 0,
          //     y: 0
          //   });
          // }
        }
      }
    });

    // tl.to(h1Ref.current, {
    //   x: '-45vw',
    //   // y: '-35vh',
    //   scale: 0.4,
    //   duration: 1,
    //   ease: 'power2.out'
    // });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Primary Video Background with Enhanced Styling */}
      <div className="absolute inset-0 transform scale-110">
        <iframe
          ref={videoRef}
          src="https://player.vimeo.com/video/1028463497?h=1822b92732&muted=1&autoplay=1&loop=1&transparent=0&background=1&app_id=122963"
          className={`w-full h-full object-cover filter brightness-75 contrast-125 saturate-110 transition-opacity duration-1000 ${showImage ? 'opacity-0' : 'opacity-100'}`}
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Background Video"
          style={{
            transform: 'scale(1.1)',
            filter: 'brightness(1) contrast(1.3) saturate(1.2) hue-rotate(5deg)',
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

      {/* Content */}
      {/* Top Left Positioned Heading */}
      <h1
        ref={h1Ref}
        className="absolute top-15 left-16 text-6xl md:text-8xl font-black mb-8 tracking-tight leading-tight transform-gpu will-change-transform text-left z-20 max-w-4xl"
        style={{
          background: 'linear-gradient(195deg, rgba(255,255,255,0.9), rgba(255,255,255,0.6), rgba(255,255,255,0.3))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          mixBlendMode: 'overlay',
          filter: 'drop-shadow(0 0 160px rgba(255,255,255,0.9)) brightness(2)',
        }}
      >
        SURGENT
        <span
          className="block text-4xl md:text-6xl font-light mt-4"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.5), rgba(255,255,255,0.2))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mixBlendMode: 'overlay',
          }}
        >
          STUDIOS
        </span>
      </h1>

      {/* Bottom Right Positioned Description */}
      <p className="absolute bottom-25 right-16 text-xl md:text-3xl text-white/90 max-w-lg uppercase leading tracking-wide text-center z-20">
        Surgent Studios brings a pioneering
        philosophy to storytelling across
        film, television, games and emerging
        platforms.
      </p>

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

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export default Hero