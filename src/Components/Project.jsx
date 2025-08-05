import React, { useState, useRef, useEffect } from 'react'
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";
import gsap from 'gsap';

export const cardContents = [
  {
    title: 'Tales of Kenzera: ZAU',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F4cb9fc2433a18a35a7082637aa44f2bdb59ec0d2-3840x2160.jpg%3Frect%3D1110%2C0%2C1620%2C2160%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75',
    description: 'Game'
  },
  {
    title: 'Wild Goat Surf',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2Fc199684f8523e58cdc0ea0eecdb75f95805489da-994x1493.png%3Frect%3D0%2C85%2C994%2C1325%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75',
    description: 'Film'
  },
  {
    title: 'Essex Girls',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F96d70016e3d1437f24b034a81396fb8a9675ce4c-994x1493.png%3Frect%3D0%2C85%2C994%2C1325%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75',
    description: 'Film'
  },
  {
    title: 'Measure',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F44d1d523217232b5a222682e0938a7e6668f81cb-5913x3942.jpg%3Frect%3D1479%2C0%2C2957%2C3942%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75',
    description: 'Film'
  },
  {
    title: 'Broken Crumbs',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F5fb3bd716319f9f760e652471d5663e7b05430c1-1920x1080.tif%3Frect%3D555%2C0%2C810%2C1080%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75',
    description: 'Film'
  },
  {
    title: 'NounOurs',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F2a26a3255c2d8ddc59c6236f8de63806549756d9-994x1493.png%3Fw%3D1024%26dpr%3D2&w=1080&q=75',
    description: 'Film'
  },
  {
    title: 'Things Never told my Father',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F97598e8fe85d205e13c29fe753c0aa92c3bfe3bc-2484x1384.png%3Fw%3D1024%26dpr%3D2&w=1920&q=75',
    description: 'Film'
  },
  {
    title: 'The Whale',
    img: 'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2Fb36b64d0f37eaa270a083cd1950fbce34e4a75f9-994x1493.png%3Fw%3D1024%26dpr%3D2&w=1920&q=75',
    description: 'Film'
  }
];

const Project = () => {
  const [cardIndex, setCardIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const mainCardRef = useRef(null);
  const nextCardRef = useRef(null);
  const cardRowRef = useRef(null); // Add ref for card row

  // GSAP animation on card change
  useEffect(() => {
    if (mainCardRef.current) {
      gsap.fromTo(
        mainCardRef.current,
        { x: 80, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
    if (nextCardRef.current) {
      gsap.fromTo(
        nextCardRef.current,
        { x: 80, opacity: 0.5, scale: 0.8 },
        { x: 0, opacity: 0.7, scale: 0.9, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, [cardIndex]);

  const handleNext = () => {
    setCardIndex((prev) => (prev + 1) % cardContents.length);
    // Scroll right by one card width
    if (cardRowRef.current) {
      cardRowRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCardIndex((prev) => (prev - 1 + cardContents.length) % cardContents.length);
    // Scroll left by one card width
    if (cardRowRef.current) {
      cardRowRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const handleCardHover = (cardId) => {
    setHoveredCard(cardId);
  };

  const handleCardLeave = () => {
    setHoveredCard(null);
  };

  return (
    <div className="relative flex min-h-screen bg-black overflow-hidden">
      {/* Top Horizontal Line */}
      
      {/* Bottom Horizontal Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      
      {/* Left Section */}
      <div className="relative w-2/5 p-12 flex flex-col justify-between">
        {/* Left Vertical Line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        
        {/* Right Vertical Line (for left section) */}
        <div className="absolute " />
        
        <div className="space-y-8">
          {/* Top Line with enhanced styling */}
          <div className="relative">
            <div className="h-px bg-gradient-to-r from-white/40 via-white/60 to-white/40 w-full mb-8" />
            <div className="absolute -top-1 left-0 w-4 h-3 bg-white/20 rounded-full blur-sm" />
            <div className="absolute -top-1 right-0 w-4 h-3 bg-white/20 rounded-full blur-sm" />
          </div>
          
          {/* Title Section */}
          <div className="space-y-8">
            <div className="inline-block border border-white/20 rounded-full px-8 py-3 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent" />
              <h1 className="relative text-2xl font-bold text-white tracking-widest uppercase">
                Projects
              </h1>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-7xl font-black text-white tracking-tight leading-none">
                  Selected
                  <span className="block text-6xl font-light text-white/80 mt-2">
                    Work
                  </span>
                </h2>
              </div>
              
              <div className="max-w-lg">
                <p className="text-lg text-white/70 leading-relaxed tracking-wide">
                  Our unique approach to creativity means that the worlds we build transcend the media they inhabit.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={handlePrev} 
            className="group p-4 border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <FaArrowLeftLong className="relative text-white text-xl group-hover:translate-x-[-2px] transition-transform" />
          </button>
          <button 
            onClick={handleNext} 
            className="group p-4 border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <FaArrowRightLong className="relative text-white text-xl group-hover:translate-x-[2px] transition-transform" />
          </button>
        </div>
      </div>
      
      {/* Center Vertical Separator */}
      <div className="relative flex items-center justify-center">
        <div className="w-px h-full bg-gradient-to-b from-transparent via-white/30 to-transparent relative">
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white/40 rounded-full blur-sm" />
          {/* Top accent */}
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white/20 rounded-full" />
          {/* Bottom accent */}
          <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white/20 rounded-full" />
        </div>
      </div>
      
      {/* Right Section - Cards */}
      <div className="flex-1 flex items-center justify-center p-12 relative">
        {/* Right Vertical Line */}
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        
        {/* Horizontal Card Row */}
        <div ref={cardRowRef} className="flex flex-row gap-6 overflow-x-auto scrollbar-hide">
          {cardContents.map((card, idx) => (
            <div 
              key={idx}
              className="group relative w-[280px] h-[500px] rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 bg-black"
              onMouseEnter={() => handleCardHover(idx)}
              onMouseLeave={handleCardLeave}
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 rounded-3xl p-1 pointer-events-none" />
              <div className="relative w-full h-full bg-black rounded-3xl overflow-hidden">
                {/* Video on Hover */}
                {hoveredCard === idx && (
                  <iframe
                    src="https://player.vimeo.com/video/1028463497?h=1822b92732&muted=1&autoplay=1&loop=1&transparent=0&background=1&app_id=122963"
                    className="w-full h-full object-cover transition-opacity duration-300"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title="Card Video"
                  />
                )}
                {/* Static Image when not hovered */}
                {hoveredCard !== idx && card.img && (
                  <img 
                    src={card.img} 
                    alt={card.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                )}
                {/* Card Title Overlay at Bottom */}
                <div className="absolute bottom-0  w-full uppercase py-3 px-4 flex justify-center items-center">
                  <h3 className="text-lg font-bold right-15 text-white text-center w-full truncate ">{card.title}</h3>
                  <h5 className="text-lg font-bold text-white left-15">{card.description}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Project