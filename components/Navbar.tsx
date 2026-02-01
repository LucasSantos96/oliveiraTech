
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 group cursor-pointer">
          <div className="w-8 h-8 bg-gradient-tech rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
            <span className="text-white font-bold text-xl">O</span>
          </div>
          <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
            Oliveira <span className="text-[#7C3AED]">Tech</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <a href="#services" className="text-slate-600 hover:text-[#7C3AED] transition-colors">Serviços</a>
          <a href="#about" className="text-slate-600 hover:text-[#7C3AED] transition-colors">Agência</a>
          <a href="#contact" className="px-6 py-2.5 bg-gradient-tech text-white rounded-full font-semibold hover:scale-105 transition-transform active:scale-95">
            Começar Projeto
          </a>
        </div>

        {/* Mobile menu simple trigger */}
        <button className="md:hidden text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
