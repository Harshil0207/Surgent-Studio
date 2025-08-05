import React from 'react';
import { FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaArrowUp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-black  to-black text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-black tracking-tight">
                Surgent
                <span className="block text-2xl font-light text-white/60 mt-1">
                  Studios
                </span>
              </h3>
              
              <p className="text-lg text-white/80 leading-relaxed max-w-lg">
                Surgent Studios brings a pioneering philosophy to storytelling across film, television, games and emerging platforms.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white/60 rounded-full" />
                <span className="text-white/70 uppercase tracking-wider text-sm">hello@surgentstudios.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white/60 rounded-full" />
                <span className="text-white/70 uppercase tracking-wider text-sm">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h4 className="text-xl font-bold uppercase tracking-widest text-white/90">
                Follow Us
              </h4>
              
              <div className="grid grid-cols-2 gap-6">
                <Link 
                  to="#" 
                  className="group flex items-center space-x-3 p-4 border border-white/10 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all duration-300"
                >
                  <FaTwitter className="text-xl text-white/70 group-hover:text-white transition-colors" />
                  <span className="text-white/70 group-hover:text-white transition-colors uppercase tracking-wider font-medium">
                    Twitter
                  </span>
                </Link>
                
                <Link 
                  to="#" 
                  className="group flex items-center space-x-3 p-4 border border-white/10 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all duration-300"
                >
                  <FaInstagram className="text-xl text-white/70 group-hover:text-white transition-colors" />
                  <span className="text-white/70 group-hover:text-white transition-colors uppercase tracking-wider font-medium">
                    Instagram
                  </span>
                </Link>
                
                <Link 
                  to="#" 
                  className="group flex items-center space-x-3 p-4 border border-white/10 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all duration-300"
                >
                  <FaLinkedin className="text-xl text-white/70 group-hover:text-white transition-colors" />
                  <span className="text-white/70 group-hover:text-white transition-colors uppercase tracking-wider font-medium">
                    LinkedIn
                  </span>
                </Link>
                
                <Link 
                  to="#" 
                  className="group flex items-center space-x-3 p-4 border border-white/10 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all duration-300"
                >
                  <FaYoutube className="text-xl text-white/70 group-hover:text-white transition-colors" />
                  <span className="text-white/70 group-hover:text-white transition-colors uppercase tracking-wider font-medium">
                    YouTube
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 uppercase tracking-wider text-sm">
              © 2024 Surgent Studios. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-6">
              <Link to="#" className="text-white/60 hover:text-white transition-colors uppercase tracking-wider text-sm">
                Privacy Policy
              </Link>
              <Link to="#" className="text-white/60 hover:text-white transition-colors uppercase tracking-wider text-sm">
                Terms of Service
              </Link>
              <button 
                onClick={scrollToTop}
                className="group p-3 border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <FaArrowUp className="text-white/70 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 border border-white/5 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-10 w-16 h-16 border border-white/5 rounded-full animate-pulse delay-1000" />
    </footer>
  );
};

export default Footer;