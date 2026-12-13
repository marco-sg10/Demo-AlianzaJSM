import { MapPin, Phone, Mail } from 'lucide-react'
import { sede } from '../data/sede'

const Footer = () => {
  return (
    <footer className="bg-navy-900 py-16 text-white relative">
      {/* Franja Alianza azul/blanco en borde superior */}
      <div 
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{
          background: 'linear-gradient(90deg, #1456C8 0 50%, #fff 50% 100%)',
        }}
      />
      <div className="mx-auto max-w-[1320px] px-8">
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Columna 1: Logo y descripción */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/escudo-alianza.svg"
                alt="Escudo Alianza Lima"
                className="h-12 w-auto"
                width={48}
                height={48}
              />
              <div>
                <p className="font-condensed text-xl font-bold leading-tight">
                  Alianza Lima SJM
                </p>
                <p className="text-eyebrow text-white/70 uppercase">Academia de Fútbol</p>
              </div>
            </div>
            <p className="font-body text-body text-white/70 leading-relaxed">
              Formación profesional de fútbol para niños y jóvenes en San Juan de Miraflores, Lima.
            </p>
          </div>

          {/* Columna 2: Sede */}
          <div>
            <h3 className="font-condensed text-h3 font-bold mb-4">Sede</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-sky" />
                <p className="font-body text-small text-white/80">
                  {sede.direccion}
                  <br />
                  {sede.referencia}
                  <br />
                  {sede.distrito}
                </p>
              </div>
            </div>
          </div>

          {/* Columna 3: Informes */}
          <div>
            <h3 className="font-condensed text-h3 font-bold mb-4">Informes</h3>
            <ul className="space-y-3">
              {sede.telefonos.map((telefono) => (
                <li key={telefono.marcar}>
                  <a href={`tel:+${telefono.marcar}`} className="flex items-center gap-3 font-body text-small text-white/80 hover:text-white transition-colors">
                    <Phone size={16} className="text-sky" />
                    {telefono.mostrar}
                  </a>
                </li>
              ))}
              <li>
                <a href="mailto:info@alianzalimasjm.com" className="flex items-center gap-3 font-body text-small text-white/80 hover:text-white transition-colors">
                  <Mail size={16} className="text-sky" />
                  info@alianzalimasjm.com
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Enlaces y redes */}
          <div>
            <h3 className="font-condensed text-h3 font-bold mb-4">Enlaces</h3>
            <ul className="space-y-2 font-body text-small text-white/80 mb-6">
              <li><a href="#categorias" className="hover:text-white transition-colors">Categorías</a></li>
              <li><a href="#matricula-verano" className="hover:text-white transition-colors">Matrícula 2027</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Preguntas Frecuentes</a></li>
            </ul>
            
            {/* Redes sociales con SVG inline */}
            <div className="flex gap-3">
              <a 
                href={sede.redes.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" 
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a 
                href={sede.redes.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" 
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a 
                href={sede.redes.youtube} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" 
                aria-label="YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="font-body text-small text-white/70">
            © {new Date().getFullYear()} Alianza Lima SJM. Academia de Fútbol en San Juan de Miraflores.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
