
'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${ 
      isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-slate-900/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://static.readdy.ai/image/2fb2b8820347a55f0d990461d4869905/4864a59d1992bfeccc85a8a6de7b52f6.png" 
              alt="KYGMA Logo"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Menú desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-gray-300 hover:text-cyan-400 font-medium transition-colors duration-300 cursor-pointer"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('servicios')}
              className="text-gray-300 hover:text-cyan-400 font-medium transition-colors duration-300 cursor-pointer"
            >
              Servicios
            </button>
            <button 
              onClick={() => scrollToSection('beneficios')}
              className="text-gray-300 hover:text-cyan-400 font-medium transition-colors duration-300 cursor-pointer"
            >
              Beneficios
            </button>
            <button 
              onClick={() => scrollToSection('portafolio')}
              className="text-gray-300 hover:text-cyan-400 font-medium transition-colors duration-300 cursor-pointer"
            >
              Portafolio
            </button>
            <button 
              onClick={() => scrollToSection('testimonios')}
              className="text-gray-300 hover:text-cyan-400 font-medium transition-colors duration-300 cursor-pointer"
            >
              Testimonios
            </button>
            <button 
              onClick={() => scrollToSection('contacto')}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              Contacto
            </button>
          </div>

          {/* Botón menú móvil */}
          <button 
            onClick={toggleMenu}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-300 hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-700 py-6 bg-slate-900/95 backdrop-blur-md">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-gray-300 hover:text-cyan-400 font-medium py-3 text-left transition-colors duration-300 cursor-pointer"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="text-gray-300 hover:text-cyan-400 font-medium py-3 text-left transition-colors duration-300 cursor-pointer"
              >
                Servicios
              </button>
              <button 
                onClick={() => scrollToSection('beneficios')}
                className="text-gray-300 hover:text-cyan-400 font-medium py-3 text-left transition-colors duration-300 cursor-pointer"
              >
                Beneficios
              </button>
              <button 
                onClick={() => scrollToSection('portafolio')}
                className="text-gray-300 hover:text-cyan-400 font-medium py-3 text-left transition-colors duration-300 cursor-pointer"
              >
                Portafolio
              </button>
              <button 
                onClick={() => scrollToSection('testimonios')}
                className="text-gray-300 hover:text-cyan-400 font-medium py-3 text-left transition-colors duration-300 cursor-pointer"
              >
                Testimonios
              </button>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold text-center mt-4 whitespace-nowrap cursor-pointer"
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
