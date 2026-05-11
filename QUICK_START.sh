#!/usr/bin/env bash

# 🚀 RUTA DE LA TAPA GARRUCHA 2027 - QUICK START GUIDE
# 
# Este script te guía a través del setup inicial del proyecto.
# Ejecuta: bash ./QUICK_START.sh

echo "
╔═════════════════════════════════════════════════════════════════╗
║                                                                 ║
║     🍤 RUTA DE LA TAPA GARRUCHA 2027 - QUICK START 🍤          ║
║                                                                 ║
║          Plataforma interactiva para votar tapas               ║
║          Garrucha, Almería - 1 Junio 2027                      ║
║                                                                 ║
╚═════════════════════════════════════════════════════════════════╝
"

echo "✅ PASO 1: Verificar Node.js"
if command -v node &> /dev/null; then
    echo "   ✓ Node.js: $(node --version)"
    echo "   ✓ npm: $(npm --version)"
else
    echo "   ❌ Node.js no está instalado"
    echo "   Descargar desde: https://nodejs.org/"
    exit 1
fi

echo ""
echo "✅ PASO 2: Instalar dependencias"
echo "   Ejecutando: npm install"
npm install

echo ""
echo "✅ PASO 3: Crear archivo .env.local"
if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo "   ✓ .env.local creado"
    echo "   ⚠️  TODO: Llenar variables de entorno:"
    echo "      - NEXT_PUBLIC_SUPABASE_URL"
    echo "      - NEXT_PUBLIC_SUPABASE_ANON_KEY"
    echo "      - NEXT_PUBLIC_GOOGLE_MAPS_KEY (opcional)"
else
    echo "   ✓ .env.local ya existe"
fi

echo ""
echo "✅ PASO 4: Setup Base de Datos (MANUAL)"
echo "   Por favor realiza estos pasos:"
echo ""
echo "   1. Ve a: https://supabase.com"
echo "   2. Crea una cuenta (si no tienes)"
echo "   3. Crea un nuevo proyecto"
echo "   4. En dashboard → SQL Editor"
echo "   5. Nueva query y copia todo de DATABASE_SCHEMA.sql"
echo "   6. Ejecuta (⌘/Ctrl + Enter)"
echo "   7. Copia PROJECT_URL y ANON_KEY a .env.local"
echo ""
echo "   Opcional - Datos de ejemplo:"
echo "   8. Ejecuta DATABASE_SEED.sql también"
echo ""

echo "✅ PASO 5: Iniciar servidor de desarrollo"
echo "   Ejecutando: npm run dev"
echo ""
echo "   La página estará en: http://localhost:3000"
echo "   Para detener: Presiona Ctrl+C"
echo ""

# Preguntar si continuar
read -p "¿Deseas iniciar el servidor de desarrollo ahora? (s/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    npm run dev
else
    echo ""
    echo "🎯 Próximos pasos:"
    echo "   1. Configura .env.local con credenciales de Supabase"
    echo "   2. Ejecuta: npm run dev"
    echo "   3. Abre: http://localhost:3000"
    echo ""
    echo "📚 Documentación:"
    echo "   - README.md - Guía general"
    echo "   - DOCUMENTACION.md - Docs completa"
    echo "   - ROADMAP.md - Plan de implementación"
    echo ""
fi
