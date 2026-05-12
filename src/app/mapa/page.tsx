'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { RESTAURANTES, CATEGORIA_LABELS, CATEGORIA_COLORS, Categoria } from '@/data/restaurantes';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

const MapaInteractivo = dynamic(() => import('@/components/MapaInteractivo'), {
  ssr: false,
  loading: () => (
    <div style={{ width: '100%', height: 600, background: '#edf3fc', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ fontFamily: '"Playfair Display",serif', color: '#002366', fontSize: 18 }}>Cargando mapa…</p>
    </div>
  ),
});

const CATS: Categoria[] = ['puerto', 'centro', 'chiringuito', 'heladeria'];

export default function MapaPage() {
  const [catFiltro, setCatFiltro] = useState<Categoria | 'all'>('all');

  const filtrados = catFiltro === 'all'
    ? RESTAURANTES
    : RESTAURANTES.filter(r => r.categoria === catFiltro);

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero de la página */}
      <section style={{ background: 'linear-gradient(135deg,#002366,#0047ab)', paddingTop: 64, paddingBottom: 48, position: 'relative', overflow: 'hidden' }}>
        {/* Azulejos decorativos */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23fff'/%3E%3Cpolygon points='50,18 57,37 77,30 68,48 84,50 68,52 77,70 57,63 50,82 43,63 23,70 32,52 16,50 32,48 23,30 43,37' fill='%23fff'/%3E%3Ccircle cx='50' cy='50' r='9' fill='%23003580'/%3E%3Ccircle cx='0' cy='0' r='5' fill='%23fff'/%3E%3Ccircle cx='100' cy='0' r='5' fill='%23fff'/%3E%3Ccircle cx='0' cy='100' r='5' fill='%23fff'/%3E%3Ccircle cx='100' cy='100' r='5' fill='%23fff'/%3E%3C/svg%3E\")", backgroundSize: '100px 100px' }} />
        <div className="container-main" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <p style={{ color: '#C9A84C', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, letterSpacing: '0.25em', fontSize: 13, marginBottom: 12, textTransform: 'uppercase' }}>
            Garrucha · Almería
          </p>
          <h1 style={{ color: '#fff', fontFamily: '"Playfair Display",serif', fontSize: 'clamp(2rem,5vw,3.5rem)', marginBottom: 12 }}>
            Mapa de Establecimientos
          </h1>
          <p style={{ color: '#c8d8f0', maxWidth: 560, margin: '0 auto', fontSize: 17 }}>
            {RESTAURANTES.length} establecimientos participantes. Haz clic en cualquier punto para ver su tapa y más información.
          </p>
        </div>
      </section>

      <section className="section container-main">

        {/* Leyenda + filtros */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28, alignItems: 'center' }}>
          <button
            onClick={() => setCatFiltro('all')}
            style={{
              padding: '8px 20px', borderRadius: 30, border: '2px solid',
              borderColor: catFiltro === 'all' ? '#002366' : '#ddd',
              background: catFiltro === 'all' ? '#002366' : '#fff',
              color: catFiltro === 'all' ? '#fff' : '#333',
              fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 13, cursor: 'pointer',
            }}
          >
            Todos ({RESTAURANTES.length})
          </button>
          {CATS.map(cat => (
            <button
              key={cat}
              onClick={() => setCatFiltro(cat)}
              style={{
                padding: '8px 20px', borderRadius: 30, border: '2px solid',
                borderColor: catFiltro === cat ? CATEGORIA_COLORS[cat] : '#ddd',
                background: catFiltro === cat ? CATEGORIA_COLORS[cat] : '#fff',
                color: catFiltro === cat ? '#fff' : '#333',
                fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 13, cursor: 'pointer',
              }}
            >
              {CATEGORIA_LABELS[cat]} ({RESTAURANTES.filter(r => r.categoria === cat).length})
            </button>
          ))}
        </div>

        {/* MAPA */}
        <ScrollReveal direction="up" delay={0.1}>
          <div style={{ marginBottom: 48 }}>
            <MapaInteractivo />
            <p style={{ textAlign: 'center', marginTop: 10, fontSize: 13, color: '#888', fontFamily: '"Playfair Display",serif' }}>
            Pasa el ratón sobre un punto para ver el nombre · Haz clic para ver la tapa
            </p>
          </div>
        </ScrollReveal>

        {/* Lista de establecimientos */}
        <h2 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', marginBottom: 24, fontSize: 28 }}>
          Lista de Participantes
        </h2>
        <div className="grid-cards">
          {filtrados.map((r, i) => (
            <ScrollReveal key={r.id} direction="up" delay={(i % 6) * 0.1}>
              <Link
                href={`/restaurante/${r.id}`}
                style={{ textDecoration: 'none', display: 'block', height: '100%' }}
              >
                <div className="card card-hover p-6" style={{ height: '100%' }}>
                  {/* Cabecera coloreada */}
                  <div style={{ height: 6, background: CATEGORIA_COLORS[r.categoria], borderRadius: '8px 8px 0 0', margin: '-24px -24px 16px' }} />

                  {/* Foto del Local */}
                  <div style={{ width: '100%', height: 140, borderRadius: 8, marginBottom: 14, overflow: 'hidden', position: 'relative', background: '#edf3fc' }}>
                    <img 
                      src={`/locales/${r.id}.jpg`} 
                      alt={`Foto de ${r.nombre}`} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) {
                          (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                        }
                      }}
                    />
                    <div style={{
                      display: 'none', width: '100%', height: '100%', 
                      alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6
                    }}>
                      <span style={{ fontSize: 36 }}>
                        {r.categoria === 'puerto' ? 'Puerto' : r.categoria === 'centro' ? 'Centro' : r.categoria === 'chiringuito' ? 'Playa' : 'Postre'}
                      </span>
                      <span style={{ fontSize: 11, color: '#aaa', fontFamily: 'Montserrat,sans-serif' }}>Foto no disponible</span>
                    </div>
                  </div>

                  {/* Badge categoría */}
                  <span style={{
                    display: 'inline-block', padding: '3px 10px', borderRadius: 20, fontSize: 11,
                    background: CATEGORIA_COLORS[r.categoria] + '18',
                    color: CATEGORIA_COLORS[r.categoria], fontFamily: 'Montserrat,sans-serif', fontWeight: 700,
                    marginBottom: 8,
                  }}>
                    {CATEGORIA_LABELS[r.categoria]}
                  </span>

                  {r.ganador && (
                    <div style={{ marginBottom: 6 }}>
                      <span style={{ fontSize: 11, color: '#C9A84C', fontWeight: 700, fontFamily: 'Montserrat,sans-serif' }}>
                        Ganador: {r.ganador}
                      </span>
                    </div>
                  )}

                  <h3 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 16, marginBottom: 6, lineHeight: 1.3 }}>
                    {r.nombre}
                  </h3>
                  <p style={{ fontSize: 13, color: '#666', marginBottom: 0, lineHeight: 1.6 }}>
                    {r.descripcion.slice(0, 90)}…
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
