# Ruta de la Tapa Garrucha 2027

Plataforma web interactiva para votar las mejores tapas de Garrucha, Almería. Participa, vota y gana premios.

## Inicio Rapido

### Requisitos Previos
- Node.js 18 o superior y npm
- PocketBase (Incluido en la carpeta local del proyecto)

### 1. Clonar el Repositorio

```bash
git clone <url-del-repo>
cd ruta-de-la-tapa-garrucha-2027
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Base de Datos (PocketBase)

El motor de base de datos se ejecuta localmente para mayor velocidad y estabilidad. Para iniciar el panel visual de control:

1. Ejecutar el servidor de datos desde el directorio de pocketbase:
   ```bash
   cd pocketbase_dir
   ./pocketbase.exe serve
   ```
2. Acceder al panel administrativo en: http://localhost:8090/_/

### 4. Variables de Entorno

Configurar el archivo .env.local con las claves necesarias:

```env
NEXT_PUBLIC_POCKETBASE_URL=http://127.0.0.1:8090
NEXT_PUBLIC_GOOGLE_MAPS_KEY=xxx_your_maps_key_xxx

NEXT_PUBLIC_EVENTO_NOMBRE=Ruta de la Tapa de Garrucha 2027
NEXT_PUBLIC_EVENTO_FECHA_INICIO=2027-06-01
NEXT_PUBLIC_EVENTO_FECHA_FIN=2027-06-30
```

### 5. Ejecutar Aplicacion en Desarrollo

```bash
npm run dev
```

Abre http://localhost:3000 en tu navegador para visualizar la web interactiva.

---

## Estructura del Proyecto

```
src/
├── app/              # Paginas principales (Next.js 14 App Router)
├── components/       # Componentes React reutilizables
├── lib/              # Clientes de base de datos y utilidades
├── types/            # Definiciones de tipos TypeScript
└── styles/           # Configuración visual y estilos globales
```

Documentación tecnica completa disponible en: DOCUMENTACION.md

---

## Diseno y Apariencia

### Paleta de Colores Corporativa

| Color | Hex | Uso |
|-------|-----|-----|
| Azul Marino | #002366 | Primario |
| Rojo Gamba | #DC143C | Secundario |
| Blanco Puro | #FFFFFF | Fondo |

### Tipografia Utilizada

- Display: Playfair Display (para titulos principales)
- Accent: Montserrat (para botones e interaccion)
- Body: Inter (para lecturabilidad en textos largos)

---

## Comandos Disponibles

```bash
# Modo Desarrollo
npm run dev              # Inicia el servidor Next.js local

# Entorno Produccion
npm run build            # Construye el paquete para despliegue
npm start                # Sirve la aplicacion optimizada
```

---

## Caracteristicas y Estado

### Estado Completado
- Creacion de Landing Page profesional y responsiva
- Implementacion de sistema de base de datos local con PocketBase
- Modulos de Autenticacion de usuarios funcionales
- Registro e inicio de sesion validados

### Siguientes Pasos Planificados
- Integracion final del Mapa Geolocalizado interactivo
- Desarrollo del lector de codigos QR nativo en la aplicacion
- Interfaz dinamica para el Pasaporte Digital del usuario
- Logica para generacion automatica del sorteo final

---

## Seguridad Implementada

- Proteccion de variables sensibles en entorno aislado
- Almacenamiento seguro de contrasenas (Hashing nativo)
- Validacion de tipos en backend y frontend con TypeScript
- Gestion de CORS y politicas de acceso seguro API

---

## Licencia

Licencia MIT - Autorizado para su uso y modificacion tanto en entornos comerciales como personales.

---

## Creditos

Sistema disenado y desarrollado para impulsar el desarrollo gastronomico y tecnologico del evento en Garrucha, Almeria.

Version actual: 1.1.0 | Ultima actualizacion: Mayo 2026
