---
title: "Arquitectura Técnica - Ruta de la Tapa Garrucha 2027"
version: "1.0"
date: "Febrero 2027"
---

# 🏗️ ARQUITECTURA TÉCNICA DETALLADA

## 1. OVERVIEW DEL SISTEMA

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENTE (Browser)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Next.js 14 (React 18 + TypeScript)                 │   │
│  │  - Components en Tailwind CSS                       │   │
│  │  - Zustand para estado global                       │   │
│  │  - React Query para caché de datos                  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           ↕ HTTPS
         ┌──────────────────────────────────────┐
         │     Next.js 14 API ROUTES            │
         │  (/api/auth, /api/tapas, /api/votos)│
         └──────────────────────────────────────┘
                           ↕
┌─────────────────────────────────────────────────────────────┐
│              BACKEND (Supabase + PostgreSQL)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  PostgreSQL  │  │  Auth Service│  │  Real-time   │      │
│  │   Database   │  │  (JWT)       │  │  Subscriptions│     │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. STACK TECNOLÓGICO

### Frontend
```
Next.js 14
├── App Router (new)
├── React 18.2
├── TypeScript 5.3
├── Tailwind CSS 3.3
└── Zustand (state management)
```

### Backend
```
Supabase (PostgreSQL)
├── Database (PostgreSQL)
├── Auth (JWT tokens)
├── Realtime (WebSocket)
├── Storage (files/images)
└── Edge Functions (serverless)
```

### Integraciones Externas
```
Google Maps API       → Geolocalización
QRCode.js             → Generación QR
Next.js API Routes    → Backend logic
```

---

## 3. FLUJO DE DATOS

### Ejemplo 1: Registro de Usuario

```
[Usuario Input]
    ↓
[Validar en Cliente]
    ↓
POST /api/auth/register
    {
      email: "user@example.com",
      nombre: "Juan",
      telefono: "+34600..."
    }
    ↓
[API Route: /pages/api/auth/register.ts]
    - Validar email
    - Hash password
    - Crear usuario en DB
    - Enviar email de verificación
    - Retornar token JWT
    ↓
[Supabase: auth.users + usuarios tabla]
    ↓
[JWT Token almacenado en Cliente]
    ↓
[Usuario redirigido a dashboard]
```

### Ejemplo 2: Votación de Tapa

```
[Usuario selecciona puntuación]
    ↓
[Validar escaneo QR previo]
    ↓
POST /api/votos/create
    {
      tapa_id: "uuid-1234",
      puntuacion: 5,
      comentario: "Excelente"
    }
    ↓
[API Route verifica]
    - Usuario autenticado ✓
    - Escaneo QR válido ✓
    - No votó antes esta tapa ✓
    ↓
INSERT INTO votos (...)
    ↓
UPDATE participantes_sorteo SET numero_votos = numero_votos + 1
    ↓
[Actualizar UI (Zustand store)]
    ↓
[Toast: "¡Voto registrado! X votos para el sorteo"]
```

---

## 4. ESTRUCTURA DE API ROUTES

