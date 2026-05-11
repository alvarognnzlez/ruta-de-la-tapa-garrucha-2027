---
title: "Roadmap de Implementación - Ruta de la Tapa Garrucha 2027"
date: "Febrero 2027"
status: "v1.0"
---

# 🗺️ ROADMAP DE IMPLEMENTACIÓN DETALLADO

## 📅 TIMELINE GENERAL

```
FASE 1 (Actual) ✅
│
├─ Semana 0: Setup & Landing Page
│  Duración: 1 semana
│  Status: COMPLETADO
│
FASE 2 ⏳
│
├─ Semanas 1-2: MVP & Autenticación
│  Duración: 2 semanas
│  Status: PRÓXIMA
│
FASE 3 ⏳
│
├─ Semanas 3-4: Features Core
│  Duración: 2 semanas
│
FASE 4 ⏳
│
├─ Semanas 5-6: Admin & Sorteo
│  Duración: 2 semanas
│
FASE 5 ⏳
│
├─ Semana 7: Optimización & Deploy
│  Duración: 1 semana
│
└─ 1 JUNIO 2027: LAUNCH! 🚀
```

---

## 📋 FASE 1: SETUP & LANDING PAGE ✅

### Objetivos
- ✅ Proyecto Next.js configurado
- ✅ TypeScript + Tailwind CSS
- ✅ Landing page profesional
- ✅ Documentación completa
- ✅ Estructura de BD diseñada

### Deliverables Completados

#### 1.1 Project Setup
- ✅ `package.json` con dependencias
- ✅ `tsconfig.json` configurado
- ✅ `tailwind.config.js` con paleta personalizada
- ✅ `postcss.config.js` 
- ✅ `next.config.js`
- ✅ `src/` directory structure

#### 1.2 Tipos TypeScript
- ✅ `src/types/index.ts` con 10+ interfaces

#### 1.3 Estilos Globales
- ✅ `src/styles/globals.css` con componentes Tailwind

#### 1.4 Componentes Landing Page
- ✅ `HeroSection.tsx` con contador regresivo
- ✅ `FeaturesSection.tsx` - 6 tarjetas
- ✅ `StatsSection.tsx` - 4 números
- ✅ `CTASection.tsx` - Conversión
- ✅ `Header.tsx` - Navbar sticky
- ✅ `Footer.tsx` - Footer completo

#### 1.5 Página Principal
- ✅ `src/app/page.tsx` integrando todos los componentes

#### 1.6 Base de Datos
- ✅ `DATABASE_SCHEMA.sql` - 10+ tablas + vistas + triggers
- ✅ `DATABASE_SEED.sql` - Datos de ejemplo

#### 1.7 Documentación
- ✅ `README.md` - Guía rápida
- ✅ `DOCUMENTACION.md` - Docs completa (40KB)
- ✅ `DESIGN_PROPOSAL.md` - Propuesta visual
- ✅ `ARQUITECTURA_TECNICA.md` - Detalles técnicos
- ✅ `RESUMEN_EJECUTIVO.md` - Para stakeholders
- ✅ `ROADMAP.md` - Este archivo

### Archivos de Configuración
- ✅ `.env.example` - Variables de entorno
- ✅ `.gitignore` - Filtros Git

### Estadísticas
- **Componentes React**: 6 creados
- **Líneas de Código**: ~3,500+ localizadas
- **Documentación**: ~15,000 palabras
- **Archivos**: 20+ creados

### Próxima Acción
➡️ **Ir a FASE 2**

---

## 🔐 FASE 2: AUTENTICACIÓN & MVP (Semanas 1-2)

### Objetivos
- Implementar autenticación completa con Supabase
- Crear dashboard básico de usuario
- Integrar sistema de votación
- Validar flujo end-to-end

### Tareas Detalladas

#### 2.1 Setup Supabase (Día 1)
```typescript
// src/lib/supabase.ts
- Crear cliente Supabase
- Configurar variables de entorno
- Setup Auth
- Tests de conexión
```

