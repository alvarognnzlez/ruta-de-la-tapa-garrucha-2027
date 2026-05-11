'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaCalendarAlt, FaMapMarkerAlt, FaGlassCheers } from 'react-icons/fa';

interface TimeRemaining {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

export default function HeroSection() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const eventDate = new Date('2027-06-01T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeRemaining({
          dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
          horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((difference / 1000 / 60) % 60),
          segundos: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeRemaining();
    const timer = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ background: '#faf8f4' }}>
      {/* Azulejos decorativos esquina superior izquierda */}
      <div
        className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23003580'/%3E%3Ccircle cx='30' cy='30' r='20' fill='none' stroke='%23fff' stroke-width='2'/%3E%3Ccircle cx='30' cy='30' r='10' fill='none' stroke='%23fff' stroke-width='2'/%3E%3Cline x1='10' y1='30' x2='50' y2='30' stroke='%23fff' stroke-width='2'/%3E%3Cline x1='30' y1='10' x2='30' y2='50' stroke='%23fff' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='44' y2='44' stroke='%23fff' stroke-width='1'/%3E%3Cline x1='44' y1='16' x2='16' y2='44' stroke='%23fff' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Azulejos decorativos esquina inferior derecha */}
      <div
        className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23003580'/%3E%3Ccircle cx='30' cy='30' r='20' fill='none' stroke='%23fff' stroke-width='2'/%3E%3Ccircle cx='30' cy='30' r='10' fill='none' stroke='%23fff' stroke-width='2'/%3E%3Cline x1='10' y1='30' x2='50' y2='30' stroke='%23fff' stroke-width='2'/%3E%3Cline x1='30' y1='10' x2='30' y2='50' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Franja decorativa superior en azul */}
      <div className="w-full h-2" style={{ background: 'linear-gradient(90deg, #003580, #C9A84C, #003580)' }} />

      {/* Layout principal: dos columnas */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 min-h-[600px]">

        {/* ===== COLUMNA IZQUIERDA: Texto + Contador ===== */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">

          {/* Badge edición */}
          <div className="mb-5">
            <span
              className="inline-block px-5 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase border-2"
              style={{ color: '#C9A84C', borderColor: '#C9A84C', background: 'rgba(201,168,76,0.08)' }}
            >
              X Edición · 2027
            </span>
          </div>

          {/* Título principal estilo cartel */}
          <h1
            className="font-display leading-tight mb-2"
            style={{ color: '#003580' }}
          >
            <span className="block text-xl md:text-2xl font-bold tracking-widest uppercase" style={{ color: '#C9A84C' }}>
              Ruta de la
            </span>
            <span className="block text-6xl md:text-8xl font-bold" style={{ letterSpacing: '-0.02em' }}>
              Tapa
            </span>
            <span className="block text-2xl md:text-3xl font-bold tracking-[0.25em] uppercase mt-1" style={{ color: '#003580' }}>
              Garrucha
            </span>
          </h1>

          {/* Año decorativo */}
          <p
            className="text-5xl md:text-6xl font-display font-bold mb-6 mt-1"
            style={{ color: '#C9A84C', letterSpacing: '0.15em' }}
          >
            2027
          </p>

          {/* Línea decorativa — rombo estilo azulejo */}
          <div className="flex items-center gap-3 mb-6 w-full max-w-sm">
            <div className="flex-1 h-px" style={{ background: '#C9A84C' }} />
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <polygon points="9,0 18,9 9,18 0,9" fill="#C9A84C"/>
              <polygon points="9,3 15,9 9,15 3,9" fill="#fff" fillOpacity="0.6"/>
              <circle cx="9" cy="9" r="2.5" fill="#C9A84C"/>
            </svg>
            <div className="flex-1 h-px" style={{ background: '#C9A84C' }} />
          </div>

          {/* Subtítulo */}
          <p className="text-base md:text-lg mb-8 max-w-md leading-relaxed" style={{ color: '#555' }}>
            Descubre las mejores tapas de Garrucha, vota tus favoritas y participa en el sorteo de un viaje inolvidable.
          </p>

          {/* Info del evento */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full justify-center lg:justify-start">
            <div className="flex items-center gap-2" style={{ color: '#003580' }}>
              <FaCalendarAlt style={{ color: '#C9A84C' }} />
              <span className="text-sm font-bold font-accent">1-30 Junio 2027</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: '#003580' }}>
              <FaMapMarkerAlt style={{ color: '#C9A84C' }} />
              <span className="text-sm font-bold font-accent">Garrucha, Almería</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: '#003580' }}>
              <FaGlassCheers style={{ color: '#C9A84C' }} />
              <span className="text-sm font-bold font-accent">Sorteo Incluido</span>
            </div>
          </div>

          {/* Contador regresivo */}
          <div
            className="rounded-2xl p-6 mb-8 w-full max-w-md shadow-lg border"
            style={{ background: '#fff', borderColor: '#e8e0d0' }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-4 text-center" style={{ color: '#C9A84C' }}>
              ⏱ Tiempo hasta el evento
            </p>
            <div className="grid grid-cols-4 gap-2">
              {[
                { valor: timeRemaining.dias, label: 'Días' },
                { valor: timeRemaining.horas, label: 'Horas' },
                { valor: timeRemaining.minutos, label: 'Min' },
                { valor: timeRemaining.segundos, label: 'Seg' },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="text-2xl md:text-3xl font-bold w-full py-3 rounded-xl mb-1 text-center text-white"
                    style={{ background: 'linear-gradient(135deg, #003580, #0051c4)' }}
                  >
                    {String(item.valor).padStart(2, '0')}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <button
              className="flex-1 py-4 px-6 rounded-xl font-bold text-white text-base transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #003580, #0051c4)' }}
            >
              🎯 Comienza a Votar
            </button>
            <button
              className="flex-1 py-4 px-6 rounded-xl font-bold text-base transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 border-2"
              style={{ color: '#003580', borderColor: '#003580', background: 'transparent' }}
            >
              📚 Las Bases
            </button>
          </div>
        </div>

        {/* ===== COLUMNA DERECHA: Imagen del cartel ===== */}
        <div className="flex-1 flex items-center justify-center order-1 lg:order-2 w-full max-w-lg lg:max-w-none">
          <div
            className="relative w-full rounded-3xl overflow-hidden shadow-2xl"
            style={{
              border: '4px solid #C9A84C',
              maxWidth: '520px',
            }}
          >
            {/* Borde interior decorativo */}
            <div
              className="absolute inset-2 rounded-2xl z-10 pointer-events-none"
              style={{ border: '2px solid rgba(201,168,76,0.4)' }}
            />
            <Image
              src="/hero-banner.png"
              alt="Cartel oficial Ruta de la Tapa Garrucha 2027"
              width={520}
              height={380}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>

      </div>

      {/* Franja decorativa inferior */}
      <div className="w-full h-2" style={{ background: 'linear-gradient(90deg, #003580, #C9A84C, #003580)' }} />

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center gap-1">
        <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#C9A84C' }}>Descubrir</span>
        <svg className="w-5 h-5" fill="none" stroke="#C9A84C" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
