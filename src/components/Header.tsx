'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes, FaUser, FaQrcode } from 'react-icons/fa';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Detectar scroll para el efecto de encogimiento y glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/explora', label: 'Explora' },
    { href: '/mapa', label: 'Mapa' },
    { href: '/mi-pasaporte', label: 'Mi Pasaporte' },
    { href: '/bases', label: 'Bases' },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.1)] py-2' 
          : 'bg-white shadow-sm py-4'
      }`}
    >
      <nav className="container-main flex justify-between items-center">
        
        {/* Logo con Animación */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-[0_4px_10px_rgba(0,35,102,0.3)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 20 45 A 30 30 0 0 1 80 45" />
              <path d="M 20 45 L 80 45" />
              <circle cx="50" cy="30" r="7" fill="currentColor" />
              <path d="M 50 37 L 50 65" />
              <path d="M 35 90 L 50 65 L 65 90" />
            </svg>
          </div>
          <span className="text-2xl font-bold font-display text-primary hidden sm:inline transition-colors duration-300 group-hover:text-secondary">
            Ruta Tapa
          </span>
        </Link>

        {/* Links de navegación - Desktop */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 font-display text-[1.15rem] transition-colors duration-300 group ${
                  isActive ? 'text-primary font-bold' : 'text-text-dark hover:text-primary'
                }`}
              >
                {link.label}
                {/* Subrayado animado */}
                <span 
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-secondary transition-all duration-300 rounded-full ${
                    isActive ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
                  }`} 
                />
              </Link>
            );
          })}
        </div>

        {/* Botones de acción - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <button className="flex items-center gap-2 text-primary font-display font-bold hover:text-secondary transition-colors duration-300">
            <FaQrcode />
            <span>Escanear</span>
          </button>
          <Link href="/login" className="bg-gradient-primary text-white font-display font-bold flex items-center gap-2 py-2 px-6 rounded-full shadow-[0_4px_14px_rgba(0,35,102,0.4)] hover:shadow-[0_6px_20px_rgba(0,35,102,0.6)] hover:-translate-y-0.5 transition-all duration-300">
            <FaUser />
            <span>Entrar</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <Link href="/login" className="bg-gradient-primary text-white font-display font-bold py-1.5 px-5 rounded-full shadow-md text-sm hover:-translate-y-0.5 transition-transform">
            Entrar
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-primary text-2xl hover:text-secondary transition-colors duration-200"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu (Desplegable animado) */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-main py-4 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 font-display text-xl transition-all duration-300 rounded-lg ${
                  isActive ? 'bg-primary/5 text-primary font-bold border-l-4 border-secondary' : 'text-text-dark hover:bg-gray-50 border-l-4 border-transparent'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <button className="w-full mt-4 py-3 bg-gray-50 text-primary font-display font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
            <FaQrcode />
            <span>Escanear QR Local</span>
          </button>
        </div>
      </div>
    </header>
  );
}
