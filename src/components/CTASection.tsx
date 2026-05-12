'use client';

import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

export default function CTASection() {
  const benefits = [
    'Acceso al catálogo interactivo de tapas',
    'Sistema de votación inteligente y seguro',
    'Tu pasaporte digital personal',
    'Participación automática en sorteos',
    'Notificaciones sobre nuevas tapas',
    'Comunidad exclusiva de participantes',
  ];

  return (
    <section className="section bg-transparent">
      <div className="container-main">
        <div className="grid-wide">
          {/* Contenido de la izquierda */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary mb-6">
              Únete a la Revolución Gastronómica
            </h2>
            <p className="text-lg text-text-light mb-8 leading-relaxed">
              Registrate ahora en la plataforma y comienza tu viaje por las mejores tapas de
              Garrucha. Solo necesitas tu email y un código de verificación.
            </p>

            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <FaCheckCircle className="text-secondary text-2xl flex-shrink-0" />
                  <span className="text-lg text-text-dark font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary text-lg px-10 py-4 inline-block">
              Registrate Gratis
            </button>
          </div>

          {/* Tarjeta informativa de la derecha */}
          <div className="card p-8 md:p-10 bg-gradient-to-br from-primary to-primary-light text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              Proceso Simplificado
            </h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white bg-opacity-20 rounded-circle flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Regístrate</h4>
                  <p className="text-sm text-gray-100">Email + verificación</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white bg-opacity-20 rounded-circle flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Explora los Bares</h4>
                  <p className="text-sm text-gray-100">Usa el mapa o busca por tipo</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white bg-opacity-20 rounded-circle flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Escanea y Prueba</h4>
                  <p className="text-sm text-gray-100">QR en cada bar</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white bg-opacity-20 rounded-circle flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Vota y Gana</h4>
                  <p className="text-sm text-gray-100">5 votos = participación</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white border-opacity-20">
              <p className="text-sm text-gray-100 mb-4">
                Los 10 mejores participantes entrarán al sorteo del viaje
              </p>
              <button className="w-full btn-secondary">
                Comenzar Ahora →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
