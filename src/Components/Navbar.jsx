import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        // ? 'border-b border-white/20' 
        // : 'border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-end items-center">
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="about" className="text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="projects" className="text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase relative group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="news" className="text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase relative group">
              News
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="contact" className="text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="careers" className="text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase relative group">
              Careers
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 mt-4' 
            : 'max-h-0 opacity-0 mt-0'
        } overflow-hidden`}>
          <ul className="bg-black/80 backdrop-blur-lg rounded-xl border border-white/10 p-6 space-y-2 flex flex-col">
            <li>
              <Link 
                to="#about"
                className="block text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase py-2 border-b border-white/10 hover:border-white/30"
                onClick={() => setIsMobileMenuOpen(false)}
              >About</Link>
            </li>
            <li>
              <Link 
                to="#projects"
                className="block text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase py-2 border-b border-white/10 hover:border-white/30"
                onClick={() => setIsMobileMenuOpen(false)}
              >Projects</Link>
            </li>
            <li>
              <Link 
                to="#news"
                className="block text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase py-2 border-b border-white/10 hover:border-white/30"
                onClick={() => setIsMobileMenuOpen(false)}
              >News</Link>
            </li>
            <li>
              <Link 
                to="#contact"
                className="block text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase py-2 border-b border-white/10 hover:border-white/30"
                onClick={() => setIsMobileMenuOpen(false)}
              >Contact</Link>
            </li>
            <li>
              <Link 
                to="#careers"
                className="block text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wider uppercase py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >Careers</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

{/* <div className="relative z-30 w-full mt-[500px]">
<div className="grid grid-cols-2 md:grid-cols-5 gap-6 w-fit bg-black p-8 rounded-lg mx-auto">
  <img src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F4cb9fc2433a18a35a7082637aa44f2bdb59ec0d2-3840x2160.jpg%3Frect%3D1110%2C0%2C1620%2C2160%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75" alt="" className="w-[360px] h-[480px] object-cover" />
  <img src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2Fc199684f8523e58cdc0ea0eecdb75f95805489da-994x1493.png%3Frect%3D0%2C85%2C994%2C1325%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75" alt="" className="w-[360px] h-[480px] object-cover" />
  <img src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F96d70016e3d1437f24b034a81396fb8a9675ce4c-994x1493.png%3Frect%3D0%2C85%2C994%2C1325%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75" alt="" className="w-[360px] h-[480px] object-cover" />
  <img src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F44d1d523217232b5a222682e0938a7e6668f81cb-5913x3942.jpg%3Frect%3D1479%2C0%2C2957%2C3942%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75" alt="" className="w-[360px] h-[480px] object-cover" />
  <img src="https://www.surgentstudios.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Feto2856s%2Fproduction%2F5fb3bd716319f9f760e652471d5663e7b05430c1-1920x1080.tif%3Frect%3D555%2C0%2C810%2C1080%26w%3D360%26h%3D480%26dpr%3D2&w=384&q=75" alt="" className="w-[360px] h-[480px] object-cover" />
</div>
</div> */}
