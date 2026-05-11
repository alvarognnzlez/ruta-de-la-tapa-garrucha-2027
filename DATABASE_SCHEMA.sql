-- ============================================================================
-- SCHEMA: RUTA DE LA TAPA GARRUCHA 2027
-- Diseño de Base de Datos para la Plataforma de Votación y Sorteo
-- ============================================================================

-- Tabla: usuarios
-- Almacena información de usuarios registrados
CREATE TABLE usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  nombre VARCHAR(255) NOT NULL,
  apellidos VARCHAR(255),
  telefono VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  email_verified BOOLEAN DEFAULT FALSE,
  phone_verified BOOLEAN DEFAULT FALSE
);

-- Tabla: establecimientos (Bares/Restaurantes)
-- Catálogo de bares y restaurantes participantes
CREATE TABLE establecimientos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  direccion VARCHAR(500),
  latitud DECIMAL(10, 8),
  longitud DECIMAL(11, 8),
  telefono VARCHAR(20),
  email VARCHAR(255),
  website VARCHAR(500),
  instagram VARCHAR(255),
  foto_url VARCHAR(500),
  qr_code_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  activo BOOLEAN DEFAULT TRUE
);

-- Tabla: tapas
-- Catálogo de tapas de cada establecimiento
CREATE TABLE tapas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  establecimiento_id UUID NOT NULL REFERENCES establecimientos(id) ON DELETE CASCADE,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  ingredientes TEXT, -- JSON array
  alergienos VARCHAR(500), -- JSON array
  precio DECIMAL(8, 2),
  foto_url VARCHAR(500),
  categoria VARCHAR(100), -- pescado, carne, vegetariana, postre, etc
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: escaneos_qr
-- Registra cuándo un usuario escanea un QR en un bar
CREATE TABLE escaneos_qr (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  establecimiento_id UUID NOT NULL REFERENCES establecimientos(id) ON DELETE CASCADE,
  tapa_id UUID REFERENCES tapas(id) ON DELETE SET NULL,
  fecha_escaneo TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  UNIQUE(usuario_id, establecimiento_id, tapa_id)
);

-- Tabla: votos
-- Sistema de votación de tapas
CREATE TABLE votos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tapa_id UUID NOT NULL REFERENCES tapas(id) ON DELETE CASCADE,
  puntuacion INTEGER CHECK (puntuacion >= 1 AND puntuacion <= 5),
  comentario TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(usuario_id, tapa_id) -- Un voto por tapa por usuario
);

-- Tabla: participantes_sorteo
-- Registra usuarios que participan en el sorteo
CREATE TABLE participantes_sorteo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
  numero_votos INTEGER NOT NULL DEFAULT 0,
  fecha_participacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  numero_participante INTEGER, -- Número asignado para el sorteo
  ganador BOOLEAN DEFAULT FALSE,
  fecha_ganador TIMESTAMP
);

-- Tabla: administradores
-- Gestión de permisos administrativos
CREATE TABLE administradores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
  rol VARCHAR(50) DEFAULT 'editor', -- editor, admin, superadmin
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by UUID REFERENCES administradores(id) ON DELETE SET NULL
);

-- Tabla: configuracion_evento
-- Parámetros globales del evento
CREATE TABLE configuracion_evento (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(100) NOT NULL UNIQUE,
  valor VARCHAR(1000),
  tipo VARCHAR(50), -- string, number, boolean, json, date
  descripcion TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_by UUID REFERENCES administradores(id) ON DELETE SET NULL
);

-- Tabla: premios_sorteo
-- Información de premios del sorteo
CREATE TABLE premios_sorteo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  valor_aproximado DECIMAL(12, 2),
  imagen_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: historial_premios
-- Historial de premios entregados
CREATE TABLE historial_premios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ganador_id UUID NOT NULL REFERENCES participantes_sorteo(id) ON DELETE CASCADE,
  premio_id UUID NOT NULL REFERENCES premios_sorteo(id) ON DELETE SET NULL,
  fecha_entrega TIMESTAMP,
  creado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- ÍNDICES PARA OPTIMIZACIÓN
-- ============================================================================

