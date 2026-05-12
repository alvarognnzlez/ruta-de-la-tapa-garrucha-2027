require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const API_KEY = process.env.GOOGLE_PLACES_API_KEY;

// Extraemos los IDs y Nombres del archivo actual
const tsContent = fs.readFileSync('src/data/restaurantes.ts', 'utf8');
const regex = /id:\s*'([^']+)',\s*nombre:\s*'([^']+)'/g;
let match;
const locales = [];

while ((match = regex.exec(tsContent)) !== null) {
  locales.push({ id: match[1], nombre: match[2] });
}

async function fetchPhotos() {
  console.log(`Buscando fotos para ${locales.length} locales...`);
  
  for (const local of locales) {
    const photoPath = path.join(__dirname, 'public', 'locales', `${local.id}.jpg`);
    
    // Si ya existe, nos la saltamos
    if (fs.existsSync(photoPath)) {
      console.log(`⏩ Foto ya existe para: ${local.nombre}`);
      continue;
    }

    try {
      // 1. Buscar el local y obtener la referencia de la foto
      const url = `https://places.googleapis.com/v1/places:searchText`;
      const query = `${local.nombre}, Garrucha, Almería`;
      
      const response = await axios.post(url, {
        textQuery: query
      }, {
        headers: {
          'X-Goog-Api-Key': API_KEY,
          'X-Goog-FieldMask': 'places.photos',
          'Content-Type': 'application/json'
        }
      });

      const data = response.data;

      if (data.places && data.places.length > 0 && data.places[0].photos && data.places[0].photos.length > 0) {
        const photoName = data.places[0].photos[0].name; // Ej: places/ChIJ.../photos/AWU...
        
        // 2. Descargar la foto
        const photoUrl = `https://places.googleapis.com/v1/${photoName}/media?maxHeightPx=600&maxWidthPx=800&key=${API_KEY}`;
        
        const photoResponse = await axios({
          url: photoUrl,
          method: 'GET',
          responseType: 'stream'
        });

        const writer = fs.createWriteStream(photoPath);
        photoResponse.data.pipe(writer);

        await new Promise((resolve, reject) => {
          writer.on('finish', resolve);
          writer.on('error', reject);
        });

        console.log(`✅ Foto guardada: ${local.nombre} -> ${local.id}.jpg`);
      } else {
        console.log(`⚠️ No hay fotos disponibles en Google para: ${local.nombre}`);
      }
    } catch (error) {
      console.error(`❌ Error con ${local.nombre}:`, error.message);
    }
    
    // Evitar saturar la API
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  console.log('¡Proceso de fotos finalizado!');
}

fetchPhotos();
