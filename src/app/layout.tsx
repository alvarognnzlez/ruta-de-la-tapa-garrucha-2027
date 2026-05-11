import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Ruta de la Tapa de Garrucha 2027 | Almería',
  description: 'Plataforma interactiva para votar tus tapas favoritas en la Ruta de la Tapa de Garrucha 2027. Participa en el sorteo del viaje con cada voto.',
  keywords: ['tapa', 'garrucha', 'almería', 'gastronomía', 'evento', 'sorteo'],
  openGraph: {
    title: 'Ruta de la Tapa de Garrucha 2027',
    description: 'Plataforma interactiva para votar tus tapas favoritas',
    url: 'https://rutadelatapa.garrucha.es',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#002366" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