-- Búsqueda rápida de votos por usuario
CREATE INDEX idx_votos_usuario_id ON votos(usuario_id);
CREATE INDEX idx_votos_tapa_id ON votos(tapa_id);

-- Búsqueda de escaneos por usuario
CREATE INDEX idx_escaneos_usuario_id ON escaneos_qr(usuario_id);
CREATE INDEX idx_escaneos_establecimiento_id ON escaneos_qr(establecimiento_id);

-- Búsqueda de tapas por establecimiento
CREATE INDEX idx_tapas_establecimiento_id ON tapas(establecimiento_id);
CREATE INDEX idx_tapas_categoria ON tapas(categoria);

-- Búsqueda de participantes por votos
CREATE INDEX idx_participantes_votos ON participantes_sorteo(numero_votos DESC);

-- ============================================================================
-- VISTAS ÚTILES
-- ============================================================================

-- Vista: Resumen de tapas con puntuación promedio
CREATE VIEW vista_tapas_resumen AS
SELECT 
  t.id,
  t.nombre,
  t.descripcion,
  t.foto_url,
  t.categoria,
  e.nombre as establecimiento,
  e.id as establecimiento_id,
  COUNT(v.id) as total_votos,
  ROUND(AVG(v.puntuacion)::numeric, 2) as puntuacion_promedio,
  MIN(v.puntuacion) as puntuacion_minima,
  MAX(v.puntuacion) as puntuacion_maxima
FROM tapas t
LEFT JOIN establecimientos e ON t.establecimiento_id = e.id
LEFT JOIN votos v ON t.id = v.tapa_id
GROUP BY t.id, t.nombre, t.descripcion, t.foto_url, t.categoria, e.nombre, e.id;

-- Vista: Progreso de usuarios en el sorteo
CREATE VIEW vista_progreso_usuarios AS
SELECT 
  u.id,
  u.email,
  u.nombre,
  COUNT(DISTINCT v.tapa_id) as tapas_votadas,
  COUNT(DISTINCT e.id) as bares_visitados,
  CASE 
    WHEN COUNT(DISTINCT v.tapa_id) >= 5 THEN TRUE 
    ELSE FALSE 
  END as apto_sorteo,
  p.numero_participante,
  p.ganador
FROM usuarios u
LEFT JOIN votos v ON u.id = v.usuario_id
LEFT JOIN tapas t ON v.tapa_id = t.id
LEFT JOIN establecimientos e ON t.establecimiento_id = e.id
LEFT JOIN participantes_sorteo p ON u.id = p.usuario_id
GROUP BY u.id, u.email, u.nombre, p.numero_participante, p.ganador;

-- ============================================================================
-- DATOS DE CONFIGURACIÓN INICIAL
-- ============================================================================

INSERT INTO configuracion_evento (clave, valor, tipo, descripcion) VALUES
('evento_nombre', 'Ruta de la Tapa de Garrucha 2027', 'string', 'Nombre oficial del evento'),
('evento_fecha_inicio', '2027-06-01', 'date', 'Fecha de inicio del evento'),
('evento_fecha_fin', '2027-06-30', 'date', 'Fecha de fin del evento'),
('evento_ciudad', 'Garrucha, Almería', 'string', 'Ubicación del evento'),
('minimo_votos_sorteo', '5', 'number', 'Mínimo de tapas votadas para participar en sorteo'),
('activo', 'true', 'boolean', 'Si el evento está activo'),
('color_primario', '#002366', 'string', 'Color azul marino'),
('color_secundario', '#DC143C', 'string', 'Color rojo gamba'),
('color_blanco', '#FFFFFF', 'string', 'Color blanco');

-- ============================================================================
-- FUNCIONES ÚTILES
-- ============================================================================

-- Función para actualizar el timestamp de updated_at
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar trigger a tablas
CREATE TRIGGER trigger_usuarios_updated
BEFORE UPDATE ON usuarios
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trigger_establecimientos_updated
BEFORE UPDATE ON establecimientos
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trigger_tapas_updated
BEFORE UPDATE ON tapas
FOR EACH ROW EXECUTE FUNCTION update_timestamp();