```
/api/
├── auth/
│   ├── register.ts          [POST] Registro
│   ├── login.ts             [POST] Login
│   ├── logout.ts            [POST] Logout
│   ├── verify-email.ts      [POST] Verificar email
│   └── refresh-token.ts     [POST] Renovar JWT
│
├── usuarios/
│   ├── profile.ts           [GET] Mi perfil
│   ├── update-profile.ts    [PUT] Actualizar perfil
│   └── delete-account.ts    [DELETE] Eliminar cuenta
│
├── tapas/
│   ├── list.ts              [GET] Todas las tapas
│   ├── search.ts            [GET] Buscar tapas
│   ├── get-by-id.ts         [GET] Detalles tapa
│   ├── get-by-category.ts   [GET] Por categoría
│   └── [admin]
│       ├── create.ts        [POST] Crear tapa
│       ├── update.ts        [PUT] Editar tapa
│       └── delete.ts        [DELETE] Eliminar tapa
│
├── votos/
│   ├── create.ts            [POST] Crear voto
│   ├── update.ts            [PUT] Editar voto
│   ├── get-user-votos.ts    [GET] Mis votos
│   └── delete.ts            [DELETE] Eliminar voto
│
├── qr/
│   ├── generate.ts          [POST] Generar QR
│   ├── validate.ts          [POST] Validar escaneo
│   └── get-by-bar.ts        [GET] QR del bar
│
├── establecimientos/
│   ├── list.ts              [GET] Todos los bares
│   ├── get-by-id.ts         [GET] Detalles bar
│   ├── search.ts            [GET] Buscar bares
│   └── [admin]
│       ├── create.ts        [POST] Crear bar
│       ├── update.ts        [PUT] Editar bar
│       └── delete.ts        [DELETE] Eliminar bar
│
├── sorteo/
│   ├── mi-progreso.ts       [GET] Mi progreso
│   ├── check-eligible.ts    [GET] ¿Apto para sorteo?
│   └── [admin]
│       ├── ejecutar-sorteo.ts [POST] Hacer sorteo
│       └── resultados.ts    [GET] Ver ganadores
│
└── admin/
    ├── dashboard.ts         [GET] Estadísticas
    ├── export-participantes.ts [GET] CSV/Excel
    └── logs.ts              [GET] Auditoría
```

---

## 5. MODELOS DE DATOS (TypeScript)

```typescript
// Usuario autenticado
interface User {
  id: string;
  email: string;
  nombre: string;
  avatar_url?: string;
  created_at: string;
}

// Sesión JWT
interface AuthToken {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: "Bearer";
}

// Respuesta API genérica
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}

// Paginated response
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
```

---

## 6. AUTENTICACIÓN Y AUTORIZACIÓN

### Flujo JWT

```
┌─────────────────────────────────────────────────┐
│ Usuario hace LOGIN                              │
│ POST /api/auth/login {email, password}         │
└─────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────┐
│ Supabase verifica credenciales                   │
│ ✓ Email existe                                  │
│ ✓ Password correcto                             │
│ ✓ Email verificado                              │
└─────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────┐
│ Genera JWT (access_token + refresh_token)      │
│ Access token válido: 1 hora                     │
│ Refresh token válido: 7 días                    │
└─────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────┐
│ Cliente almacena en localStorage/sessionStorage │
│ Incluye en header Authorization: Bearer JWT    │
└─────────────────────────────────────────────────┘
```

### Niveles de Permiso

```
┌────────────────┐
│ PUBLIC         │ Cualquiera puede acceder
│ - GET /tapas   │
│ - GET /bares   │
└────────────────┘
         ↓
┌────────────────┐
│ AUTHENTICATED  │ Usuario debe estar logueado
│ - POST /votos  │
│ - GET /profile │
│ - GET /progreso│
└────────────────┘
         ↓
┌────────────────┐
│ ADMIN          │ Solo administradores
│ - POST /admin/ │
│ - PUT /tapas   │
│ - DELETE /bares│
└────────────────┘
```

---

## 7. CACHÉ Y RENDIMIENTO

### Estrategia de Caché

```typescript
// React Query: Manejo inteligente de cache
const { data: tapas, isLoading } = useQuery('tapas', fetchTapas, {
  staleTime: 5 * 60 * 1000,      // 5 minutos
  cacheTime: 10 * 60 * 1000,     // 10 minutos
  retry: 2,
  refetchInterval: 60 * 1000,    // Revalidar cada min
});

// Zustand: Estado global (fast access)
const useAuthStore = create((set) => ({
  user: null,
  token: null,
  setUser: (user) => set({ user }),
}));
```

### CDN & Assets

```
Imágenes → Supabase Storage + CDN
  - Optimizadas con Next.js Image
  - WebP format
  - Responsive srcset

CSS → Tailwind + PostCSS
  - Minificado en prod
  - Optimización automática

JavaScript → Next.js Build
  - Bundling automático
  - Code splitting
  - Tree shaking
```

