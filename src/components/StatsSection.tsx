'use client';

import React, { useState, useEffect } from 'react';

interface Stat {
  number: string;
  label: string;
  description: string;
}

export default function StatsSection() {
  const [stats, setStats] = useState<Stat[]>([
    { number: '30+', label: 'Bares Participantes', description: 'Los mejores de Garrucha' },
    {
      number: '150+',
      label: 'Tapas Exclusivas',
      description: 'Creadas especialmente para este evento',
    },
    { number: '2027', label: 'Participantes Esperados', description: 'De toda Almería' },
    { number: '€5000+', label: 'Premio Principal', description: 'Un viaje de ensueño' },
  ]);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Simulación de animación cuando aparecen los números
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="section-dark section">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Números que Hablan
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Un evento de dimensiones extraordinarias que promete ser inolvidable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transform transition-all duration-500 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-card p-8 border border-white border-opacity-20 hover:border-opacity-40 transition-all duration-300">
                <div className="text-4xl md:text-5xl font-bold mb-3 font-display" style={{ color: '#C9A84C' }}>
                  {stat.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{stat.label}</h3>
                <p className="text-sm text-gray-200">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
