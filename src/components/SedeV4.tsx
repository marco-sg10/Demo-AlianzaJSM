import { MapPin, Clock, Phone, PhoneCall, MessageCircle, ExternalLink, Shield } from 'lucide-react'
import { telefonos, grupos } from '../data/academia'
import Eyebrow from './Eyebrow'
import SectionTitle from './SectionTitle'
import SectionContainer from './SectionContainer'

const SedeV4 = () => {
  const mapEmbedUrl = 'https://www.google.com/maps?q=Campo+La+10,+Vargas+Machuca+211,+San+Juan+de+Miraflores,+Lima,+Peru&output=embed&z=17'
  const mapsDirectionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Campo+La+10+Vargas+Machuca+211+San+Juan+de+Miraflores+Lima'

  return (
    <section
      id="sede"
      className="scene relative bg-[#0A1230]"
      data-label="Sede"
      aria-label="Nuestra sede"
    >
      <SectionContainer className="py-10">
        <div className="grid lg:grid-cols-[minmax(500px,520px)_minmax(0,1fr)] gap-10 items-stretch" style={{ minHeight: 'calc(100svh - 80px)', marginBlock: 'auto' }}>
          {/* Columna izquierda - Información */}
          <div className="flex flex-col gap-5">
            {/* Cabecera */}
            <div className="sede-block-animate" style={{ animationDelay: '0ms' }}>
              <Eyebrow>
                NUESTRA SEDE
              </Eyebrow>
              <SectionTitle className="mt-2">
                <span className="block whitespace-nowrap lg:whitespace-nowrap text-[clamp(1.75rem,2.8vw,2.5rem)]">CAMPO LA 10</span>
                <span className="block text-[#8FB0FF] whitespace-nowrap lg:whitespace-nowrap text-[clamp(1.75rem,2.8vw,2.5rem)]">SAN JUAN DE MIRAFLORES</span>
              </SectionTitle>
              {/* Subtítulo dirección */}
              <div className="flex items-center gap-2 mt-3">
                <MapPin size={16} className="text-[#8FB0FF]" strokeWidth={2} />
                <span className="font-sans text-[15px] text-[rgba(255,255,255,0.78)]">
                  Vargas Machuca 211 · Al lado del Instituto Gilda
                </span>
              </div>
            </div>

            {/* Bloque horarios */}
            <div className="py-5 border-t border-[rgba(143,176,255,0.18)] sede-block-animate" style={{ animationDelay: '80ms' }}>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-[10px] bg-[rgba(143,176,255,0.12)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-[#BFD3FF]" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase block mb-3">
                    HORARIOS
                  </span>
                  <div className="space-y-3">
                    {grupos.map((grupo) => (
                      <div key={grupo.id}>
                        <span className="font-sans text-[16px] font-bold text-white block mb-2">
                          {grupo.corto}
                        </span>
                        {/* Desktop: grid de chips */}
                        <div className="grid grid-cols-3 gap-2 hidden lg:block">
                          {grupo.turnos.map((turno, idx) => (
                            <span key={idx} className="px-[10px] py-2 rounded-[12px] bg-[rgba(143,176,255,0.1)] border border-[rgba(143,176,255,0.28)] text-center">
                              <span className="font-sans text-[10px] font-bold tracking-[0.12em] text-[#BFD3FF] uppercase block">
                                {idx + 1}.er TURNO
                              </span>
                              <span className="font-sans text-[14px] font-semibold text-white block whitespace-nowrap">
                                {turno.hora}
                              </span>
                            </span>
                          ))}
                        </div>
                        {/* Mobile: filas */}
                        <div className="space-y-2 lg:hidden">
                          {grupo.turnos.map((turno, idx) => (
                            <div key={idx} className="flex justify-between items-center px-4 py-2.5 rounded-[12px] bg-[rgba(143,176,255,0.1)] border border-[rgba(143,176,255,0.28)]">
                              <span className="font-sans text-[12px] font-bold tracking-[0.12em] text-[#BFD3FF] uppercase">
                                {idx + 1}.er TURNO
                              </span>
                              <span className="font-sans text-[14px] font-semibold text-white whitespace-nowrap">
                                {turno.hora}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bloque informes */}
            <div className="py-5 border-t border-[rgba(143,176,255,0.18)] sede-block-animate" style={{ animationDelay: '160ms' }}>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-[10px] bg-[rgba(143,176,255,0.12)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-[#BFD3FF]" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase block mb-3">
                    INFORMES
                  </span>
                  <div className="space-y-0">
                    {telefonos.map((tel, index) => (
                      <div 
                        key={index} 
                        className="grid grid-cols-[1fr_auto] gap-4 items-center h-[56px] border-b border-[rgba(255,255,255,0.07)] last:border-b-0"
                      >
                        <span className="font-display font-bold text-[24px] lg:text-[24px] text-white">
                          {tel.mostrar}
                        </span>
                        <div className="flex gap-2">
                          <a
                            href={`tel:+51${tel.marcar}`}
                            className="w-10 h-10 rounded-[8px] bg-transparent border border-[rgba(255,255,255,0.3)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors"
                            aria-label={`Llamar a ${tel.mostrar}`}
                          >
                            <PhoneCall size={18} strokeWidth={2} />
                          </a>
                          <a
                            href={`https://wa.me/51${tel.marcar}`}
                            target="_blank"
                            rel="noopener"
                            className="w-10 h-10 rounded-[8px] bg-[#8FB0FF] flex items-center justify-center text-[#070C24] hover:bg-[#A9C4FF] transition-colors"
                            aria-label={`WhatsApp ${tel.mostrar}`}
                          >
                            <MessageCircle size={18} strokeWidth={2} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Mapa */}
          <div 
            className="relative rounded-[24px] overflow-hidden sede-map-animate order-first lg:order-last self-stretch"
            style={{ 
              position: 'relative',
              minHeight: '0',
              height: '320px',
              maxHeight: 'calc(100svh - 80px - 96px)',
              overflow: 'hidden',
              border: '1px solid transparent',
              background: 'linear-gradient(145deg, rgba(143,176,255,0.55), rgba(143,176,255,0.12) 45%, rgba(255,255,255,0.05)) padding-box',
              boxShadow: '0 32px 64px -32px rgba(0,0,0,0.7)',
              animationDelay: '240ms'
            }}
          >
            {/* Wrapper del mapa - position absolute para no aportar altura */}
            <div className="absolute inset-0">
              {/* Overlay para evitar scroll atrapado - solo al hover */}
              <div 
                className="absolute top-4 left-1/2 -translate-x-1/2 z-10 cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
              >
                <div className="bg-[rgba(7,12,36,0.85)] backdrop-blur-[8px] px-4 py-2 rounded-[12px] border border-[rgba(143,176,255,0.3)]">
                  <span className="font-sans text-[13px] text-white">
                    Haz clic para mover el mapa
                  </span>
                </div>
              </div>

              {/* Iframe de Google Maps */}
              <iframe
                src={mapEmbedUrl}
                title="Mapa: Campo La 10, SJM"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
                style={{
                  filter: 'invert(92%) hue-rotate(180deg) saturate(0.75) brightness(0.92) contrast(0.95)'
                }}
              />
            </div>

            {/* Viñeta inferior */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(180deg, transparent 60%, rgba(7,12,36,0.55))'
              }}
            />

            {/* Barra compacta de vidrio simplificada */}
            <div 
              className="absolute left-4 right-4 bottom-4 bg-[rgba(7,12,36,0.82)] backdrop-blur-[14px] border border-[rgba(143,176,255,0.3)] rounded-[16px] p-3 z-20 sede-card-float-animate flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[rgba(143,176,255,0.15)] flex items-center justify-center flex-shrink-0">
                  <Shield size={16} className="text-[#BFD3FF]" strokeWidth={2} />
                </div>
                <div>
                  <span className="font-display font-bold text-[20px] text-white block leading-tight">
                    Campo La 10
                  </span>
                  <p className="font-sans text-[13px] text-white opacity-85 leading-tight">
                    Vargas Machuca 211, SJM
                  </p>
                </div>
              </div>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] bg-[#8FB0FF] text-[#070C24] font-semibold hover:bg-[#A9C4FF] transition-colors flex-shrink-0 whitespace-nowrap"
              >
                Cómo llegar
                <ExternalLink size={16} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Tarjeta flotante móvil - debajo del mapa */}
          <div className="lg:hidden order-last bg-[rgba(7,12,36,0.78)] backdrop-blur-[14px] border border-[rgba(143,176,255,0.3)] rounded-[16px] p-3 sede-card-float-animate flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[rgba(143,176,255,0.15)] flex items-center justify-center flex-shrink-0">
                <Shield size={16} className="text-[#BFD3FF]" strokeWidth={2} />
              </div>
              <div>
                <span className="font-display font-bold text-[20px] text-white block leading-tight">
                  Campo La 10
                </span>
                <p className="font-sans text-[13px] text-white opacity-85 leading-tight">
                  Vargas Machuca 211, SJM
                </p>
              </div>
            </div>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] bg-[#8FB0FF] text-[#070C24] font-semibold hover:bg-[#A9C4FF] transition-colors w-full sm:w-auto"
            >
              Cómo llegar
              <ExternalLink size={16} strokeWidth={2} />
            </a>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}

export default SedeV4
