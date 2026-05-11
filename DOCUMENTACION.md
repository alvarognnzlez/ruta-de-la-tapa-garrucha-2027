# 🍤 Ruta de la Tapa Garrucha 2027 - Documentación Completa

## 📋 Índice
1. [Visión General](#visión-general)
2. [Arquitectura Técnica](#arquitectura-técnica)
3. [Estructura de Directorios](#estructura-de-directorios)
4. [Base de Datos](#base-de-datos)
5. [Landing Page](#landing-page)
6. [Funcionalidades](#funcionalidades)
7. [Guía de Implementación](#guía-de-implementación)

---

## 🎯 Visión General

**Ruta de la Tapa Garrucha 2027** es una plataforma web interactiva diseñada para celebrar la gastronomía de Garrucha (Almería). Los usuarios pueden:

- Descubrir y votar sus tapas favoritas
- Escanear códigos QR en bares para validar su experiencia
- Ver su progreso en un "Pasaporte Digital"
- Participar en un sorteo de viajes

**Paleta de colores:**
- 🔵 Azul Marino: `#002366` (primario)
- 🔴 Rojo Gamba: `#DC143C` (secundario)
- ⚪ Blanco Mármol: `#FFFFFF`

---

## 🏗️ Arquitectura Técnica

### Stack Seleccionado

| Capas | Tecnología |
|-------|-----------|
| **Frontend** | Next.js 14 + React 18 + TypeScript |
| **Estilos** | Tailwind CSS 3 + Postcss |
| **Backend** | API Routes de Next.js + Supabase |
| **Base de Datos** | PostgreSQL (Supabase) |
| **Autenticación** | Supabase Auth + NextAuth.js |
| **Estado Global** | Zustand |
| **Mapas** | Google Maps API + React-Leaflet |
| **QR** | QRCode.js (generación) + Mobile scanner (escaneo) |
| **Deploy** | Vercel |

### Flujo de Datos

```
Usuario → React Component
    ↓
  Zustand Store (estado global)
    ↓
API Route (/api/...)
    ↓
Supabase Client
    ↓
PostgreSQL Database
```

---

## 📁 Estructura de Directorios

```
ruta-de-la-tapa-garrucha-2027/
├── src/
│   ├── app/                    # App directory de Next.js 14
│   │   ├── layout.tsx          # Layout raíz
│   │   ├── page.tsx            # Página inicio
│   │   ├── globals.css         # Estilos globales
│   │   ├── api/                # API routes
│   │   │   ├── auth/           # Autenticación
│   │   │   ├── tapas/          # CRUD de tapas
│   │   │   ├── votos/          # Sistema de votos
│   │   │   ├── qr/             # Manejo de QR
│   │   │   └── sorteo/         # Lógica del sorteo
│   │   ├── explora/            # Página de exploración
│   │   ├── mapa/               # Página de mapa
│   │   ├── mi-pasaporte/       # Página de usuario
│   │   └── bases/              # Bases del sorteo
│   │
│   ├── components/
│   │   ├── Header.tsx          # Navbar
│   │   ├── Footer.tsx          # Pie de página
│   │   ├── HeroSection.tsx     # Sección hero (Landing)
│   │   ├── FeaturesSection.tsx # Funcionalidades
│   │   ├── StatsSection.tsx    # Estadísticas
│   │   ├── CTASection.tsx      # Call-to-action
│   │   ├── TapaCard.tsx        # Card de tapa
│   │   ├── EstablecimientoCard.tsx # Card de bar
│   │   ├── VotingComponent.tsx # Sistema de votación
│   │   ├── QRScanner.tsx       # Lector QR
│   │   └── Map.tsx             # Componente mapa
│   │
│   ├── hooks/                  # Custom hooks
│   │   ├── useAuth.ts          # Gestión de autenticación
│   │   ├── useTapas.ts         # Datos de tapas
│   │   ├── useVotos.ts         # Gestión de votos
│   │   └── useQR.ts            # Escaneo QR
│   │
│   ├── lib/
│   │   ├── supabase.ts         # Cliente Supabase
│   │   ├── api.ts              # Funciones de API
│   │   ├── validators.ts       # Validación de datos
│   │   └── helpers.ts          # Utilidades
│   │
│   ├── store/
│   │   ├── useAuthStore.ts     # Estado de autenticación
│   │   ├── useTapaStore.ts     # Estado de tapas
│   │   └── useSorteoStore.ts   # Estado del sorteo
│   │
│   ├── types/
│   │   └── index.ts            # Tipos TypeScript
│   │
│   └── styles/
│       └── globals.css         # Estilos globales
│
├── public/
│   ├── images/                 # Imágenes estáticas
│   ├── icons/                  # Iconos
│   └── textures/               # Texturas (red de pesca, etc)
│
├── DATABASE_SCHEMA.sql         # Esquema PostgreSQL
├── package.json                # Dependencias
├── tsconfig.json               # Configuración TypeScript
├── tailwind.config.js          # Configuración Tailwind
├── postcss.config.js           # Configuración PostCSS
├── next.config.js              # Configuración Next.js
├── .env.local                  # Variables de entorno (NO COMMIT)
├── .env.example                # Ejemplo de variables
├── .gitignore
└── README.md
```

---

## 🗄️ Base de Datos

### Tablas Principales

#### `usuarios`
- Almacena usuarios registrados
- Campos: id, email, nombre, telefono, fecha_registro, etc

#### `establecimientos`
- Bares/restaurantes participantes
- Campos: nombre, ubicación (lat/lon), telefono, foto, QR code

#### `tapas`
- Catálogo de tapas
- Campos: nombre, ingredientes, alergenos, foto, precio, categoría

#### `votos`
- Registro de votaciones
- Constraint UNIQUE(usuario_id, tapa_id) → 1 voto por tapa por usuario

#### `escaneos_qr`
- Valida que el usuario estuvo en el bar
- Previene votos sin validación

#### `participantes_sorteo`
- Usuarios con mínimo 5 votos
- numero_participante (secuencial para sorteo)

#### `administradores`
- Gestión de permisos (editor, admin, superadmin)

### Vistas SQL

- `vista_tapas_resumen` → Tapas con puntuación promedio
- `vista_progreso_usuarios` → Progreso de cada usuario hacia el sorteo

**Ver esquema completo en:** `DATABASE_SCHEMA.sql`

---

## 🎨 Landing Page - Componentes

### 1️⃣ Header (Navbar)
- Logo + navegación
- Botones: Escanear QR, Entrar
- Responsive (hamburger en mobile)
- Sticky en top

### 2️⃣ Hero Section
- **Fondo:** Gradient azul marino con textura de red
- **Contador regresivo:** Días/horas/minutos hasta 1 junio 2027
- **Botones:** CTA "Comienza a Votar" y "Conoce las Bases"
- **Scroll indicator** animado

### 3️⃣ Features Section
- Grid 3 columnas (2 en tablet, 1 en mobile)
- 6 tarjetas con iconos:
  - Mapa interactivo
  - Sistema de votación
  - Código QR
  - Pasaporte digital
  - Sorteo exclusivo
  - Comunidad

### 4️⃣ Stats Section
- Fondo oscuro (azul marino)
- 4 tarjetas con números:
  - 30+ bares
  - 150+ tapas
  - 2027 participantes esperados
  - €5000+ en premios

### 5️⃣ CTA Section
- Formulario de registro (lado izq)
- Proceso de 4 pasos (lado der)
- Beneficios con checkmarks

### 6️⃣ Footer
- Links útiles
- Redes sociales
- Contacto
- Legal

---

## 🚀 Funcionalidades Principales

### Autenticación
- [ ] Registro con email + validación
- [ ] Login/Logout
- [ ] Recuperación de contraseña
- [ ] Sesiones persistentes (JWT)

### Catálogo de Tapas
- [ ] Grid filtrable por categoría
- [ ] Card de tapa con foto, ingredientes, alergenos
- [ ] Búsqueda por nombre

### Sistema de Votación
- [ ] Validación por QR antes de votar
- [ ] Puntuación 1-5 estrellas
- [ ] 1 voto por tapa por usuario (UNIQUE constraint)
- [ ] Edición de votos

### Mapa Geolocalizado
- [ ] Google Maps con markers de bares
- [ ] Info window con detalles
- [ ] Filtrado por categoría

### QR Code
- [ ] Generación de QR único por bar
- [ ] Lector QR in-app (mobile)
- [ ] Validación de ubicación GPS (opcional)

### Pasaporte Digital
- [ ] Tapas probadas
- [ ] Tapas votadas
- [ ] Puntuación promedio
- [ ] Progreso hacia sorteo (5 votos mínimo)
- [ ] Número de participante (si aplica)

### Panel de Administración
- [ ] CRUD de establecimientos
- [ ] CRUD de tapas
- [ ] Gestión de votos (validación)
- [ ] Exportar participantes a CSV/Excel
- [ ] Dashboard con estadísticas

### Sorteo
- [ ] Selección automática de ganador
- [ ] Notificación al ganador
- [ ] Historial de premios

---

## 📋 Guía de Implementación

### Fase 1: Setup Básico ✅ (COMPLETADO)
- [x] Proyecto Next.js configurado
- [x] TypeScript + Tailwind CSS
- [x] Landing page diseñada
- [x] Esquema de BD definido
- [x] Componentes principales creados

### Fase 2: Backend & BD (SIGUIENTE)
- [ ] Crear base de datos en Supabase
- [ ] Configurar variables de entorno
- [ ] Implementar API routes
- [ ] Setup de Supabase Auth

### Fase 3: Autenticación
- [ ] Registro de usuarios
- [ ] Login/Logout
- [ ] Protección de rutas (middleware)
- [ ] Recuperación de contraseña

### Fase 4: Features Principales
- [ ] CRUD de tapas
- [ ] Sistema de votación
- [ ] Lector QR
- [ ] Mapa interactivo
- [ ] Pasaporte digital

### Fase 5: Admin & Sorteo
- [ ] Panel administrativo
- [ ] Exportar datos
- [ ] Lógica del sorteo
- [ ] Notificaciones

### Fase 6: Optimización & Deploy
- [ ] Optimización de imágenes
- [ ] SEO
- [ ] Tests
- [ ] Deploy en Vercel

---

## 🔧 Variables de Entorno

Crear `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_KEY=xxx

# NextAuth (opcional)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=xxx

# Evento
NEXT_PUBLIC_EVENTO_NOMBRE=Ruta de la Tapa de Garrucha 2027
NEXT_PUBLIC_EVENTO_FECHA_INICIO=2027-06-01
NEXT_PUBLIC_EVENTO_FECHA_FIN=2027-06-30
```

---

## 💡 Mejores Prácticas Implementadas

✅ **Diseño Mobile-First:** Todos los componentes son responsivos
✅ **Tipado Completo:** TypeScript en todo el código
✅ **Accesibilidad:** Semántica HTML + ARIA labels
✅ **Performance:** Next.js 14 App Router + Suspense
✅ **SEO:** Metadatos dinámicos, Open Graph
✅ **Seguridad:** XSS prevention, CSRF tokens, validación servidor
✅ **UX:** Animaciones fluidas, feedback visual, transiciones suaves

---

## 🎓 Consejos Profesionales

### Sistema QR Inteligente
- **Ventaja:** Previene votos falsos
- **Implementación:** 
  - QR único por bar (encoded: `bar_id + timestamp`)
  - Al escanear: registra en `escaneos_qr`
  - Solo permite votar si hay registro de escaneo reciente (24h)

### Gamificación
- Insignias por cantidad de votos
- Ranking de usuarios
- Badges por categoría favorita

### Notificaciones
- Email al registrarse
- Email si gana el sorteo
- SMS opcionales

---

## 📞 Contacto & Soporte

- **Email:** info@rutadelatapa.es
- **Ubicación:** Garrucha, Almería, España

---

**Versión:** 1.0.0 | **Fecha:** 2027 | **Licencia:** MIT
