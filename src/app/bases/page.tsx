import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function BasesPage() {
  const bases = [
    { num: '1', titulo: 'Participación', texto: 'Podrán participar todas las personas mayores de 18 años que visiten los establecimientos adheridos a la Ruta de la Tapa Garrucha 2027.' },
    { num: '2', titulo: 'Votación', texto: 'Cada participante podrá emitir un único voto por tapa. El voto se realiza tras escanear el código QR del establecimiento y probar la tapa.' },
    { num: '3', titulo: 'Sorteo', texto: 'Con un mínimo de 5 votos registrados, el participante entra automáticamente al sorteo del premio principal: un viaje valorado en más de €5.000.' },
    { num: '4', titulo: 'Premio', texto: 'El ganador será seleccionado aleatoriamente entre todos los participantes que cumplan los requisitos. El premio no es canjeable por efectivo.' },
    { num: '5', titulo: 'Duración', texto: 'El evento se celebra del 1 al 30 de Junio de 2027. Los votos emitidos fuera de este período no serán válidos.' },
  ];

  return (
    <main className="min-h-screen">
      <Header />
      <section className="section container-main">
        <div className="text-center mb-14">
          <h1 className="text-5xl font-display font-bold mb-4" style={{ color: '#002366' }}>
            Bases del Sorteo
          </h1>
          <div className="divider-gold max-w-xs mx-auto my-6">
            <span className="text-sm font-bold tracking-widest" style={{ color: '#C9A84C' }}>Ruta de la Tapa 2027</span>
          </div>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#666' }}>
            Lee detenidamente las bases antes de participar en la Ruta de la Tapa Garrucha 2027.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6 mb-14">
          {bases.map((base) => (
            <div key={base.num} className="card p-8 flex gap-6 items-start transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-1">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ background: 'linear-gradient(135deg, #002366, #0047ab)' }}
              >
                {base.num}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ color: '#002366' }}>{base.titulo}</h3>
                <p style={{ color: '#555' }}>{base.texto}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm mb-6" style={{ color: '#888' }}>
            La organización se reserva el derecho a modificar las bases con aviso previo.
          </p>
          <a href="/" className="btn-primary">← Volver al inicio</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
