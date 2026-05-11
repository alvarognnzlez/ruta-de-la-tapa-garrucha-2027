// Tipos para la plataforma Ruta de la Tapa Garrucha 2027

export interface Usuario {
  id: string;
  email: string;
  nombre: string;
  apellidos?: string;
  telefono?: string;
  email_verified: boolean;
  phone_verified: boolean;
  created_at: string;
}

export interface Establecimiento {
  id: string;
  nombre: string;
  descripcion?: string;
  direccion?: string;
  latitud: number;
  longitud: number;
  telefono?: string;
  email?: string;
  website?: string;
  instagram?: string;
  foto_url?: string;
  qr_code_url?: string;
  activo: boolean;
  created_at: string;
}

export interface Tapa {
  id: string;
  establecimiento_id: string;
  nombre: string;
  descripcion?: string;
  ingredientes?: string[];
  alergienos?: string[];
  precio?: number;
  foto_url?: string;
  categoria: 'pescado' | 'carne' | 'vegetariana' | 'postre' | 'otro';
  created_at: string;
  puntuacion_promedio?: number;
  total_votos?: number;
}

export interface Voto {
  id: string;
  usuario_id: string;
  tapa_id: string;
  puntuacion: number; // 1-5
  comentario?: string;
  created_at: string;
}

export interface EscaneoQR {
  id: string;
  usuario_id: string;
  establecimiento_id: string;
  tapa_id?: string;
  fecha_escaneo: string;
  ip_address?: string;
}

export interface ParticipanteSorteo {
  id: string;
  usuario_id: string;
  numero_votos: number;
  fecha_participacion: string;
  numero_participante?: number;
  ganador: boolean;
  fecha_ganador?: string;
}

export interface Administrador {
  id: string;
  usuario_id: string;
  rol: 'editor' | 'admin' | 'superadmin';
  created_at: string;
}

export interface ConfiguracionEvento {
  id: string;
  clave: string;
  valor: string;
  tipo: string;
  descripcion?: string;
}

export interface PremioSorteo {
  id: string;
  nombre: string;
  descripcion?: string;
  valor_aproximado?: number;
  imagen_url?: string;
  created_at: string;
}

export interface EstablecimientoWithTapas extends Establecimiento {
  tapas: Tapa[];
}

export interface ProgressoUsuario {
  id: string;
  email: string;
  nombre: string;
  tapas_votadas: number;
  bares_visitados: number;
  apto_sorteo: boolean;
  numero_participante?: number;
  ganador: boolean;
}
