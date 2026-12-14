import { Music, ArrowUp } from 'lucide-react'
import { telefonos, sede } from '../data/academia'

const FooterV4 = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="flex flex-col"
      style={{ flex: '0 0 auto', background: '#050A1E', borderTop: '1px solid rgba(255,255,255,0.12)', position: 'relative', zIndex: 1 }}
    >
      {/* Línea de luz */}
      <div
        className="w-full h-px mx-auto"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(143,176,255,0.5) 50%, transparent)',
          width: '40%'
        }}
      />
      
      <div className="mx-auto max-w-[1248px] px-6" style={{ paddingTop: '72px', paddingBottom: '48px' }}>
        <div className="grid lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-12 lg:gap-12 items-start" style={{ gap: '48px' }}>
          {/* Marca */}
          <div>
            <a href="#inicio" className="brand flex items-center gap-3 mb-3.5">
              <svg 
                className="w-[56px] h-[56px]" 
                viewBox="0 0 38 44" 
                aria-hidden="true"
                fill="none"
              >
                <path d="M2 3h34v22c0 9-8 15-17 18C10 40 2 34 2 25z" fill="#fff"/>
                <g fill="#0B3A8F">
                  <rect x="6" y="6" width="4.2" height="30"/>
                  <rect x="14" y="6" width="4.2" height="33"/>
                  <rect x="21.8" y="6" width="4.2" height="33"/>
                  <rect x="29.6" y="6" width="3.4" height="30"/>
                </g>
              </svg>
              <span className="grid leading-none">
                <small className="font-condensed font-semibold tracking-[0.16em] text-[12px] uppercase text-[#8FA8FF]">
                  ACADEMIA OFICIAL
                </small>
                <b className="font-display font-bold text-[28px] tracking-[0.02em] mt-1" style={{ color: '#FFFFFF', fontWeight: '700' }}>
                  Alianza Lima SJM
                </b>
              </span>
            </a>
            <p className="text-[#C9D2E8] text-[16px] leading-[1.6] mb-4" style={{ maxWidth: '360px' }}>
              Academia de fútbol formativo en San Juan de Miraflores, con la metodología del club.
            </p>
            {/* Redes solo si existen y no son TODO-CLIENTE */}
            {sede.redes && sede.redes.facebook && !sede.redes.facebook.includes('TODO-CLIENTE') && (
              <div className="flex gap-3">
                {sede.redes.facebook && !sede.redes.facebook.includes('TODO-CLIENTE') && (
                  <a 
                    href={sede.redes.facebook} 
                    target="_blank"
                    rel="noopener"
                    className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center hover:bg-[#8FB0FF] hover:text-[#070C24] transition-colors"
                    aria-label="Facebook"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                )}
                {sede.redes.instagram && !sede.redes.instagram.includes('TODO-CLIENTE') && (
                  <a 
                    href={sede.redes.instagram} 
                    target="_blank"
                    rel="noopener"
                    className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center hover:bg-[#8FB0FF] hover:text-[#070C24] transition-colors"
                    aria-label="Instagram"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
                {sede.redes.tiktok && !sede.redes.tiktok.includes('TODO-CLIENTE') && (
                  <a 
                    href={sede.redes.tiktok} 
                    target="_blank"
                    rel="noopener"
                    className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center hover:bg-[#8FB0FF] hover:text-[#070C24] transition-colors"
                    aria-label="TikTok"
                  >
                    <Music size={18} className="stroke-current" strokeWidth={1.8} />
                  </a>
                )}
                {sede.redes.youtube && !sede.redes.youtube.includes('TODO-CLIENTE') && (
                  <a 
                    href={sede.redes.youtube} 
                    target="_blank"
                    rel="noopener"
                    className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center hover:bg-[#8FB0FF] hover:text-[#070C24] transition-colors"
                    aria-label="YouTube"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 9.07 0 12 0 12s0 2.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 14.93 24 12 24 12s0-2.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>
          
          {/* Sede */}
          <div>
            <h5 className="font-condensed font-bold tracking-[0.14em] text-[13px] uppercase text-[#8FA8FF] mb-3" style={{ fontWeight: '700' }}>
              SEDE
            </h5>
            <ul className="list-none space-y-3 text-[#E6EAF5] text-[16px] leading-[1.5]">
              <li>Campo La 10</li>
              <li>Vargas Machuca 211</li>
              <li>Al lado del Instituto Gilda</li>
              <li>San Juan de Miraflores</li>
            </ul>
          </div>
          
          {/* Informes */}
          <div>
            <h5 className="font-condensed font-bold tracking-[0.14em] text-[13px] uppercase text-[#8FA8FF] mb-3" style={{ fontWeight: '700' }}>
              INFORMES
            </h5>
            <ul className="list-none space-y-3 text-[#E6EAF5] text-[16px] leading-[1.5]">
              {telefonos.map((tel, index) => (
                <li key={index}>
                  <a 
                    href={`tel:+51${tel.mostrar.replace(/\s/g, '')}`}
                    className="hover:text-[#8FA8FF] transition-colors underline decoration-[1px] underline-offset-4"
                    style={{ transitionDuration: '150ms' }}
                  >
                    {tel.mostrar}
                  </a>
                </li>
              ))}
              <li>Lunes a sábado</li>
            </ul>
          </div>
          
          {/* Enlaces */}
          <div>
            <h5 className="font-condensed font-bold tracking-[0.14em] text-[13px] uppercase text-[#8FA8FF] mb-3" style={{ fontWeight: '700' }}>
              ENLACES
            </h5>
            <ul className="list-none space-y-3">
              <li><a href="#categorias" className="text-[#E6EAF5] hover:text-[#8FA8FF] transition-colors underline decoration-[1px] underline-offset-4 text-[16px] leading-[1.5]" style={{ transitionDuration: '150ms' }}>Programas</a></li>
              <li><a href="#matricula" className="text-[#E6EAF5] hover:text-[#8FA8FF] transition-colors underline decoration-[1px] underline-offset-4 text-[16px] leading-[1.5]" style={{ transitionDuration: '150ms' }}>Matrícula 2027</a></li>
              <li><a href="#sede" className="text-[#E6EAF5] hover:text-[#8FA8FF] transition-colors underline decoration-[1px] underline-offset-4 text-[16px] leading-[1.5]" style={{ transitionDuration: '150ms' }}>Sede</a></li>
              <li><a href="#contacto" className="text-[#E6EAF5] hover:text-[#8FA8FF] transition-colors underline decoration-[1px] underline-offset-4 text-[16px] leading-[1.5]" style={{ transitionDuration: '150ms' }}>Contacto</a></li>
              <li><a href="#faq-footer" className="text-[#E6EAF5] hover:text-[#8FA8FF] transition-colors underline decoration-[1px] underline-offset-4 text-[16px] leading-[1.5]" style={{ transitionDuration: '150ms' }}>Preguntas frecuentes</a></li>
            </ul>
          </div>
        </div>
        
        {/* Barra inferior */}
        <div 
          className="flex justify-between items-center mt-6 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}
        >
          <span className="text-[14px] text-[#B4BDD0]">
            © 2027 Alianza Lima SJM
          </span>
          <button
            onClick={scrollToTop}
            className="h-[44px] px-4 rounded-full font-semibold text-white border border-[rgba(143,176,255,0.3)] hover:bg-[rgba(143,176,255,0.15)] transition-colors text-[14px] flex items-center gap-2"
          >
            Volver arriba
            <ArrowUp size={14} strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default FooterV4