---

## 8. SEGURIDAD

### Validación en 2 Niveles

```
Cliente (Early validation)
├── Email format
├── Nombres no vacíos
├── Teléfono formato
└── Archivo size

Servidor (Final validation)
├── XSS prevention (sanitización)
├── SQL Injection prevention (prepared statements)
├── CSRF tokens en forms
├── Rate limiting (5 req/min por IP)
├── Auth header verification
└── Role-based access control (RBAC)
```

### Variables Sensibles

```env
# NUNCA en código o commits
NEXT_PUBLIC_*           # Público (es OK)
- SUPABASE_ANON_KEY    # OK (public read-only)
- GOOGLE_MAPS_KEY      # OK (restringida por dominio)

SECRETAS (solo servidor)
- DATABASE_PASSWORD    # ❌ NO PÚBLICA
- JWT_SECRET          # ❌ NO PÚBLICA
- SMTP_PASSWORD       # ❌ NO PÚBLICA
```

---

## 9. ERROR HANDLING

### Códigos de Error API

```typescript
enum ErrorCode {
  // 4xx - Cliente
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  RATE_LIMIT = 429,

  // 5xx - Servidor
  INTERNAL_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}

// Respuesta de error
{
  success: false,
  error: {
    code: "USER_NOT_FOUND",
    message: "El usuario no existe",
    details: "user_id: 123abc no encontrado"
  },
  timestamp: "2027-02-15T10:30:00Z"
}
```

---

## 10. TESTING

### Estrategia de Tests

```
Unit Tests (Jest)
├── Validadores
├── Helpers
└── Hooks

Component Tests (React Testing Library)
├── Botones
├── Forms
└── Cards

Integration Tests
├── Flujo de registro
├── Votación completa
└── QR escaneo

E2E Tests (Playwright)
├── Landing page
├── Signup → Login → Vote
└── Admin panel
```

---

## 11. DEPLOYMENT

### Workflow CI/CD

```
GitHub Push
    ↓
GitHub Actions Trigger
    ├── Run Linter (ESLint)
    ├── Run Tests (Jest + RTL)
    ├── Type Check (TSC)
    ├── Build (next build)
    └── Deploy (Vercel)
        ├── Preview en staging
        ├── Manual approval
        └── Deploy a producción
```

### Hosting

```
Frontend: Vercel (Next.js optimizado)
├── Auto-scaling
├── CDN global
├── Analytics
└── Preview URLs

Backend/DB: Supabase (PostgreSQL)
├── Auto-backups
├── Replicación
├── WAL archiving
└── 99.9% SLA
```

---

## 12. MONITOREO Y LOGS

### Métricas Clave

```
Performance
├── Lighthouse score
├── Core Web Vitals
└── API response time

Business
├── Usuarios registrados
├── Votos registrados
├── Tasa de conversión
└── Participantes sorteo

Technical
├── Error rate
├── API latency
├── DB query time
└── Uptime
```

---

## 13. ROADMAP FASES

```
✅ Fase 1: Landing Page (ACTUAL)
   - Setup proyecto
   - Design + componentes
   - Esquema BD

⏳ Fase 2: MVP (Semanas 1-2)
   - Autenticación
   - Catálogo tapas
   - Votación básica

⏳ Fase 3: Expansión (Semanas 3-4)
   - QR scanning
   - Google Maps
   - Pasaporte digital

⏳ Fase 4: Admin (Semanas 5-6)
   - Dashboard
   - CRUD completo
   - Exportación datos

⏳ Fase 5: Sorteo (Semana 7)
   - Lógica sorteo
   - Notificaciones
   - Historial premios

⏳ Fase 6: Optimización (Semana 8)
   - Performance
   - SEO
   - Tests
   - Deploy
```

---

**Versión:** 1.0 | **Fecha:** Febrero 2027
