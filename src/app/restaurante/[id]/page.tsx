import React from 'react';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { RESTAURANTES, CATEGORIA_LABELS, CATEGORIA_COLORS, getRestaurante } from '@/data/restaurantes';

export async function generateStaticParams() {
  return RESTAURANTES.map(r => ({ id: r.id }));
}

export default function RestaurantePage({ params }: { params: { id: string } }) {
  const r = getRestaurante(params.id);
  if (!r) notFound();

  const color = CATEGORIA_COLORS[r.categoria];

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero con color de categoría */}
      <section style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)`, padding: '60px 0 48px', position: 'relative', overflow: 'hidden' }}>
        {/* Azulejo overlay */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23fff'/%3E%3Cpolygon points='50,18 57,37 77,30 68,48 84,50 68,52 77,70 57,63 50,82 43,63 23,70 32,52 16,50 32,48 23,30 43,37' fill='%23fff'/%3E%3Ccircle cx='50' cy='50' r='9' fill='%23003580'/%3E%3C/svg%3E\")", backgroundSize: '100px 100px' }} />
        <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
          <Link href="/mapa" style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'Montserrat,sans-serif', fontSize: 13, fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
            ← Volver al Mapa
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontFamily: 'Montserrat,sans-serif', fontWeight: 700 }}>
              {CATEGORIA_LABELS[r.categoria]}
            </span>
            {r.ganador && (
              <span style={{ background: '#C9A84C', color: '#fff', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontFamily: 'Montserrat,sans-serif', fontWeight: 700 }}>
                🏆 Ganador {r.ganador}
              </span>
            )}
          </div>
          <h1 style={{ color: '#fff', fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.8rem,5vw,3.2rem)', marginBottom: 0 }}>
            {r.nombre}
          </h1>
        </div>
      </section>

      <section className="section container-main">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>

          {/* Columna izquierda: foto y descripción */}
          <div>
            {/* Foto del Local */}
            <div style={{
              width: '100%', aspectRatio: '4/3', borderRadius: 16, overflow: 'hidden', marginBottom: 24, boxShadow: '0 8px 30px rgba(0,0,0,0.1)'
            }}>
              {fs.existsSync(path.join(process.cwd(), 'public', 'locales', `${r.id}.jpg`)) ? (
                <img 
                  src={`/locales/${r.id}.jpg`} 
                  alt={`Fachada o plato de ${r.nombre}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{
                  width: '100%', height: '100%', background: 'linear-gradient(135deg,#edf3fc,#dce8f8)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12
                }}>
                  <span style={{ fontSize: 56 }}>
                    {r.categoria === 'puerto' ? '⚓' : r.categoria === 'centro' ? '🍽️' : r.categoria === 'chiringuito' ? '🏖️' : '🍦'}
                  </span>
                  <p style={{ color: '#aaa', fontSize: 14, fontFamily: 'Montserrat,sans-serif', fontWeight: 700, margin: 0 }}>
                    Foto no disponible
                  </p>
                </div>
              )}
            </div>

            {/* Descripción */}
            <div className="card p-6">
              <h2 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 22, marginBottom: 12 }}>
                Sobre el establecimiento
              </h2>
              <p style={{ color: '#555', lineHeight: 1.8 }}>{r.descripcion}</p>
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #eee' }}>
                <p style={{ fontSize: 13, color: '#999', fontFamily: 'Montserrat,sans-serif', margin: 0 }}>
                  📍 Garrucha, Almería · {CATEGORIA_LABELS[r.categoria]}
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha: la tapa */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Card de la tapa */}
            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ height: 6, background: `linear-gradient(90deg, ${color}, ${color}88)` }} />
              <div style={{ padding: 28 }}>
                <p style={{ color: '#C9A84C', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Su Tapa 2027
                </p>
                <h2 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 26, marginBottom: 16 }}>
                  {r.tapa}
                </h2>

                {/* Foto tapa placeholder */}
                <div style={{
                  width: '100%', height: 200, background: '#f5f5f5', borderRadius: 12,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  border: '2px dashed #ddd', gap: 8,
                }}>
                  <span style={{ fontSize: 40 }}>🍽️</span>
                  <p style={{ color: '#bbb', fontSize: 13, fontFamily: 'Montserrat,sans-serif', margin: 0 }}>
                    Foto de la tapa — próximamente
                  </p>
                </div>

                <p style={{ color: '#888', fontSize: 13, marginTop: 16, lineHeight: 1.7 }}>
                  La descripción completa de la tapa estará disponible cuando comience el evento el 1 de Junio de 2027.
                </p>
              </div>
            </div>

            {/* Miniatura del mapa con posición */}
            <div className="card p-6">
              <h3 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 18, marginBottom: 12 }}>
                Ubicación
              </h3>
              <div style={{ background: '#edf3fc', borderRadius: 10, padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ color: '#fff', fontSize: 18 }}>📍</span>
                </div>
                <div>
                  <p style={{ fontWeight: 700, color: '#002366', margin: 0, fontFamily: '"Playfair Display",serif' }}>Garrucha, Almería</p>
                  <p style={{ fontSize: 12, color: '#888', margin: 0, fontFamily: 'Montserrat,sans-serif' }}>
                    {r.lat.toFixed(4)}°N, {Math.abs(r.lng).toFixed(4)}°W
                  </p>
                </div>
              </div>
              <Link
                href="/mapa"
                style={{
                  display: 'block', marginTop: 14, padding: '10px 0', borderRadius: 10, textAlign: 'center',
                  background: 'linear-gradient(135deg,#002366,#0047ab)', color: '#fff',
                  fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 14, textDecoration: 'none',
                }}
              >
                Ver en el mapa →
              </Link>
            </div>
          </div>
        </div>

        {/* Otros establecimientos */}
        <div style={{ marginTop: 56 }}>
          <h2 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 24, marginBottom: 24 }}>
            Otros participantes en {CATEGORIA_LABELS[r.categoria]}
          </h2>
          <div className="grid-cards">
            {RESTAURANTES.filter(x => x.categoria === r.categoria && x.id !== r.id).slice(0, 3).map(other => (
              <Link key={other.id} href={`/restaurante/${other.id}`} style={{ textDecoration: 'none' }}>
                <div className="card card-hover p-6">
                  <div style={{ height: 4, background: color, borderRadius: '8px 8px 0 0', margin: '-24px -24px 14px' }} />
                  <h3 style={{ color: '#002366', fontFamily: '"Playfair Display",serif', fontSize: 15, marginBottom: 6 }}>
                    {other.nombre}
                  </h3>
                  <p style={{ fontSize: 13, color: '#888' }}>{other.descripcion.slice(0, 70)}…</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
