'use client';

import React, { useState } from 'react';
import { FaBars, FaTimes, FaUser, FaQrcode } from 'react-icons/fa';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/explora', label: 'Explora' },
    { href: '/mapa', label: 'Mapa' },
    { href: '/mi-pasaporte', label: 'Mi Pasaporte' },
    { href: '/bases', label: 'Bases' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container-main flex justify-between items-center py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-primary rounded-card flex items-center justify-center text-white font-bold text-lg">
            🍤
          </div>
          <span className="text-xl font-bold font-display text-primary hidden sm:inline group-hover:text-secondary transition-colors">
            Ruta Tapa
          </span>
        </a>

        {/* Links de navegación - Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-text-dark font-accent font-bold hover:text-secondary hover:bg-gray-100 rounded-button transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Botones de acción - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button className="btn-ghost flex items-center gap-2">
            <FaQrcode />
            <span>Escanear</span>
          </button>
          <button className="btn-primary flex items-center gap-2 py-2 px-6">
            <FaUser />
            <span>Entrar</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <button className="btn-primary py-2 px-4 text-sm">Entrar</button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-primary text-2xl p-2"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-primary">
          <div className="container-main py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-3 text-text-dark font-accent font-bold hover:text-secondary hover:bg-gray-100 rounded-button transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full btn-ghost flex items-center justify-center gap-2 mt-2">
              <FaQrcode />
              <span>Escanear QR</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
