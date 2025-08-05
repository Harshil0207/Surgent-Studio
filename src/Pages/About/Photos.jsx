import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const images = [
  // Horizontal
  'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F49901bae20eb829afc01683c751a951d65274dea-1920x1080.png%3Fw%3D1280%26dpr%3D2&w=1920&q=75',
  'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2Fb259614a82096547ac3cf40bde3896974939a139-1920x1080.png%3Fw%3D1280%26dpr%3D2&w=1920&q=75',
  // Vertical
  'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2Ffd4a2830d25d25fba0fac8e1783f4d22dbcf8944-1920x1080.png%3Fw%3D1280%26dpr%3D2&w=1920&q=75',
  'https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2Fbd30a83ceb9ab958a6cbf337eb9013398ddfe228-1920x1080.png%3Fw%3D1280%26dpr%3D2&w=1920&q=75',
];

gsap.registerPlugin(ScrollTrigger);

const Photos = () => {
  const imgRefs = useRef([]);

  useEffect(() => {
    imgRefs.current.forEach((img, i) => {
      if (img) {
        gsap.fromTo(
          img,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: img,
              start: 'top 80%',
              end: 'bottom 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black">
      <div className="grid grid-cols-2 grid-rows-2 gap-8 w-full h-full">
        {images.map((src, i) => (
          <img
            key={i}
            ref={el => (imgRefs.current[i] = el)}
            src={src}
            alt={`Surgent Studios ${i}`}
            className="w-full h-full object-cover rounded-2xl shadow-lg opacity-0"
          />
        ))}
      </div>
    </div>
  );
};

export default Photos;
