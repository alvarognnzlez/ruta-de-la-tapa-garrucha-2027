'use client';

import React from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      {/* Main footer content */}
      <div className="container-main py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Sobre nosotros */}
          <div>
            <h3 className="text-xl font-bold mb-4 font-display">Ruta de la Tapa</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              La plataforma interactiva que celebra la gastronomía de Garrucha. Vota, participa
              y gana.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-bold mb-4 font-display">Enlaces</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-gray-300 hover:text-secondary transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/explora" className="text-gray-300 hover:text-secondary transition-colors">
                  Explorar Tapas
                </a>
              </li>
              <li>
                <a href="/mapa" className="text-gray-300 hover:text-secondary transition-colors">
                  Mapa de Bares
                </a>
              </li>
              <li>
                <a href="/bases" className="text-gray-300 hover:text-secondary transition-colors">
                  Bases del Sorteo
                </a>
              </li>
            </ul>
          </div>

          {/* Información legal */}
          <div>
            <h4 className="text-lg font-bold mb-4 font-display">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/privacidad" className="text-gray-300 hover:text-secondary transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="/terminos" className="text-gray-300 hover:text-secondary transition-colors">
                  Términos de Uso
                </a>
              </li>
              <li>
                <a href="/cookies" className="text-gray-300 hover:text-secondary transition-colors">
                  Gestión de Cookies
                </a>
              </li>
              <li>
                <a href="/contacto" className="text-gray-300 hover:text-secondary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-lg font-bold mb-4 font-display">Contacto</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-gray-300">Garrucha, Almería, España</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-secondary flex-shrink-0" />
                <a
                  href="tel:+34950000000"
                  className="text-gray-300 hover:text-secondary transition-colors"
                >
                  +34 950 000 000
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-secondary flex-shrink-0" />
                <a
                  href="mailto:info@rutadelatapa.es"
                  className="text-gray-300 hover:text-secondary transition-colors text-xs sm:text-sm"
                >
                  info@rutadelatapa.es
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700"></div>

        {/* Bottom footer */}
        <div className="pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-300 text-center md:text-left">
            © {currentYear} Ruta de la Tapa de Garrucha 2027. Todos los derechos reservados.
          </p>
          <p className="text-sm text-gray-400">
            Diseñado con cariño para la comunidad de Garrucha by <a href="https://instagram.com/alvarognnzlez" className="text-secondary hover:text-white font-bold transition-colors">@alvarognnzlez</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
