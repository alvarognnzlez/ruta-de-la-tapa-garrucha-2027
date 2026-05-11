-- ============================================================================
-- SEED DATA: Datos de ejemplo para desarrollo y demostración
-- Ejecutar DESPUÉS de crear el esquema
-- ============================================================================

-- Insertar administradores
INSERT INTO usuarios (email, nombre, apellidos, email_verified) VALUES
('admin@rutadelatapa.es', 'Admin', 'Sistema', TRUE)
RETURNING id AS admin_id;

-- Guardar el ID del admin (reemplazar en queries siguientes)
-- SET @admin_id = 'xxx';

-- Insertar algunos bares de ejemplo
INSERT INTO establecimientos (nombre, descripcion, direccion, latitud, longitud, telefono, email, website, instagram, foto_url, activo) VALUES
('Bar La Gamba', 'Especialista en tapas de marisco', 'Calle Marina 15, Garrucha', 36.7441, -1.8132, '+34 950 130 000', 'info@lagamba.es', 'www.lagamba.es', '@barlagamba', 'https://images.unsplash.com/photo-1504674900769-7f9e18d1cdfb?w=500', TRUE),
('Taberna El Malecón', 'Vistas al puerto desde la terraza', 'Paseo Marítimo s/n, Garrucha', 36.7450, -1.8140, '+34 950 130 111', 'info@malecon.es', 'www.malecon.es', '@tabernamalecon', 'https://images.unsplash.com/photo-1555939594-58d7cb561f1f?w=500', TRUE),
('Casa Pepe', 'Tradición y modernidad en cada tapa', 'Calle Real 8, Garrucha', 36.7435, -1.8120, '+34 950 130 222', 'casapepe@email.es', 'www.casapepe.es', '@casapepe_tapa', 'https://images.unsplash.com/photo-1517521131902-0f6674725895?w=500', TRUE),
('Mesón Los Arcos', 'Especialidades de carne', 'Plaza Mayor 5, Garrucha', 36.7440, -1.8125, '+34 950 130 333', 'arcos@email.es', NULL, '@mesonlosarcos', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', TRUE),
('Taberna Vegetal', 'Tapas vegetarianas creativas', 'Avenida Mediterránea 12, Garrucha', 36.7445, -1.8135, '+34 950 130 444', 'vegetal@email.es', 'www.tabernavegetal.es', '@tabernavegetal', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500', TRUE);

-- Insertar tapas para cada bar
INSERT INTO tapas (establecimiento_id, nombre, descripcion, ingredientes, alergienos, precio, foto_url, categoria) VALUES
-- Bar La Gamba
(
  (SELECT id FROM establecimientos WHERE nombre = 'Bar La Gamba' LIMIT 1),
  'Gamba Roja a la Sal',
  'La famosa Gamba Roja de Garrucha preparada en su propio jugo',
  '["Gamba Roja", "Sal Marina", "Aceite de Oliva"]',
  '["Marisco"]',
  5.50,
  'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500',
  'pescado'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Bar La Gamba' LIMIT 1),
  'Espetos en Aceite',
  'Boquerones en vinagre estilo Garrucha',
  '["Boquerones", "Vinagre", "Aceite"]',
  '["Pescado"]',
  4.00,
  'https://images.unsplash.com/photo-1584856391762-6b0c95e1b0db?w=500',
  'pescado'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Bar La Gamba' LIMIT 1),
  'Sepia a la Tinta',
  'Sepia en su tinta con ajetes crujientes',
  '["Sepia", "Tinta de Sepia", "Ajetes"]',
  '["Marisco", "Molusco"]',
  6.00,
  'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500',
  'pescado'
);

-- Taberna El Malecón
INSERT INTO tapas (establecimiento_id, nombre, descripcion, ingredientes, alergienos, precio, foto_url, categoria) VALUES
(
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna El Malecón' LIMIT 1),
  'Dorada en Sal',
  'Dorada silvestre recién llegada del Mediterráneo',
  '["Dorada", "Sal Marina", "Limón"]',
  '["Pescado"]',
  7.50,
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
  'pescado'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna El Malecón' LIMIT 1),
  'Croquetas de Marisco',
  'Croquetas caseras con surtido de marisco',
  '["Marisco", "Bechamel", "Pan Rallado"]',
  '["Gluten", "Marisco", "Huevo", "Lácteos"]',
  4.50,
  'https://images.unsplash.com/photo-1599599810694-e5c24e3d81c0?w=500',
  'pescado'
);

-- Casa Pepe
INSERT INTO tapas (establecimiento_id, nombre, descripcion, ingredientes, alergienos, precio, foto_url, categoria) VALUES
(
  (SELECT id FROM establecimientos WHERE nombre = 'Casa Pepe' LIMIT 1),
  'Rabo de Toro',
  'Cola de res guisada con judías y hortalizas',
  '["Cola de Res", "Judías", "Tomate", "Cebolla"]',
  NULL,
  5.00,
  'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500',
  'carne'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Casa Pepe' LIMIT 1),
  'Morcilla de Burgos',
  'Morcilla fina con patatas paja',
  '["Morcilla", "Patata"]',
  '["Gluten"]',
  4.50,
  'https://images.unsplash.com/photo-1555939594-58d7cb561f1f?w=500',
  'carne'
);

-- Mesón Los Arcos
INSERT INTO tapas (establecimiento_id, nombre, descripcion, ingredientes, alergienos, precio, foto_url, categoria) VALUES
(
  (SELECT id FROM establecimientos WHERE nombre = 'Mesón Los Arcos' LIMIT 1),
  'Carne Mechá en Pepino',
  'Carne desmenuzada en pepino encurtido',
  '["Carne de Res", "Pepino", "Vinagre"]',
  NULL,
  5.50,
  'https://images.unsplash.com/photo-1555939594-58d7cb561f1f?w=500',
  'carne'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Mesón Los Arcos' LIMIT 1),
  'Jamón Ibérico de Bellota',
  'Jamón ibérico 100% de bellota, cortado a cuchillo',
  '["Jamón Ibérico"]',
  NULL,
  8.00,
  'https://images.unsplash.com/photo-1579588425555-c3ce17fd4351?w=500',
  'carne'
);

-- Taberna Vegetal
INSERT INTO tapas (establecimiento_id, nombre, descripcion, ingredientes, alergienos, precio, foto_url, categoria) VALUES
(
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna Vegetal' LIMIT 1),
  'Champiñones al Ajillo',
  'Champiñones silvestres salteados con ajo y perejil',
  '["Champiñones", "Ajo", "Perejil", "Aceite Oliva"]',
  NULL,
  4.00,
  'https://images.unsplash.com/photo-1607261837499-0f4517e36f51?w=500',
  'vegetariana'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna Vegetal' LIMIT 1),
  'Hummus de Remolacha',
  'Hummus de garbanzos y remolacha asada',
  '["Garbanzos", "Remolacha", "Tahini", "Limón"]',
  '["Sésamo"]',
  3.50,
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
  'vegetariana'
),
(
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna Vegetal' LIMIT 1),
  'Espinacas con Pasas y Piñones',
  'Espinacas frescas salteadas',
  '["Espinacas", "Pasas", "Piñones", "Aceite Oliva"]',
  '["Frutos Secos"]',
  4.50,
  'https://images.unsplash.com/photo-1473093295203-cad00df16e50?w=500',
  'vegetariana'
);

-- Insertar usuarios de prueba
INSERT INTO usuarios (email, nombre, apellidos, telefono, email_verified) VALUES
('usuario1@example.com', 'Juan', 'García López', '+34 600 111 111', TRUE),
('usuario2@example.com', 'María', 'Rodríguez Martín', '+34 600 222 222', TRUE),
('usuario3@example.com', 'Carlos', 'Fernández Pérez', '+34 600 333 333', FALSE),
('usuario4@example.com', 'Isabel', 'González Sánchez', '+34 600 444 444', TRUE);

-- Insertar algunos votos de ejemplo
INSERT INTO votos (usuario_id, tapa_id, puntuacion, comentario) VALUES
(
  (SELECT id FROM usuarios WHERE email = 'usuario1@example.com' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Gamba Roja a la Sal' LIMIT 1),
  5,
  '¡Excelente! La mejor gamba que he probado'
),
(
  (SELECT id FROM usuarios WHERE email = 'usuario1@example.com' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Dorada en Sal' LIMIT 1),
  4,
  'Muy buena, aunque un poco cara'
),
(
  (SELECT id FROM usuarios WHERE email = 'usuario2@example.com' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Champiñones al Ajillo' LIMIT 1),
  5,
  'Perfecta para vegetarianos'
),
(
  (SELECT id FROM usuarios WHERE email = 'usuario2@example.com' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Gamba Roja a la Sal' LIMIT 1),
  5,
  'El producto es de primera calidad'
);

-- Insertar escaneos QR (validación)
INSERT INTO escaneos_qr (usuario_id, establecimiento_id, tapa_id, fecha_escaneo) VALUES
(
  (SELECT id FROM usuarios WHERE email = 'usuario1@example.com' LIMIT 1),
  (SELECT id FROM establecimientos WHERE nombre = 'Bar La Gamba' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Gamba Roja a la Sal' LIMIT 1),
  NOW()
),
(
  (SELECT id FROM usuarios WHERE email = 'usuario1@example.com' LIMIT 1),
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna El Malecón' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Dorada en Sal' LIMIT 1),
  NOW()
),
(
  (SELECT id FROM usuarios WHERE email = 'usuario2@example.com' LIMIT 1),
  (SELECT id FROM establecimientos WHERE nombre = 'Taberna Vegetal' LIMIT 1),
  (SELECT id FROM tapas WHERE nombre = 'Champiñones al Ajillo' LIMIT 1),
  NOW()
);

-- ============================================================================
-- VERIFICAR DATOS INSERTADOS
-- ============================================================================

-- Ver todos los bares
SELECT nombre, direccion, activo FROM establecimientos;

-- Ver todas las tapas
SELECT t.nombre, e.nombre as bar, t.puntuacion_promedio FROM vista_tapas_resumen t;

-- Ver progreso de usuarios
SELECT * FROM vista_progreso_usuarios;

-- Comentar votos de usuario específico
SELECT u.nombre, t.nombre as tapa, v.puntuacion, v.comentario
FROM votos v
JOIN usuarios u ON v.usuario_id = u.id
JOIN tapas t ON v.tapa_id = t.id
ORDER BY v.created_at DESC;
