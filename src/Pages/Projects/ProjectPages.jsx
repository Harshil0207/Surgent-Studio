import React, { useState, useRef, useEffect } from 'react';
import { cardContents } from '../../Components/Project';
import FullLogo from '../../Components/FullLogo';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
const FILTERS = ['ALL', 'GAME', 'FILM'];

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

const ProjectPages = () => {
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const cardRefs = useRef([]);

  useEffect(() => {
    // Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.08,
      smooth: true,
      direction: 'vertical',
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    cardRefs.current.forEach((el) => {
      if (!el) return;
      const observer = new window.IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: 'power3.out',
              overwrite: 'auto',
            });
            observer.unobserve(el);
          }
        },
        { threshold: 0.2 }
      );
      gsap.set(el, { opacity: 0, y: 40, scale: 0.95 });
      observer.observe(el);
    });
  }, [selectedFilter]);

  const filteredCards = selectedFilter === 'ALL'
    ? cardContents
    : cardContents.filter(card => card.description.toUpperCase() === selectedFilter);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white px-4 py-16 overflow-hidden">
      {/* Fullscreen Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ minHeight: '100vh', minWidth: '100vw', filter: 'brightness(0.7) contrast(1.2) saturate(1.1)' }}
      >
        <source src="https://cdn.sanity.io/files/eto2856s/production/c4a6a5b0ec5fa35eb5ad1f124e48acd5b1c8749c.mp4" type="video/mp4" />
      </video>
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />
      {/* Projects pill - moved up and styled */}
      <div className="inline-block border border-white/20 rounded-full px-8 py-3 backdrop-blur-sm relative overflow-hidden mt-12 mb-8 z-20 shadow-lg">
        <h2 className="relative text-xl font-bold text-white tracking-widest uppercase drop-shadow-lg">
          Projects
        </h2>
      </div>
      {/* Filter Bar */}
      
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full">
        <h1 className="text-9xl font-black mb-6 tracking-tight drop-shadow-2xl uppercase">Our Works</h1>
      </div>
      <div className="flex space-x-4 mb-12 z-20">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-6 py-2 rounded-full border transition-all duration-200 font-semibold uppercase tracking-wider text-sm focus:outline-none backdrop-blur-md
              ${selectedFilter === filter
                ? 'bg-white text-black border-white shadow-lg'
                : 'bg-black/40 text-white border-white/20 hover:bg-white/10'}
            `}
          >
            {filter}
          </button>
        ))}
      </div>
      <div>
        {/* 3x3 Card Grid */}
        {(() => {
          const filteredCards = selectedFilter === 'ALL'
            ? cardContents
            : cardContents.filter(card => card.description.toUpperCase() === selectedFilter);
          return (
            <div className="w-full min-h-screen flex justify-center items-center bg-black py-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full">
                {filteredCards.slice(0, 9).map((card, idx) => (
                  <div
                    key={idx}
                    ref={el => cardRefs.current[idx] = el}
                    className="rounded-2xl overflow-hidden shadow-2xl bg-black/80 border border-white/20 relative flex flex-col justify-end"
                    style={{ minHeight: '32rem', maxHeight: '36rem', width: '100%' }}
                  >
                    <div className="relative w-full h-full min-h-[28rem]">
                      <img
                        src={card.img}
                        alt={card.title}
                        className="w-full h-full object-cover"
                        style={{ display: 'block', minHeight: '28rem', maxHeight: '36rem' }}
                      />
                      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-4 flex flex-col items-center">
                        <h3 className="text-2xl font-bold text-white mb-1 text-center w-full truncate">{card.title}</h3>
                        <span className="text-base uppercase tracking-wider text-white/80">{card.description}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
      <div>
      <Separator />
        <FullLogo />
      </div>
    </div>
  );
};

export default ProjectPages; 