**Checklist:**
- [ ] Crear cuenta en supabase.com
- [ ] Crear proyecto (región: eu-west)
- [ ] Copiar PROJECT_URL y ANON_KEY
- [ ] Configurar .env.local
- [ ] Ejecutar DATABASE_SCHEMA.sql
- [ ] Ejecutar DATABASE_SEED.sql
- [ ] Verificar tablas creadas en Supabase dashboard

#### 2.2 Autenticación (Días 2-3)
```typescript
// src/lib/supabase.ts
- signUp(email, password, nombre)
- signIn(email, password)
- signOut()
- resetPassword(email)
- updateProfile(data)

// src/hooks/useAuth.ts
- Custom hook para autenticación
- Gestión de sesiones
- Persistencia de tokens

// Middleware
- src/middleware.ts
- Protección de rutas
- Redirección
```

**Checklist:**
- [ ] Página de registro (`/auth/registro`)
- [ ] Página de login (`/auth/login`)
- [ ] Página de recuperar contraseña (`/auth/reset-password`)
- [ ] Validación de email
- [ ] Persistencia de sesión
- [ ] Logout functionality
- [ ] Tests de flujo completo

#### 2.3 Store Global (Zustand) (Día 4)
```typescript
// src/store/useAuthStore.ts
- user state
- token state
- isLoading state
- login/logout/signup actions

// src/store/useTapaStore.ts
- tapas list
- filters
- search state

// src/store/useSorteoStore.ts
- user progress
- votos counter
- eligible status
```

#### 2.4 Páginas de Autenticación (Día 5)
```
/auth/
├── registro/
│   └── page.tsx
├── login/
│   └── page.tsx
├── reset-password/
│   └── page.tsx
└── verify-email/
    └── page.tsx
```

**Features:**
- Validación en cliente
- Error messages
- Loading states
- Success feedback

#### 2.5 Dashboard Básico (Día 6)
```
/dashboard/
├── page.tsx (overview)
├── mi-perfil/
│   └── page.tsx
└── mis-votos/
    └── page.tsx
```

#### 2.6 API Routes (Día 7)
```
src/app/api/auth/
├── register.ts
├── login.ts
├── logout.ts
├── refresh-token.ts
└── verify-email.ts
```

### Deliverables
- [ ] Usuarios pueden registrarse
- [ ] Usuarios pueden iniciar sesión
- [ ] Sesión persistente
- [ ] Dashboard accesible
- [ ] Rutas protegidas
- [ ] Tests manuales pasados

### Métricas de Éxito
- Zero auth errors en logs
- Load time < 2s para páginas protegidas
- 100% token refresh working

---

## 🍤 FASE 3: FEATURES CORE (Semanas 3-4)

### Objetivos
- Implementar catálogo de tapas
- Sistema de votación funcional
- Integración Google Maps
- Lector de QR básico
- Pasaporte digital

### 3.1 Página Explora (Días 8-9)
```
/explora/
├── page.tsx (grid de tapas)
├── TapaCard.tsx (card component)
├── SearchBar.tsx (búsqueda)
└── FilterBar.tsx (categorías)
```

**Features:**
- Grid responsivo (1,2,3 cols)
- Filtro por categoría
- Búsqueda por nombre
- Infinite scroll / Pagination

#### 3.2 Página Tapa Individual (Día 10)
```
/tapas/[id]/
└── page.tsx

Información:
- Foto grande
- Ingredientes
- Alergenos
- Puntuación promedio
- Sistema de votación
- Botón: "He probado esta"
```

#### 3.3 Sistema de Votación (Días 11-12)
```typescript
// src/components/VotingComponent.tsx
- Star rating (1-5)
- Comentario opcional
- Envío a servidor
- Actualización UI

// src/app/api/votos/
├── create.ts
├── update.ts
├── delete.ts
└── get-user-votos.ts

// Base de Datos
- INSERT INTO votos
- UNIQUE constraint (usuario, tapa)
- UPDATE vista_progreso_usuarios
```

**Checklist:**
- [ ] Usuario puede votar
- [ ] Un voto por tapa por usuario
- [ ] No pueden votar sin QR previo
- [ ] Edición de voto funciona
- [ ] Puntuación actualiza en tiempo real

