'use client';

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import { useRouter } from 'next/navigation';
import { RESTAURANTES, CATEGORIA_COLORS, Restaurante } from '@/data/restaurantes';
import 'leaflet/dist/leaflet.css';

function MapController({ focusedId }: { focusedId: string | null }) {
  const map = useMap();
  useEffect(() => {
    if (focusedId) {
      const r = RESTAURANTES.find(x => x.id === focusedId);
      if (r) {
        // Hacemos flyTo al restaurante con zoom 18
        map.flyTo([r.lat, r.lng], 18, { animate: true, duration: 1.5 });
      }
    } else {
      // Centro real de Garrucha, entre el Malecón y la Calle Mayor
      map.flyTo([37.18600, -1.81750], 15, { animate: true, duration: 1 });
    }
  }, [focusedId, map]);
  return null;
}

function Marker({ r, isFocused }: { r: Restaurante, isFocused: boolean }) {
  const router = useRouter();
  const markerRef = React.useRef<any>(null);
  const color = CATEGORIA_COLORS[r.categoria];

  useEffect(() => {
    if (isFocused && markerRef.current) {
      markerRef.current.openTooltip();
    } else if (!isFocused && markerRef.current) {
      markerRef.current.closeTooltip();
    }
  }, [isFocused]);

  return (
    <CircleMarker
      ref={markerRef}
      center={[r.lat, r.lng]}
      radius={isFocused ? 14 : 9}
      pathOptions={{ 
        color: isFocused ? '#ff0000' : '#fff',  
        weight: isFocused ? 4 : 2, 
        fillColor: color, 
        fillOpacity: isFocused ? 1 : 0.95,
        className: isFocused ? 'marker-focused' : ''
      }}
      eventHandlers={{
        click: () => router.push(`/restaurante/${r.id}`),
        mouseover: (e) => { if (!isFocused) e.target.setRadius(13); },
        mouseout:  (e) => { if (!isFocused) e.target.setRadius(9); },
      }}
    >
      <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent={false}>
        <div style={{ fontFamily: '"Playfair Display",serif', padding: '2px 0' }}>
          <div style={{ fontWeight: 700, color: '#002366', fontSize: 13 }}>{r.nombre}</div>
          <div style={{ color: '#888', fontSize: 11, marginTop: 2 }}>{r.direccion}</div>
          {r.ganador && (
            <div style={{ color: '#C9A84C', fontSize: 11, fontWeight: 700, marginTop: 2 }}>Ganador: {r.ganador}</div>
          )}
        </div>
      </Tooltip>
    </CircleMarker>
  );
}

export default function MapaInteractivo() {
  const [search, setSearch] = useState('');
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const searchResults = search.trim().length > 1 
    ? RESTAURANTES.filter(r => 
        r.nombre.toLowerCase().includes(search.toLowerCase()) || 
        r.tapa.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Buscador Integrado */}
      <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 1000, width: '100%', maxWidth: 320 }}>
        <div style={{ position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Busca un local o tapa..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ 
              width: '100%', padding: '14px 24px', borderRadius: 30, border: '2px solid #C9A84C', 
              boxShadow: '0 8px 30px rgba(0,35,102,0.2)', outline: 'none', fontFamily: 'Montserrat,sans-serif',
              fontSize: 14, fontWeight: 600, color: '#002366'
            }}
          />
          {search && (
            <button 
              onClick={() => { setSearch(''); setFocusedId(null); }}
              style={{ position: 'absolute', right: 16, top: 14, background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', color: '#888' }}
            >
              X
            </button>
          )}
        </div>

        {/* Resultados de Búsqueda */}
        {searchResults.length > 0 && (
          <div style={{ 
            background: '#fff', borderRadius: 16, marginTop: 8, overflow: 'hidden', 
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)', maxHeight: 350, overflowY: 'auto' 
          }}>
            {searchResults.map(r => (
              <div 
                key={r.id} 
                onClick={() => {
                  setFocusedId(r.id);
                  setSearch('');
                }}
                className="hover:bg-blue-50 transition-colors"
                style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
              >
                <div style={{ fontWeight: 700, fontFamily: '"Playfair Display",serif', color: '#002366', fontSize: 16 }}>{r.nombre}</div>
                <div style={{ color: '#666', fontFamily: 'Montserrat,sans-serif', fontSize: 12, marginTop: 4 }}>{r.tapa}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ width: '100%', height: 600, borderRadius: 16, overflow: 'hidden', border: '3px solid #C9A84C', boxShadow: '0 8px 32px rgba(0,35,102,0.18)' }}>
        <MapContainer
          center={[37.18600, -1.81750]}
          zoom={15}
          style={{ width: '100%', height: '100%' }}
          scrollWheelZoom={true}
          zoomControl={false} // Desactivamos el por defecto para que no se pise con la barra de búsqueda
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            subdomains="abcd"
            maxZoom={19}
          />
          <MapController focusedId={focusedId} />
          {RESTAURANTES.map(r => <Marker key={r.id} r={r} isFocused={focusedId === r.id} />)}
        </MapContainer>
      </div>
    </div>
  );
}
