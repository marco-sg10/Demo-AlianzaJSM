import { MapPin, ExternalLink } from 'lucide-react'
import { grupos } from '../data/academia'
import Eyebrow from './Eyebrow'
import SectionContainer from './SectionContainer'

const SedeV4 = () => {
  const mapsDirectionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Campo+La+10+Vargas+Machuca+211+San+Juan+de+Miraflores+Lima'

  return (
    <section
      id="sede"
      className="scene relative bg-[#0A1230]"
      data-label="Sede"
      aria-label="Nuestra sede"
    >
      <SectionContainer className="py-10">
        <div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-[var(--gap-l,64px)] items-stretch"
          style={{ 
            paddingTop: 'clamp(16px, 3vh, 40px)',
            paddingBottom: '24px',
            minHeight: 'calc(100svh - 80px)'
          }}
        >
          {/* Columna izquierda - 5 columnas */}
          <div className="lg:col-span-5 flex flex-col gap-6 min-w-0" style={{ marginBlock: 'auto' }}>
            {/* Eyebrow */}
            <div className="sede-block-animate reveal" style={{ animationDelay: '0ms' }}>
              <Eyebrow>
                NUESTRA SEDE
              </Eyebrow>
            </div>

            {/* H2 + línea sky */}
            <div className="sede-block-animate reveal" style={{ animationDelay: '70ms' }}>
              <h2 
                className="font-display font-extrabold leading-[1.1] tracking-[0.005em] text-white uppercase"
                style={{ 
                  fontSize: 'clamp(48px, 9vh, 104px)',
                  maxWidth: '100%'
                }}
              >
                <span className="block text-wrap-balance overflow-wrap-anywhere">CAMPO LA 10</span>
                <span 
                  className="block text-[#8FB0FF] text-wrap-balance overflow-wrap-anywhere" 
                  style={{ fontSize: '0.45em' }}
                >
                  SAN JUAN DE MIRAFLORES
                </span>
              </h2>
            </div>

            {/* Dirección en una línea */}
            <div className="sede-block-animate reveal flex items-center gap-2" style={{ animationDelay: '140ms' }}>
              <MapPin size={16} className="text-[#8FB0FF]" strokeWidth={2} />
              <span className="font-sans text-[15px] text-[rgba(255,255,255,0.85)]">
                Vargas Machuca 211 · Al lado del Instituto Gilda
              </span>
            </div>

            {/* Horarios - tabla compacta 2x3 */}
            <div className="sede-block-animate reveal" style={{ animationDelay: '210ms' }}>
              <table className="w-full border-collapse">
                <tbody>
                  {grupos.map((grupo) => (
                    <tr key={grupo.id} className="border-b border-[rgba(143,176,255,0.18)] last:border-b-0">
                      <td className="py-3 pr-4 align-top">
                        <span className="font-sans text-[16px] font-bold text-white block">
                          {grupo.corto}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                          {grupo.turnos.map((turno, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <span className="font-sans text-[12px] font-semibold tracking-[0.12em] text-[#BFD3FF] uppercase">
                                Turno {idx + 1}
                              </span>
                              <span className="font-sans text-[18px] font-bold text-white">
                                {turno.hora}
                              </span>
                              {idx < grupo.turnos.length - 1 && <span className="text-[rgba(255,255,255,0.3)]">|</span>}
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Botón Cómo llegar */}
            <div className="sede-block-animate reveal" style={{ animationDelay: '280ms' }}>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 h-[56px] px-[32px] rounded-[12px] bg-[#8FB0FF] text-[#070C24] font-semibold hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 w-full lg:w-auto"
              >
                Cómo llegar
                <ExternalLink size={18} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Columna derecha - Mapa - 7 columnas */}
          <div 
            className="lg:col-span-7 relative rounded-[20px] overflow-hidden sede-map-animate order-first lg:order-last"
            style={{ 
              height: 'calc(100svh - 80px - 48px)',
              border: '1px solid rgba(255,255,255,0.08)',
              background: '#070C24',
              animationDelay: '350ms'
            }}
          >
            {/* Placeholder mientras carga */}
            <div className="absolute inset-0 flex items-center justify-center bg-[#070C24]">
              <span className="font-sans text-[rgba(255,255,255,0.5)]">Cargando mapa...</span>
            </div>

            {/* Iframe de Google Maps (temporal, se reemplazará con JS API) */}
            <iframe
              src="https://www.google.com/maps?q=Campo+La+10,+Vargas+Machuca+211,+San+Juan+de+Miraflores,+Lima,+Peru&output=embed&z=17"
              title="Mapa: Campo La 10, SJM"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full border-0"
              style={{
                filter: 'invert(92%) hue-rotate(180deg) saturate(0.75) brightness(0.92) contrast(0.95)'
              }}
            />

            {/* Tarjeta única superpuesta */}
            <div 
              className="absolute left-4 bottom-4 bg-[rgba(7,12,36,0.85)] backdrop-blur-[12px] border border-[rgba(143,176,255,0.3)] rounded-[16px] p-4 z-20 sede-card-float-animate"
              style={{ animationDelay: '420ms' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[rgba(143,176,255,0.15)] flex items-center justify-center flex-shrink-0">
                  <svg 
                    className="w-6 h-6 text-[#8FB0FF]" 
                    viewBox="0 0 38 44" 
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
                </div>
                <div>
                  <span className="font-display font-bold text-[20px] text-white block leading-tight">
                    Campo La 10
                  </span>
                  <p className="font-sans text-[13px] text-white opacity-85 leading-tight">
                    San Juan de Miraflores
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}

export default SedeV4
