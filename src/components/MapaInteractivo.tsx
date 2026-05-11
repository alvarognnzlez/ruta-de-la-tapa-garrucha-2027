'use client';

import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RESTAURANTES, CATEGORIA_COLORS, Restaurante } from '@/data/restaurantes';
import 'leaflet/dist/leaflet.css';

function SetView() {
  const map = useMap();
  useEffect(() => {
    // Centro real de Garrucha, entre el Malecón y la Calle Mayor
    map.setView([37.18100, -1.82050], 15);
  }, [map]);
  return null;
}

function Marker({ r }: { r: Restaurante }) {
  const router = useRouter();
  const color = CATEGORIA_COLORS[r.categoria];

  return (
    <CircleMarker
      center={[r.lat, r.lng]}
      radius={9}
      pathOptions={{ color: '#fff', weight: 2, fillColor: color, fillOpacity: 0.95 }}
      eventHandlers={{
        click: () => router.push(`/restaurante/${r.id}`),
        mouseover: (e) => e.target.setRadius(13),
        mouseout:  (e) => e.target.setRadius(9),
      }}
    >
      <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent={false}>
        <div style={{ fontFamily: '"Playfair Display",serif', padding: '2px 0' }}>
          <div style={{ fontWeight: 700, color: '#002366', fontSize: 13 }}>{r.nombre}</div>
          <div style={{ color: '#888', fontSize: 11, marginTop: 2 }}>{r.direccion}</div>
          {r.ganador && (
            <div style={{ color: '#C9A84C', fontSize: 11, fontWeight: 700, marginTop: 2 }}>🏆 {r.ganador}</div>
          )}
        </div>
      </Tooltip>
    </CircleMarker>
  );
}

export default function MapaInteractivo() {
  return (
    <div style={{ width: '100%', height: 600, borderRadius: 16, overflow: 'hidden', border: '3px solid #C9A84C', boxShadow: '0 8px 32px rgba(0,35,102,0.18)' }}>
      <MapContainer
        center={[37.18100, -1.82050]}
        zoom={15}
        style={{ width: '100%', height: '100%' }}
        scrollWheelZoom
      >
        {/* CartoDB Positron — limpio, sin ruido visual, sin API key */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          subdomains="abcd"
          maxZoom={19}
        />
        <SetView />
        {RESTAURANTES.map(r => <Marker key={r.id} r={r} />)}
      </MapContainer>
    </div>
  );
}
