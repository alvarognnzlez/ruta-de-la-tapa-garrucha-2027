import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ExploraPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <section className="section container-main">
        <div className="text-center py-20">
          <div className="text-6xl mb-6">🍤</div>
          <h1 className="text-5xl font-display font-bold mb-4" style={{ color: '#002366' }}>
            Explora las Tapas
          </h1>
          <div className="divider-gold max-w-xs mx-auto my-6">
            <span className="text-sm font-bold tracking-widest text-secondary">2027</span>
          </div>
          <p className="text-xl max-w-xl mx-auto mb-10" style={{ color: '#666' }}>
            Próximamente podrás descubrir todas las tapas participantes en la Ruta de la Tapa Garrucha 2027.
          </p>
          <a href="/" className="btn-primary">← Volver al inicio</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