#### 3.4 Google Maps (Días 13-14)
```
/mapa/
└── page.tsx (integración Google Maps)

Features:
- Markers para cada bar
- Info window con detalles
- Filtro por tipo
- Click -> Modal detalles
- Ubicación usuario (geolocation)
```

**Checklist:**
- [ ] Mapas carga correctamente
- [ ] Markers visibles
- [ ] Click abre detalles
- [ ] Mobile responsive
- [ ] Performance OK (< 3s load)

### 3.5 Pasaporte Digital (Día 15)
```
/mi-pasaporte/
├── page.tsx
├── ProgressBar.tsx (votos / 5)
├── TapasVotadas.tsx (lista)
└── Achievements.tsx (insignias)

Información mostrada:
- Tapas probadas: [badge de cada una]
- Tapas votadas: 3/5 (progress bar)
- Bares visitados: 5
- Apto para sorteo: SÍ/NO
- Número participante: #1234 (si aplica)
```

### 3.6 API QR Básica (Día 16)
```
src/app/api/qr/
├── generate.ts (generar código QR)
├── validate.ts (validar escaneo)
└── list.ts (listar QRs)

Database:
- INSERT INTO escaneos_qr
- Registrar usuario, bar, timestamp
```

### Deliverables
- [ ] Catálogo visible con 30+ establecimientos
- [ ] Sistema de votación funcionando
- [ ] Google Maps integrado
- [ ] Pasaporte digital mostrando progreso
- [ ] QR validation registrando escaneos

---

## 👨‍💼 FASE 4: ADMIN & SORTEO (Semanas 5-6)

### 4.1 Panel Administrativo
```
/admin/
├── dashboard.tsx
│   ├── KPIs principales
│   ├── Gráficos
│   └── Estadísticas
├── bares/
│   ├── lista.tsx
│   ├── crear.tsx
│   └── editar/[id].tsx
├── tapas/
│   ├── lista.tsx
│   ├── crear.tsx
│   └── editar/[id].tsx
├── votos/
│   ├── lista.tsx
│   ├── validar.tsx
│   └── stats.tsx
├── usuarios/
│   ├── lista.tsx
│   └── exportar.tsx
└── sorteo/
    ├── ejecutar.tsx
    └── resultados.tsx
```

### 4.2 CRUD de Establecimientos
```
GET /api/admin/establecimientos         - Listar
POST /api/admin/establecimientos        - Crear
PUT /api/admin/establecimientos/[id]    - Editar
DELETE /api/admin/establecimientos/[id] - Eliminar
POST /api/admin/establecimientos/qr-gen - Generar QR bulk
```

### 4.3 CRUD de Tapas
```
Similar a establecimientos
```

### 4.4 Sistema de Sorteo
```typescript
// src/app/api/admin/sorteo/ejecutar.ts
- SELECT participantes con >= 5 votos
- Filtrar por criterios (fecha, etc)
- Random winner selection
- UPDATE participantes_sorteo SET ganador = TRUE
- Email notificación
- Registrar en historial_premios
```

### 4.5 Exportación de Datos
```
GET /api/admin/export/participantes.csv
GET /api/admin/export/votos.xlsx
GET /api/admin/export/estadisticas.json
```

### Deliverables
- [ ] Admin panel accesible
- [ ] CRUD de establecimientos completo
- [ ] CRUD de tapas completo
- [ ] Sorteo funcional
- [ ] Exportación CSV/Excel
- [ ] Email de notificación

---

## ⚡ FASE 5: OPTIMIZACIÓN & DEPLOY (Semana 7)

### 5.1 Performance
```
- Lighthouse score target: 95+
- Core Web Vitals optimizados
- Image optimization (Next.js Image)
- Code splitting
- Bundle analysis
```

**Checklist:**
- [ ] Lighthouse score >= 95
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1

### 5.2 Testing
```
- Unit tests (Jest)
- Component tests (RTL)
- E2E tests (Playwright)
- Security testing
```

### 5.3 SEO
```
- Meta tags correctos
- Open Graph
- Structured data (schema.org)
- Sitemap.xml
- robots.txt
```

