'use client';

import React from 'react';
import { FaQrcode, FaStar, FaGift, FaMap, FaUsers, FaTrophy } from 'react-icons/fa';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeaturesSection() {
  const features: Feature[] = [
    {
      icon: <FaMap className="w-8 h-8" />,
      title: 'Mapa Interactivo',
      description: 'Localiza todos los bares participantes en Garrucha con Google Maps integrado',
    },
    {
      icon: <FaStar className="w-8 h-8" />,
      title: 'Vota tus Favoritas',
      description: 'Sistema de votación de 1 a 5 estrellas. Solo 1 voto por tapa por usuario',
    },
    {
      icon: <FaQrcode className="w-8 h-8" />,
      title: 'Código QR Único',
      description: 'Escanea el QR en cada bar para validar que probaste la tapa y vota',
    },
    {
      icon: <FaTrophy className="w-8 h-8" />,
      title: 'Mi Pasaporte Digital',
      description: 'Sigue tu progreso: qué tapas probaste, cuáles votaste y tu posición en sorteo',
    },
    {
      icon: <FaGift className="w-8 h-8" />,
      title: 'Sorteo Exclusivo',
      description: '5 votos mínimo = acceso al sorteo. Premio: ¡Un viaje inolvidable!',
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: 'Comunidad',
      description: 'Conecta con otros amantes de la gastronomía y comparte recomendaciones',
    },
  ];

  return (
    <section className="section bg-neutral">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary mb-4">
            ¿Cómo Funciona?
          </h2>
          <p className="text-lg text-text-light max-w-3xl mx-auto">
            Una plataforma diseñada para ti: descubre, vota y participa en el sorteo con cada
            interacción
          </p>
        </div>

        <div className="grid-cards">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card card-hover p-8 md:p-10 text-center"
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-primary rounded-card flex items-center justify-center text-white text-3xl transform hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-light leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
