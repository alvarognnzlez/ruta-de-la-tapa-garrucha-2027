export type Categoria = 'puerto' | 'centro' | 'chiringuito' | 'heladeria';

export interface Restaurante {
  id: string;
  nombre: string;
  categoria: Categoria;
  lat: number;
  lng: number;
  direccion: string;
  descripcion: string;
  tapa: string;
  ganador?: string;
}

export const RESTAURANTES: Restaurante[] = [
  // ── PUERTO / MALECÓN NORTE ──────────────────────────────
  { id: 'escanez', nombre: 'Restaurante Escánez', categoria: 'puerto', lat: 37.183919, lng: -1.820485, direccion: 'Paseo del Malecón, 40', descripcion: 'Un clásico de la Ruta de la Tapa, ganador de múltiples ediciones. Cocina tradicional marinera con los mejores productos del mar de Garrucha.', tapa: 'Por confirmar — próximamente', ganador: 'Múltiples ediciones' },
  { id: 'la-trampa', nombre: 'Mesón del Pescador (La Trampa)', categoria: 'puerto', lat: 37.181097, lng: -1.821501, direccion: 'Paseo del Malecón, 104', descripcion: 'Ganador de la Ruta de la Tapa en 2023 y 2024. Especialistas en pescado fresco del puerto de Garrucha.', tapa: 'Por confirmar — próximamente', ganador: '2023 y 2024' },
  { id: 'casa-santiago', nombre: 'Restaurante Casa Santiago', categoria: 'puerto', lat: 37.186134, lng: -1.819687, direccion: 'Paseo del Malecón, 12', descripcion: 'Restaurante de referencia en la zona del puerto con amplia tradición en la hostelería de Garrucha.', tapa: 'Por confirmar — próximamente' },
  { id: 'maui-gastro', nombre: 'Maui Gastro Puerto', categoria: 'puerto', lat: 37.184800, lng: -1.817200, direccion: 'Explanada Puerto Deportivo, s/n', descripcion: 'Cocina fusión con vistas al mar. Propuestas creativas que mezclan sabores mediterráneos y tropicales.', tapa: 'Por confirmar — próximamente' },
  { id: 'caletin-puerto', nombre: 'Cafetín del Puerto', categoria: 'puerto', lat: 37.184733, lng: -1.817300, direccion: 'Puerto Deportivo de Garrucha, Local 2', descripcion: 'El punto de encuentro de los marineros de Garrucha. Tapas sencillas, auténticas y llenas de sabor.', tapa: 'Por confirmar — próximamente' },
  { id: 'la-bokana', nombre: 'La Bokana', categoria: 'puerto', lat: 37.184650, lng: -1.817350, direccion: 'Puerto Deportivo, s/n', descripcion: 'Bar de ambiente en la zona del puerto, con terraza y vistas a la bocana del puerto pesquero.', tapa: 'Por confirmar — próximamente' },
  { id: 'la-mar-bella', nombre: 'Restaurante La Mar Bella', categoria: 'puerto', lat: 37.176805, lng: -1.822382, direccion: 'Paseo del Malecón, 126', descripcion: 'Restaurante familiar con décadas de historia en Garrucha. Mariscos y arroces de primera calidad.', tapa: 'Por confirmar — próximamente' },
  { id: 'la-pinta', nombre: 'Restaurante La Pinta', categoria: 'puerto', lat: 37.179875, lng: -1.821876, direccion: 'Paseo del Malecón, 124', descripcion: 'Cocina tradicional andaluza con toque marinero. Gran selección de pescados a la plancha.', tapa: 'Por confirmar — próximamente' },
  { id: 'meson-puerto', nombre: 'Restaurante Mesón del Puerto', categoria: 'puerto', lat: 37.184500, lng: -1.817400, direccion: 'Explanada del Puerto, s/n', descripcion: 'Un mesón clásico con toda la esencia de la gastronomía pesquera de la costa almeriense.', tapa: 'Por confirmar — próximamente' },
  { id: 'nautico-lounge', nombre: 'Náutico Lounge Bar & Restaurant', categoria: 'puerto', lat: 37.184850, lng: -1.817250, direccion: 'Puerto Deportivo, Local 4', descripcion: 'Moderno lounge bar junto al Real Club Náutico de Garrucha. Coctelería y cocina de autor.', tapa: 'Por confirmar — próximamente' },
  { id: 'la-barca', nombre: 'Restaurante La Barca', categoria: 'puerto', lat: 37.183482, lng: -1.820655, direccion: 'Paseo del Malecón, 46', descripcion: 'Bar-restaurante con ambiente marinero auténtico. Especialistas en gambas rojas de Garrucha.', tapa: 'Por confirmar — próximamente' },
  { id: 'rincon-puerto', nombre: 'Restaurante Rincón del Puerto', categoria: 'puerto', lat: 37.184400, lng: -1.817500, direccion: 'Explanada del Puerto Pesquero, s/n', descripcion: 'Un rincón acogedor en el corazón del puerto pesquero, con las mejores tapas de la zona.', tapa: 'Por confirmar — próximamente' },
  { id: 'puerto-pezquera', nombre: 'Restaurante Puerto Pezquera', categoria: 'puerto', lat: 37.184300, lng: -1.817600, direccion: 'Explanada del Puerto, s/n', descripcion: 'Con vistas privilegiadas al puerto, ofrece cocina marinera de alta calidad a precios asequibles.', tapa: 'Por confirmar — próximamente' },

  // ── CENTRO / CALLE MAYOR ───────────────────────────────
  { id: 'taberna-rico', nombre: 'Taberna Rico', categoria: 'centro', lat: 37.174359, lng: -1.823302, direccion: 'Calle Mayor, 143', descripcion: 'Taberna de estilo andaluz en pleno centro de Garrucha. Vinos de la tierra y tapas de siempre.', tapa: 'Por confirmar — próximamente' },
  { id: 'el-califa', nombre: 'Cafetería El Califa', categoria: 'centro', lat: 37.180272, lng: -1.822381, direccion: 'Calle Mayor, 140', descripcion: 'Referente en tapas dulces y saladas. Desayunos, meriendas y tapas a cualquier hora del día.', tapa: 'Por confirmar — próximamente' },
  { id: 'andalucia-gastrobar', nombre: 'Andalucía Gastrobar', categoria: 'centro', lat: 37.181242, lng: -1.821858, direccion: 'Calle Mayor, 114', descripcion: 'Gastronomía andaluza contemporánea en el centro de Garrucha. Producto local con técnica moderna.', tapa: 'Por confirmar — próximamente' },
  { id: 'el-birra', nombre: 'Restaurante El Birra', categoria: 'centro', lat: 37.180614, lng: -1.822065, direccion: 'Calle Mayor, 47', descripcion: 'Ambiente desenfadado con excelente selección de cervezas artesanas y tapas creativas.', tapa: 'Por confirmar — próximamente' },
  { id: 'jamoneria-manolo', nombre: 'Jamonería Manolo', categoria: 'centro', lat: 37.183967, lng: -1.820969, direccion: 'Calle Mayor, 56', descripcion: 'Especialistas en jamón ibérico y productos del cerdo. Un paraíso para los amantes del embutido.', tapa: 'Por confirmar — próximamente' },
  { id: 'aurinko-coffee', nombre: 'Aurinko Coffee & Restobar', categoria: 'centro', lat: 37.182553, lng: -1.822127, direccion: 'Calle Joaquín Escobar, 32 (esq. Calle Mayor)', descripcion: 'Cafetería y restobar con influencias nórdicas. Café de especialidad, brunch y tapas originales.', tapa: 'Por confirmar — próximamente' },
  { id: 'el-kiosko', nombre: 'Hamburguesería El Kiosko', categoria: 'centro', lat: 37.182500, lng: -1.820500, direccion: 'Paseo del Malecón, s/n (zona playa central)', descripcion: 'Las mejores hamburguesas artesanas de Garrucha. Carne local, panes caseros y salsas propias.', tapa: 'Por confirmar — próximamente' },
  { id: 'el-punetero', nombre: 'El Puñetero', categoria: 'centro', lat: 37.185862, lng: -1.820277, direccion: 'Calle Mayor, 24', descripcion: 'Bar de tapas con carácter y personalidad. Ambiente animado y propuestas que sorprenden.', tapa: 'Por confirmar — próximamente' },
  { id: 'loan-smash', nombre: 'Loan Smash Burger', categoria: 'centro', lat: 37.182825, lng: -1.820873, direccion: 'Paseo del Malecón, 66', descripcion: 'Burgers smash estilo americano con ingredientes de calidad. El favorito de los más jóvenes.', tapa: 'Por confirmar — próximamente' },
  { id: 'bar-ka-martin', nombre: 'Bar Ka Martín', categoria: 'centro', lat: 37.183659, lng: -1.821071, direccion: 'Calle Mayor, 64', descripcion: 'Bar tradicional garrucho con décadas de historia. Tapas de siempre a buen precio.', tapa: 'Por confirmar — próximamente' },
  { id: 'la-tabla', nombre: 'Pizzería La Tabla', categoria: 'centro', lat: 37.181769, lng: -1.821255, direccion: 'Paseo del Malecón, 88', descripcion: 'Pizzas artesanas al horno de leña con ingredientes frescos y masa madre de elaboración propia.', tapa: 'Por confirmar — próximamente' },
  { id: 'tierra-y-mar', nombre: 'Restaurante Tierra y Mar', categoria: 'centro', lat: 37.176137, lng: -1.823215, direccion: 'Calle Mayor, 81', descripcion: 'La mejor fusión entre los productos del campo almeriense y el mar de Garrucha.', tapa: 'Por confirmar — próximamente' },
  { id: 'trivento', nombre: 'Restaurante Trivento', categoria: 'centro', lat: 37.183245, lng: -1.820725, direccion: 'Paseo del Malecón, 54', descripcion: 'Cocina mediterránea con vistas a la calle principal. Ambiente cálido y servicio impecable.', tapa: 'Por confirmar — próximamente' },
  { id: 'urban-food', nombre: 'Urban Food', categoria: 'centro', lat: 37.186877, lng: -1.818665, direccion: 'Calle Tenis, 2 (confluencia Paseo del Malecón)', descripcion: 'Street food urbano con producto fresco. Bowls, bocatas gourmet y tapas para compartir.', tapa: 'Por confirmar — próximamente' },
  { id: 'bar-la-maruca', nombre: 'Bar La Maruca', categoria: 'centro', lat: 37.181184, lng: -1.821885, direccion: 'Calle Mayor, 116', descripcion: 'El bar de barrio por excelencia en Garrucha. Tapas variadas y bebidas a buen precio.', tapa: 'Por confirmar — próximamente' },
  { id: 'lima-y-limon', nombre: 'Bar Grill Lima y Limón', categoria: 'centro', lat: 37.184582, lng: -1.820532, direccion: 'Calle Mayor, 13', descripcion: 'Parrilla y cocina latina. Carnes a la brasa, tacos y propuestas refrescantes con lima y limón.', tapa: 'Por confirmar — próximamente' },

  // ── CHIRINGUITOS / PLAYA ───────────────────────────────
  { id: 'el-playazo', nombre: 'Chiringuito El Playazo', categoria: 'chiringuito', lat: 37.175474, lng: -1.822289, direccion: 'Playa de Garrucha, s/n (frente Paseo Marítimo)', descripcion: 'Chiringuito en la playa. Pescaíto frito, cocktails y puestas de sol únicas.', tapa: 'Por confirmar — próximamente' },
  { id: 'el-pescaico', nombre: 'Chiringuito El Pescaico', categoria: 'chiringuito', lat: 37.181200, lng: -1.821200, direccion: 'Playa de Garrucha, s/n (Zona Pósito)', descripcion: 'El chiringuito más querido de la playa de Garrucha. Ambiente familiar y pescado recién traído del mar.', tapa: 'Por confirmar — próximamente' },
  { id: 'caseta-popeye', nombre: 'Restaurante Caseta Popeye', categoria: 'chiringuito', lat: 37.183000, lng: -1.820500, direccion: 'Paseo del Malecón, s/n (junto a la arena)', descripcion: 'Referente playero de Garrucha. Especialistas en espetos y marisco a precios populares.', tapa: 'Por confirmar — próximamente' },
  { id: 'hermanos-moreno', nombre: 'Restaurante Hermanos Moreno', categoria: 'chiringuito', lat: 37.182296, lng: -1.821073, direccion: 'Paseo del Malecón, 76', descripcion: 'Restaurante familiar con larga tradición. Los hermanos Moreno llevan décadas sirviendo el mejor pescado.', tapa: 'Por confirmar — próximamente' },
  { id: 'gondola', nombre: 'Restaurante Góndola', categoria: 'chiringuito', lat: 37.181462, lng: -1.821344, direccion: 'Paseo del Malecón, 98', descripcion: 'Restaurante con terraza frente al mar. Cocina mediterránea y carta de vinos selecta.', tapa: 'Por confirmar — próximamente' },
  { id: 'estrella-polar', nombre: 'Bar Restaurante Estrella Polar', categoria: 'chiringuito', lat: 37.180654, lng: -1.821618, direccion: 'Paseo del Malecón, 112', descripcion: 'Bar y restaurante con ambiente relajado junto a la orilla. Ideal para largas sobremesas al atardecer.', tapa: 'Por confirmar — próximamente' },

  // ── HELADERÍAS / DULCES ────────────────────────────────
  { id: 'di-martino', nombre: 'Heladería Di Martino', categoria: 'heladeria', lat: 37.182712, lng: -1.820940, direccion: 'Paseo del Malecón, 68', descripcion: 'Heladería artesana de tradición italiana. Gelatos cremosos con frutas de temporada de Almería.', tapa: 'Tapa dulce — Por confirmar' },
  { id: 'la-jijonenca', nombre: 'Heladería La Jijonenca', categoria: 'heladeria', lat: 37.182077, lng: -1.821131, direccion: 'Paseo del Malecón, 80', descripcion: 'Especialistas en helados turroneros de Jijona. Clásicos que no pasan de moda.', tapa: 'Tapa dulce — Por confirmar' },
  { id: 'antiu-xixona', nombre: 'Antiu Xixona', categoria: 'heladeria', lat: 37.183397, lng: -1.820671, direccion: 'Paseo del Malecón, 48', descripcion: 'La marca referente de helados artesanos. Turrón helado y sabores tradicionales de la huerta.', tapa: 'Tapa dulce — Por confirmar' },
  { id: 'flor-y-noe', nombre: 'Pastelería Flor y Noé', categoria: 'heladeria', lat: 37.178697, lng: -1.822719, direccion: 'Calle Mayor, 93', descripcion: 'Pastelería artesana con dulces tradicionales andaluces. Hojaldre, milhojas y postres únicos.', tapa: 'Tapa dulce — Por confirmar' },
  { id: 'yogui', nombre: 'Heladería Yogui', categoria: 'heladeria', lat: 37.179247, lng: -1.821827, direccion: 'Paseo del Malecón, 134', descripcion: 'Heladería con frozen yogurt y helados soft. Ambiente fresco y colorido.', tapa: 'Tapa dulce — Por confirmar' },
  { id: 'copito-de-nieve', nombre: 'Heladería Copito de Nieve', categoria: 'heladeria', lat: 37.185106, lng: -1.820075, direccion: 'Paseo del Malecón, 22', descripcion: 'Sabores originales y creativos. Helados de elaboración propia con ingredientes naturales de la zona.', tapa: 'Tapa dulce — Por confirmar' },
  { id: 'whanau', nombre: 'Whânau', categoria: 'heladeria', lat: 37.177962, lng: -1.822792, direccion: 'Calle Mayor, 105', descripcion: 'Heladería y cafetería de inspiración maorí. Helados cremosos con toppings exóticos y café de especialidad.', tapa: 'Tapa dulce — Por confirmar' },
];

export const CATEGORIA_LABELS: Record<Categoria, string> = {
  puerto:      '⚓ Zona Puerto',
  centro:      '🏛️ Centro',
  chiringuito: '🏖️ Playa',
  heladeria:   '🍦 Dulces',
};

export const CATEGORIA_COLORS: Record<Categoria, string> = {
  puerto:      '#002366',
  centro:      '#C9A84C',
  chiringuito: '#2a7a4b',
  heladeria:   '#b05ea0',
};

export function getRestaurante(id: string): Restaurante | undefined {
  return RESTAURANTES.find(r => r.id === id);
}