### 5.4 Deploy
```
Configuración Vercel:
- Environment variables
- Build settings
- Preview deployments
- Auto-scaling

Configuración Supabase:
- Backups configurados
- Monitoring activo
- Alerts activas
```

### 5.5 Documentación
```
- API documentation (Swagger/OpenAPI)
- Deployment guide
- User manual
- Admin guide
- FAQ
```

### Deliverables
- [ ] Performance optimizado
- [ ] Tests cubriendo 80%+
- [ ] SEO implementado
- [ ] Deployment script
- [ ] Documentación completa
- [ ] Production ready

---

## 🚀 FASE 6: SOFT LAUNCH (2 semanas antes del evento)

### 6.1 Beta Testing
```
- 100 users beta
- Feedback recolectado
- Bugs corregidos
- Performance refinado
```

### 6.2 Marketing
```
- Prensa local
- Redes sociales
- Email a bares
- Publicidad online
```

### 6.3 Entrenamiento
```
- Training para admins
- Soporte a bares
- FAQ actualizado
```

### 6.4 Go-Live
```
1 JUNIO 2027: LAUNCH! 🚀
```

---

## 📊 TIMELINE VISUAL

```
Semana │ 1 2 3 4 5 6 7  │ 8 9 │ Launch
─────────────────────────────────────
Fase 1 │ ✅✅✅✅✅✅✅ │     │
       │                │     │
Fase 2 │              ⏳│⏳⏳ │
       │                │ 👈 MVP
Fase 3 │              ⏳│ ⏳⏳ │
       │                │  👈 Core Features
Fase 4 │              ⏳│    ⏳⏳ │
       │                │   👈 Admin & Sorteo
Fase 5 │              ⏳│      ⏳ │
       │                │    👈 Optimización
─────────────────────────────────────
       Actual            Próximo  Launch
```

---

## 💪 CRITERIOS DE ÉXITO POR FASE

### Fase 1 ✅
- Landing page en vivo: ✅
- DB schema funcionando: ✅
- Documentación completa: ✅
- Componentes responsive: ✅

### Fase 2
- 100+ usuarios registrados
- Zero auth errors
- Sesiones persistentes
- Load time < 2s

### Fase 3
- 150+ tapas en catálogo
- 50+ votos registrados
- Google Maps funcionando
- Pasaporte digital visible

### Fase 4
- Admin panel operativo
- Sorteo ejecutable
- Exportación funcionando
- 250+ participantes

### Fase 5
- Lighthouse score >= 95
- 80%+ test coverage
- SEO implementado
- Production ready

---

## 🔧 HERRAMIENTAS & SERVICIOS

```
Desarrollo:
- VS Code
- Git/GitHub
- Node.js 18+
- npm/yarn

Frontend:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

Backend:
- Supabase
- PostgreSQL
- Vercel (hosting)

Servicios Externos:
- Google Maps API
- SendGrid (email)
- Sentry (error tracking)
- Vercel Analytics
```

---

## 📞 COMUNICACIÓN

### Meetings
- Daily standup: 10:00 AM (15 min)
- Weekly review: Friday 4:00 PM (30 min)
- Stakeholder update: Bi-weekly

### Channels
- Slack para comunicación diaria
- GitHub Issues para tracking
- Documentación en repo

---

## ⚠️ RIESGOS & MITIGATION

| Riesgo | Probabilidad | Impacto | Mitigation |
|--------|-------------|--------|-----------|
| Delay BD | Media | Alto | Start early, usar template |
| API errors | Media | Medio | Testing exhaustivo |
| Performance issues | Media | Medio | Optimización early |
| User churn | Baja | Alto | Good UX, engagement |

---

## ✅ CHECKLIST FINAL

- [ ] Landing page deployment
- [ ] Domain configurado
- [ ] DNS record updated
- [ ] SSL certificate activo
- [ ] Analytics instalado
- [ ] Monitoring activo
- [ ] Backup strategy en lugar
- [ ] Team trained
- [ ] Soporte ready

---

**Versión:** 1.0 | **Última actualización:** Febrero 2027 | **Status:** Ready to Execute 🚀
