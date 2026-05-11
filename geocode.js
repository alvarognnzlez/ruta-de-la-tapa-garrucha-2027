const https = require('https');

const RESTAURANTES = [
  { id: 'escanez', direccion: 'Paseo del Malecón, 40, Garrucha, Almería' },
  { id: 'la-trampa', direccion: 'Paseo del Malecón, 104, Garrucha, Almería' },
  { id: 'casa-santiago', direccion: 'Paseo del Malecón, 12, Garrucha, Almería' },
  { id: 'maui-gastro', direccion: 'Explanada Puerto Deportivo, Garrucha, Almería' },
  { id: 'caletin-puerto', direccion: 'Puerto Deportivo, Garrucha, Almería' },
  { id: 'la-bokana', direccion: 'Puerto Deportivo, Garrucha, Almería' },
  { id: 'la-mar-bella', direccion: 'Paseo del Malecón, 126, Garrucha, Almería' },
  { id: 'la-pinta', direccion: 'Paseo del Malecón, 124, Garrucha, Almería' },
  { id: 'meson-puerto', direccion: 'Explanada del Puerto, Garrucha, Almería' },
  { id: 'nautico-lounge', direccion: 'Puerto Deportivo, Garrucha, Almería' },
  { id: 'la-barca', direccion: 'Paseo del Malecón, 46, Garrucha, Almería' },
  { id: 'rincon-puerto', direccion: 'Explanada del Puerto Pesquero, Garrucha, Almería' },
  { id: 'puerto-pezquera', direccion: 'Explanada del Puerto, Garrucha, Almería' },
  { id: 'taberna-rico', direccion: 'Calle Mayor, 143, Garrucha, Almería' },
  { id: 'el-califa', direccion: 'Calle Mayor, 140, Garrucha, Almería' },
  { id: 'andalucia-gastrobar', direccion: 'Calle Mayor, 114, Garrucha, Almería' },
  { id: 'el-birra', direccion: 'Calle Mayor, 47, Garrucha, Almería' },
  { id: 'jamoneria-manolo', direccion: 'Calle Mayor, 56, Garrucha, Almería' },
  { id: 'aurinko-coffee', direccion: 'Calle Joaquín Escobar, 32, Garrucha, Almería' },
  { id: 'el-kiosko', direccion: 'Paseo del Malecón, Garrucha, Almería' },
  { id: 'el-punetero', direccion: 'Calle Mayor, 24, Garrucha, Almería' },
  { id: 'loan-smash', direccion: 'Paseo del Malecón, 66, Garrucha, Almería' },
  { id: 'bar-ka-martin', direccion: 'Calle Mayor, 64, Garrucha, Almería' },
  { id: 'la-tabla', direccion: 'Paseo del Malecón, 88, Garrucha, Almería' },
  { id: 'tierra-y-mar', direccion: 'Calle Mayor, 81, Garrucha, Almería' },
  { id: 'trivento', direccion: 'Paseo del Malecón, 54, Garrucha, Almería' },
  { id: 'urban-food', direccion: 'Calle Tenis, 2, Garrucha, Almería' },
  { id: 'bar-la-maruca', direccion: 'Calle Mayor, 116, Garrucha, Almería' },
  { id: 'lima-y-limon', direccion: 'Calle Mayor, 13, Garrucha, Almería' },
  { id: 'el-playazo', direccion: 'Playa de Garrucha, Garrucha, Almería' },
  { id: 'el-pescaico', direccion: 'Playa de Garrucha, Garrucha, Almería' },
  { id: 'caseta-popeye', direccion: 'Paseo del Malecón, Garrucha, Almería' },
  { id: 'hermanos-moreno', direccion: 'Paseo del Malecón, 76, Garrucha, Almería' },
  { id: 'gondola', direccion: 'Paseo del Malecón, 98, Garrucha, Almería' },
  { id: 'estrella-polar', direccion: 'Paseo del Malecón, 112, Garrucha, Almería' },
  { id: 'di-martino', direccion: 'Paseo del Malecón, 68, Garrucha, Almería' },
  { id: 'la-jijonenca', direccion: 'Paseo del Malecón, 80, Garrucha, Almería' },
  { id: 'antiu-xixona', direccion: 'Paseo del Malecón, 48, Garrucha, Almería' },
  { id: 'flor-y-noe', direccion: 'Calle Mayor, 93, Garrucha, Almería' },
  { id: 'yogui', direccion: 'Paseo del Malecón, 134, Garrucha, Almería' },
  { id: 'copito-de-nieve', direccion: 'Paseo del Malecón, 22, Garrucha, Almería' },
  { id: 'whanau', direccion: 'Calle Mayor, 105, Garrucha, Almería' }
];

function geocode(address) {
  return new Promise((resolve) => {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;
    https.get(url, { headers: { 'User-Agent': 'NodeJS/GeocodeScript' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json && json.length > 0) {
            resolve({ lat: parseFloat(json[0].lat), lng: parseFloat(json[0].lon) });
          } else {
            resolve(null);
          }
        } catch(e) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

async function run() {
  const results = {};
  for (const r of RESTAURANTES) {
    console.log(`Buscando ${r.id}: ${r.direccion}...`);
    let coords = await geocode(r.direccion);
    if (!coords && r.direccion.includes(',')) {
        // try without number if it fails
        const parts = r.direccion.split(',');
        if (parts.length > 2) {
            const fallback = parts[0].replace(/\d+/g, '').trim() + ', ' + parts.slice(2).join(', ').trim();
            console.log(`  Intentando fallback: ${fallback}...`);
            coords = await geocode(fallback);
        }
    }
    results[r.id] = coords;
    await new Promise(resolve => setTimeout(resolve, 1100)); // Rate limit 1 request/sec
  }
  
  const fs = require('fs');
  fs.writeFileSync('coords.json', JSON.stringify(results, null, 2));
  console.log('Finalizado. Resultados en coords.json');
}

run();
