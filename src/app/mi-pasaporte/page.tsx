'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { RESTAURANTES, CATEGORIA_LABELS, CATEGORIA_COLORS } from '@/data/restaurantes';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

// Tipos para el estado
interface Visita {
  id: string;
  rating: number;
  fecha: string;
}

export default function PasaportePage() {
  const [visitas, setVisitas] = useState<Record<string, Visita>>({});
  const [isClient, setIsClient] = useState(false);
  const [filtro, setFiltro] = useState<'todas' | 'probadas' | 'pendientes'>('todas');

  // Cargar de localStorage
  useEffect(() => {
    setIsClient(true);
    const guardado = localStorage.getItem('ruta_garrucha_pasaporte');
    if (guardado) {
      setVisitas(JSON.parse(guardado));
    }
  }, []);

  // Guardar en localStorage
  const marcarComoProbada = (id: string, rating: number) => {
    const nuevasVisitas = {
      ...visitas,
      [id]: { id, rating, fecha: new Date().toLocaleDateString() }
    };
    setVisitas(nuevasVisitas);
    localStorage.setItem('ruta_garrucha_pasaporte', JSON.stringify(nuevasVisitas));
  };

  const quitarVisita = (id: string) => {
    const nuevasVisitas = { ...visitas };
    delete nuevasVisitas[id];
    setVisitas(nuevasVisitas);
    localStorage.setItem('ruta_garrucha_pasaporte', JSON.stringify(nuevasVisitas));
  };

  if (!isClient) return null; // Evitar hidratación mismatch

  const total = RESTAURANTES.length;
  const probadas = Object.keys(visitas).length;
  const porcentaje = Math.round((probadas / total) * 100);

  const restaurantesFiltrados = RESTAURANTES.filter(r => {
    if (filtro === 'probadas') return visitas[r.id];
    if (filtro === 'pendientes') return !visitas[r.id];
    return true;
  });

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#f8fafd' }}>
      <Header />
      
      {/* Cabecera del Pasaporte */}
      <section style={{ background: 'linear-gradient(135deg,#002366,#0047ab)', paddingTop: 80, paddingBottom: 60, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23fff'/%3E%3Cpolygon points='50,18 57,37 77,30 68,48 84,50 68,52 77,70 57,63 50,82 43,63 23,70 32,52 16,50 32,48 23,30 43,37' fill='%23fff'/%3E%3C/svg%3E\")" }} />
        
        <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ color: '#fff', flex: '1 1 400px' }}>
              <h1 style={{ color: '#fff', fontFamily: '"Playfair Display",serif', fontSize: 'clamp(2.5rem,5vw,4rem)', lineHeight: 1.1, marginBottom: 16 }}>
                Tu Ruta Gastronómica
              </h1>
              <p style={{ fontSize: 18, color: '#c8d8f0', maxWidth: 500, lineHeight: 1.6 }}>
                Visita los locales, prueba sus tapas y sella tu pasaporte digital para entrar en el sorteo final.
              </p>
            </div>

            {/* Tarjeta de Progreso */}
            <div style={{ background: '#fff', padding: 32, borderRadius: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.2)', width: '100%', maxWidth: 400 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
                <div>
                  <p style={{ color: '#888', fontFamily: 'Montserrat,sans-serif', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Progreso Actual</p>
                  <p style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 32, fontWeight: 700, margin: 0 }}>
                    {probadas} <span style={{ fontSize: 20, color: '#999' }}>/ {total}</span>
                  </p>
                </div>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#f5f8ff', border: '3px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A84C', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 16 }}>
                  {porcentaje}%
                </div>
              </div>
              
              {/* Barra */}
              <div style={{ width: '100%', height: 12, background: '#eee', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ width: `${porcentaje}%`, height: '100%', background: 'linear-gradient(90deg, #C9A84C, #e0c26c)', transition: 'width 0.5s ease' }} />
              </div>

              <p style={{ color: '#666', fontSize: 13, marginTop: 16, textAlign: 'center' }}>
                {probadas === 0 ? "¡Empieza tu ruta hoy mismo!" : 
                 probadas === total ? "¡Impresionante! Has completado la ruta." : 
                 `Te faltan ${total - probadas} tapas para completar el pasaporte.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section container-main">
        {/* Filtros */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
          {[
            { id: 'todas', label: 'Todas las Tapas' },
            { id: 'probadas', label: 'Probadas' },
            { id: 'pendientes', label: 'Pendientes' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFiltro(f.id as any)}
              style={{
                padding: '10px 24px', borderRadius: 30, fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 14,
                border: '2px solid', transition: 'all 0.2s', cursor: 'pointer',
                borderColor: filtro === f.id ? '#002366' : '#ddd',
                background: filtro === f.id ? '#002366' : '#fff',
                color: filtro === f.id ? '#fff' : '#666'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cuadrícula de Tapas */}
        <div className="grid-cards">
          {restaurantesFiltrados.map((r, index) => {
            const visita = visitas[r.id];
            const isVisitado = !!visita;

            return (
              <ScrollReveal key={r.id} direction="up" delay={(index % 6) * 0.1}>
                <div style={{
                background: '#fff', borderRadius: 16, overflow: 'hidden',
                boxShadow: isVisitado ? '0 10px 30px rgba(201,168,76,0.15)' : '0 4px 15px rgba(0,0,0,0.05)',
                border: isVisitado ? '2px solid #C9A84C' : '2px solid transparent',
                transition: 'transform 0.2s', position: 'relative'
              }}>
                {/* Sello Overlay */}
                {isVisitado && (
                  <div style={{
                    position: 'absolute', top: 20, right: 20, zIndex: 10,
                    width: 80, height: 80, border: '4px solid #C9A84C', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#C9A84C', fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 12,
                    textTransform: 'uppercase', transform: 'rotate(-15deg)', background: 'rgba(255,255,255,0.9)'
                  }}>
                    Sellado
                  </div>
                )}

                {/* Foto */}
                <div style={{ width: '100%', height: 160, position: 'relative', overflow: 'hidden', background: '#eee' }}>
                  <img 
                    src={`/locales/${r.id}.jpg`} 
                    alt={r.nombre}
                    style={{ 
                      width: '100%', height: '100%', objectFit: 'cover',
                      filter: isVisitado ? 'none' : 'grayscale(100%) opacity(0.5)',
                      transition: 'filter 0.3s'
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      if (e.currentTarget.nextElementSibling) {
                        (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                      }
                    }}
                  />
                  {/* Fallback si no hay foto */}
                  <div style={{ display: 'none', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#e2e8f0' }}>
                    <span style={{ fontSize: 16, color: '#888', fontFamily: 'Montserrat,sans-serif' }}>{isVisitado ? 'Visitado' : 'Pendiente'}</span>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 18, color: '#002366', margin: 0, lineHeight: 1.2 }}>
                      {r.nombre}
                    </h3>
                  </div>

                  <p style={{ color: '#888', fontSize: 13, marginBottom: 20 }}>
                    {r.tapa}
                  </p>

                  {/* Acciones */}
                  {isVisitado ? (
                    <div style={{ background: '#f8fafd', padding: 16, borderRadius: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ color: '#002366', fontWeight: 700, fontSize: 13 }}>Tu valoración:</span>
                        <div style={{ display: 'flex', gap: 2 }}>
                          {[1,2,3,4,5].map(star => (
                            <span key={star} style={{ color: star <= visita.rating ? '#C9A84C' : '#ddd', fontSize: 16 }}>★</span>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: '#aaa', fontSize: 11 }}>Probada el {visita.fecha}</span>
                        <button onClick={() => quitarVisita(r.id)} style={{ background: 'none', border: 'none', color: '#ff4d4f', fontSize: 11, cursor: 'pointer', textDecoration: 'underline' }}>Deshacer</button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <p style={{ fontSize: 12, color: '#666', textAlign: 'center', margin: 0 }}>¿Has probado esta tapa?</p>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                        {[1,2,3,4,5].map(star => (
                          <button
                            key={star}
                            onClick={() => marcarComoProbada(r.id, star)}
                            style={{ 
                              background: 'none', border: '1px solid #ddd', borderRadius: '50%', 
                              width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 18, cursor: 'pointer', color: '#ccc', transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#C9A84C'; e.currentTarget.style.color = '#C9A84C'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#ddd'; e.currentTarget.style.color = '#ccc'; }}
                            title={`Puntuar con ${star} estrellas`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          );
        })}
        </div>
        
        {restaurantesFiltrados.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 16 }}>
            <div style={{ padding: '20px' }}></div>
            <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 24, color: '#002366', marginBottom: 8 }}>No hay resultados</h3>
            <p style={{ color: '#666' }}>No tienes tapas en esta categoría todavía.</p>
          </div>
        )}
      </section>
      
      <Footer />
    </main>
  );
}
