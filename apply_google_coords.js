const fs = require('fs');

const googleCoords = JSON.parse(fs.readFileSync('coordenadas_google_places.json', 'utf-8'));

let tsContent = fs.readFileSync('src/data/restaurantes.ts', 'utf8');

for (const place of googleCoords) {
  if (place.lat !== null && place.lng !== null) {
    // Escape parenthesis in names like "Mesón del Pescador (La Trampa)"
    const safeName = place.nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(nombre:\\s*['"]${safeName}['"].*?lat:\\s*)[\\d.-]+(.*?lng:\\s*)[\\d.-]+`, 'g');
    tsContent = tsContent.replace(regex, `$1${place.lat}$2${place.lng}`);
  }
}

fs.writeFileSync('src/data/restaurantes.ts', tsContent);
console.log('Restaurantes.ts actualizado con las coordenadas de Google Places.');
