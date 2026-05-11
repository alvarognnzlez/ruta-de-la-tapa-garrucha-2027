# 🍤 Ruta de la Tapa Garrucha 2027

> Plataforma web interactiva para votar las mejores tapas de Garrucha, Almería. Participa, vota y ¡gana un viaje!

## 🚀 Quick Start

### Requisitos Previos
- Node.js 18+ y npm
- Cuenta en [Supabase](https://supabase.com) (gratis)
- Cuenta en [Google Cloud Console](https://console.cloud.google.com) (para Maps API)

### 1. Clonar el Repositorio

```bash
git clone <url-del-repo>
cd ruta-de-la-tapa-garrucha-2027
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Base de Datos (Supabase)

#### A) Crear Proyecto en Supabase
1. Ve a [supabase.com](https://supabase.com) y crea una cuenta
2. Crea un nuevo proyecto
3. Guarda tu `Project URL` y `Anon Key`

#### B) Crear las Tablas
1. En el dashboard de Supabase, ve a **SQL Editor**
2. Crea una nueva query
3. Copia todo el contenido de `DATABASE_SCHEMA.sql`
4. Ejecuta (⌘/Ctrl + Enter)
5. Opcionalmente, ejecuta `DATABASE_SEED.sql` para datos de ejemplo

### 4. Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx_your_anon_key_xxx

# Google Maps API (opcional para fase 1)
NEXT_PUBLIC_GOOGLE_MAPS_KEY=xxx_your_maps_key_xxx

# Evento
NEXT_PUBLIC_EVENTO_NOMBRE=Ruta de la Tapa de Garrucha 2027
NEXT_PUBLIC_EVENTO_FECHA_INICIO=2027-06-01
NEXT_PUBLIC_EVENTO_FECHA_FIN=2027-06-30
```

### 5. Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📁 Estructura del Proyecto

```
src/
├── app/              # Páginas principales (Next.js 14 App Router)
├── components/       # Componentes React reutilizables
├── hooks/            # Custom hooks
├── lib/              # Utilidades y helpers
├── store/            # Estado global (Zustand)
├── types/            # Tipos TypeScript
└── styles/           # Estilos globales
```

**Documentación completa:** Ver `DOCUMENTACION.md`

---

## 🎨 Diseño

### Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| 🔵 Azul Marino | `#002366` | Primario |
| 🔴 Rojo Gamba | `#DC143C` | Secundario |
| ⚪ Blanco | `#FFFFFF` | Fondo |

### Tipografía

- **Display:** Playfair Display (títulos)
- **Accent:** Montserrat (botones)
- **Body:** Inter (texto)

---

## 🔧 Comandos Disponibles

```bash
# Desarrollo
npm run dev              # Inicia servidor de desarrollo

# Producción
npm run build            # Compilar para producción
npm start                # Ejecutar en producción

# Calidad de Código
npm run lint             # Ejecutar ESLint
npm run type-check       # Verificar tipos TypeScript
npm run format           # Formatear código con Prettier

# Generación de QR
npm run generate-qr      # Generar códigos QR para bares
```

---

## 📚 Características Principales

### ✅ Completado (Fase 1)
- Landing page profesional
- Diseño responsivo
- Esquema de BD completo
- Setup del proyecto

### ⏳ Próximamente (Fase 2-6)
- [ ] Autenticación de usuarios
- [ ] Catálogo de tapas interactivo
- [ ] Sistema de votación
- [ ] Lector de códigos QR
- [ ] Mapa geolocalizado
- [ ] Pasaporte digital del usuario
- [ ] Panel administrativo
- [ ] Sorteo automático
- [ ] Exportación de datos (CSV/Excel)

---

## 🔐 Seguridad

- ✅ Variables de entorno protegidas
- ✅ Validación en servidor
- ✅ Rate limiting en API
- ✅ CORS configurado
- ✅ Tokens JWT seguros
- ⏳ Tests de seguridad (próximamente)

---

## 📱 Responsive Design

La plataforma es **mobile-first**:
- ✅ Optimizado para móviles
- ✅ Tablet compatible
- ✅ Desktop optimizado
- ✅ Dark mode listo (futuro)

---

## 🚀 Deploy en Vercel

### Opción 1: Git Push + Vercel Auto-Deploy
1. Push a GitHub/GitLab
2. Conecta el repo en [vercel.com](https://vercel.com)
3. Las variables de entorno se configuran en el dashboard
4. Auto-deploy en cada push a `main`

### Opción 2: Deploy Manual
```bash
npm install -g vercel
vercel
```

---

## 📞 Soporte

- **Email:** info@rutadelatapa.es
- **Ubicación:** Garrucha, Almería, España
- **Issues:** Reportar bugs en GitHub

---

## 📄 Licencia

MIT - Libre para usar en proyectos comerciales y personales

---

## 🎓 Para Desarrolladores

### Convenciones de Código

- **Componentes:** `PascalCase` (e.g., `HeroSection.tsx`)
- **Funciones/Hooks:** `camelCase` (e.g., `useAuth.ts`)
- **Archivos**: kebab-case o PascalCase según tipo
- **TypeScript:** Siempre tipado, evitar `any`

### Branches

- `main` → Producción
- `develop` → Desarrollo
- `feature/*` → Nuevas features
- `fix/*` → Fixes de bugs

### Commits

```
feat: agregar nuevo componente
fix: corregir bug en votación
docs: actualizar README
style: formatear código
test: agregar tests
```

---

## 🙏 Créditos

Diseñado y desarrollado para celebrar la gastronomía de **Garrucha, Almería**.

---

**Versión:** 1.0.0 | **Última actualización:** Febrero 2027

¡Que disfrutes votando tus tapas favoritas! 🍤🎉
