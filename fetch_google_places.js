require('dotenv').config({ path: '.env.local' });
const axios = require('axios');
const fs = require('fs');

// Lista de establecimientos extraída de tu petición
const locales = [
  "Restaurante Escánez",
  "Mesón del Pescador (La Trampa)",
  "Restaurante Casa Santiago",
  "Maui Gastro Puerto",
  "Cafetín del Puerto",
  "La Bokana",
  "Restaurante La Mar Bella",
  "Restaurante La Pinta",
  "Restaurante Mesón del Puerto",
  "Náutico Lounge Bar & Restaurant",
  "Restaurante La Barca",
  "Restaurante Rincón del Puerto",
  "Restaurante Puerto Pezquera",
  "Taberna Rico",
  "Cafetería El Califa",
  "Andalucía Gastrobar",
  "Restaurante El Birra",
  "Jamonería Manolo",
  "Aurinko Coffee & Restobar",
  "Hamburguesería El Kiosko",
  "El Puñetero",
  "Loan Smash Burger",
  "Bar Ka Martín",
  "Pizzería La Tabla",
  "Restaurante Tierra y Mar",
  "Restaurante Trivento",
  "Urban Food",
  "Bar La Maruca",
  "Bar Grill Lima y Limón",
  "Chiringuito El Playazo",
  "Chiringuito El Pescaico",
  "Restaurante Caseta Popeye",
  "Restaurante Hermanos Moreno",
  "Restaurante Góndola",
  "Bar Restaurante Estrella Polar",
  "Heladería Di Martino",
  "Heladería La Jijonenca",
  "Antiu Xixona",
  "Pastelería Flor y Noé",
  "Heladería Yogui",
  "Heladería Copito de Nieve",
  "Whânau"
];

const API_KEY = process.env.GOOGLE_PLACES_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

if (!API_KEY) {
  console.error("❌ ERROR: No se ha encontrado la clave de API de Google.");
  console.error("Añade GOOGLE_PLACES_API_KEY=tu_clave_aqui en tu archivo .env.local");
  process.exit(1);
}

async function geocodeLocales() {
  const resultados = [];
  console.log(`Iniciando geocodificación comercial de ${locales.length} locales en Garrucha...`);

  for (const nombre of locales) {
    try {
      const url = `https://places.googleapis.com/v1/places:searchText`;
      const query = `${nombre}, Garrucha, Almería`;
      
      const response = await axios.post(url, {
        textQuery: query
      }, {
        headers: {
          'X-Goog-Api-Key': API_KEY,
          'X-Goog-FieldMask': 'places.displayName,places.location',
          'Content-Type': 'application/json'
        }
      });

      const data = response.data;

      if (data.places && data.places.length > 0) {
        const place = data.places[0];
        const lat = place.location.latitude;
        const lng = place.location.longitude;
        
        resultados.push({
          nombre: nombre,
          lat: parseFloat(lat.toFixed(6)),
          lng: parseFloat(lng.toFixed(6))
        });
        
        console.log(`✅ Encontrado: ${nombre} -> [${lat}, ${lng}]`);
      } else {
        console.log(`⚠️ Fallo para: ${nombre} - No se encontraron lugares en Google Places (New)`);
        resultados.push({
          nombre: nombre,
          lat: null,
          lng: null
        });
      }
    } catch (error) {
      console.error(`❌ Error al consultar la API para ${nombre}:`, error.response?.data?.error?.message || error.message);
    }
    
    // Pequeño delay para no saturar la cuota
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  // Guardar resultado en un archivo JSON limpio
  fs.writeFileSync('coordenadas_google_places.json', JSON.stringify(resultados, null, 2), 'utf-8');
  console.log("\n🎉 Proceso completado. Resultados guardados en 'coordenadas_google_places.json'.");
}

geocodeLocales();
