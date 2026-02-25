'use client';

import { useEffect, useState } from 'react';
import { Menu, Search, Heart, ShoppingBag, Flower2 } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 glass-panel transition-all duration-300 ${
        isScrolled ? 'shadow-sm' : ''
      }`}
      style={{
        background: isScrolled 
          ? 'rgba(255, 255, 255, 0.85)' 
          : 'rgba(255, 255, 255, 0.6)'
      }}
    >
      <div className="max-w-[95%] mx-auto px-4 py-4 md:py-5">
        <div className="flex justify-between items-center">
          {/* Mobile Menu */}
          <button className="lg:hidden p-2 hover:bg-rose-50 rounded-full transition-colors">
            <Menu className="w-6 h-6 text-gray-800" />
          </button>

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-gradient-to-tr from-rose-400 to-amber-300 rounded-full text-white shadow-lg shadow-rose-200 group-hover:rotate-180 transition-transform duration-700">
              <Flower2 className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <span className="font-serif text-2xl md:text-3xl font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
              Sehlvet
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
            <div className="magnetic-wrap">
              <a href="#home" className="block px-4 py-2 hover:text-rose-600 transition-colors">
                Home
              </a>
            </div>
            <div className="magnetic-wrap">
              <a href="#collections" className="block px-4 py-2 hover:text-rose-600 transition-colors">
                Collections
              </a>
            </div>
            <div className="magnetic-wrap">
              <a href="#about" className="block px-4 py-2 hover:text-rose-600 transition-colors">
                Story
              </a>
            </div>
            <div className="magnetic-wrap">
              <a href="#contact" className="block px-4 py-2 hover:text-rose-600 transition-colors">
                Visit Us
              </a>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 hover:bg-white rounded-full transition-colors hover:text-rose-600 hidden md:block">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-white rounded-full transition-colors hover:text-rose-600 relative">
              <Heart className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-white rounded-full transition-colors hover:text-rose-600 relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-amber-400 text-[10px] flex items-center justify-center rounded-full text-white font-bold">
                2
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}