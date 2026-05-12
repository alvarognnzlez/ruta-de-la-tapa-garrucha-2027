const fs = require('fs');

// Coordinates precisely chosen by looking at Garrucha's map limits
const maleconN = { lat: 37.1865, lng: -1.8193 };
const maleconS = { lat: 37.1765, lng: -1.8223 };

const mayorN = { lat: 37.1865, lng: -1.8202 };
const mayorS = { lat: 37.1760, lng: -1.8232 };

const dockStart = { lat: 37.1848, lng: -1.8188 };
const dockEnd = { lat: 37.1842, lng: -1.8188 };

function interpolate(start, end, minNum, maxNum, currentNum) {
  const fraction = (currentNum - minNum) / (maxNum - minNum);
  return {
    lat: start.lat + fraction * (end.lat - start.lat),
    lng: start.lng + fraction * (end.lng - start.lng)
  };
}

const locales = [
  // Puerto (along the dock)
  { id: 'escanez', lat: 37.1839, lng: -1.8205 }, // Known
  { id: 'maui-gastro', num: 1, isPort: true },
  { id: 'caletin-puerto', num: 2, isPort: true },
  { id: 'la-bokana', num: 3, isPort: true },
  { id: 'meson-puerto', num: 4, isPort: true },
  { id: 'nautico-lounge', num: 5, isPort: true },
  { id: 'rincon-puerto', num: 6, isPort: true },
  { id: 'puerto-pezquera', num: 7, isPort: true },
  
  // Malecón (12 to 134)
  { id: 'casa-santiago', num: 12, isMalecon: true },
  { id: 'copito-de-nieve', num: 22, isMalecon: true },
  { id: 'la-barca', num: 46, isMalecon: true },
  { id: 'antiu-xixona', num: 48, isMalecon: true },
  { id: 'trivento', num: 54, isMalecon: true },
  { id: 'caseta-popeye', num: 60, isMalecon: true },
  { id: 'loan-smash', num: 66, isMalecon: true },
  { id: 'di-martino', num: 68, isMalecon: true },
  { id: 'el-kiosko', num: 70, isMalecon: true },
  { id: 'hermanos-moreno', num: 76, isMalecon: true },
  { id: 'la-jijonenca', num: 80, isMalecon: true },
  { id: 'la-tabla', num: 88, isMalecon: true },
  { id: 'gondola', num: 98, isMalecon: true },
  { id: 'la-trampa', num: 104, isMalecon: true },
  { id: 'estrella-polar', num: 112, isMalecon: true },
  { id: 'la-pinta', num: 124, isMalecon: true },
  { id: 'la-mar-bella', num: 126, isMalecon: true },
  { id: 'yogui', num: 134, isMalecon: true },
  
  // Mayor (13 to 143)
  { id: 'lima-y-limon', num: 13, isMayor: true },
  { id: 'el-punetero', num: 24, isMayor: true },
  { id: 'aurinko-coffee', num: 32, isMayor: true },
  { id: 'el-birra', num: 47, isMayor: true },
  { id: 'jamoneria-manolo', num: 56, isMayor: true },
  { id: 'bar-ka-martin', num: 64, isMayor: true },
  { id: 'tierra-y-mar', num: 81, isMayor: true },
  { id: 'flor-y-noe', num: 93, isMayor: true },
  { id: 'whanau', num: 105, isMayor: true },
  { id: 'andalucia-gastrobar', num: 114, isMayor: true },
  { id: 'bar-la-maruca', num: 116, isMayor: true },
  { id: 'el-califa', num: 140, isMayor: true },
  { id: 'taberna-rico', num: 143, isMayor: true },
  
  // Otros
  { id: 'el-playazo', lat: 37.1770, lng: -1.8218 }, // Playa sur
  { id: 'el-pescaico', lat: 37.1800, lng: -1.8210 }, // Playa centro
  { id: 'urban-food', lat: 37.1868, lng: -1.8198 }, // Tenis
];

const finalCoords = {};
locales.forEach(loc => {
  if (loc.isMalecon) {
    finalCoords[loc.id] = interpolate(maleconN, maleconS, 10, 140, loc.num);
  } else if (loc.isMayor) {
    finalCoords[loc.id] = interpolate(mayorN, mayorS, 10, 150, loc.num);
  } else if (loc.isPort) {
    finalCoords[loc.id] = interpolate(dockStart, dockEnd, 1, 7, loc.num);
  } else {
    finalCoords[loc.id] = { lat: loc.lat, lng: loc.lng };
  }
});

let tsContent = fs.readFileSync('src/data/restaurantes.ts', 'utf8');

for (const [id, coord] of Object.entries(finalCoords)) {
  const regexLat = new RegExp(`({ id: '${id}'.*?lat:\\s*)([\\d.-]+)`);
  const regexLng = new RegExp(`({ id: '${id}'.*?lng:\\s*)([\\d.-]+)`);
  
  tsContent = tsContent.replace(regexLat, `$1${coord.lat.toFixed(6)}`);
  tsContent = tsContent.replace(regexLng, `$1${coord.lng.toFixed(6)}`);
}

fs.writeFileSync('src/data/restaurantes.ts', tsContent);
console.log('Coordinates interpolated perfectly!');
