import React, { useState, useRef, useEffect } from 'react'
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";
import gsap from 'gsap';



const Values = () => {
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
                            <h2 className="relative text-2xl font-bold text-white tracking-widest uppercase">
                                Values
                            </h2>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <h2 className="text-7xl font-black text-white tracking-tight leading-none">
                                    Our
                                    <span className="block text-6xl font-light text-white/80 mt-2">
                                        Values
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

            {/* Right Section - 2x2 Grid of Cards */}
            <div className="flex-1 flex items-center justify-center p-12 relative">
                {/* Right Vertical Line */}
                <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                <div className="grid grid-cols-2 grid-rows-2 gap-8 w-full max-w-5xl">
                  <div className="bg-gradient-to-br  rounded-3xl p-1 shadow-2xl">
                    <div className="bg-gray-900 rounded-xl h-full  p-6 flex flex-col justify-center items-center">
                      <h3 className="text-2xl font-bold text-white mb-2">Immerse</h3>
                      <p className="text-white/80 text-center">Our stories are an escape. We want you to embrace the unbeatable feeling of being completely engrossed and transported.</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br  rounded-3xl p-1 shadow-2xl">
                    <div className="bg-gray-900 rounded-xl h-full p-6 flex flex-col justify-center items-center">
                      <h3 className="text-2xl font-bold text-white mb-2">Illuminate</h3>
                      <p className="text-white/80 text-center">We’re driven to explore unique perspectives in search of what makes us all human, refusing to shy away from the issues that shape our world today.</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br rounded-3xl p-1 shadow-2xl">
                    <div className="bg-gray-900 rounded-xl h-full p-6 flex flex-col justify-center items-center">
                      <h3 className="text-2xl font-bold text-white mb-2">Inspire</h3>
                      <p className="text-white/80 text-center">We envision worlds in which anything is possible. Open and inviting, they create space for everyone to push through. This is how we embrace change.</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br  rounded-3xl bg-white p-1 shadow-2xl">
                    <div className="bg-white rounded-xl h-full p-6 flex flex-col justify-center items-center">
                      <h3 className="text-2xl font-bold text-black mb-2">Join our team</h3>
                      <p className="text-black/80 text-center">Do you share our values? Consider joining the team at Surgent and help us make our vision a reality.</p>
                    </div>
                  </div>
                </div>
            </div>
        </div>
    )
}

export default Values