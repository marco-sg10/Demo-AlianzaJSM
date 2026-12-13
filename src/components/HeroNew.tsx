import { useState } from 'react'
import { MapPin, ArrowDown, Search } from 'lucide-react'
import { sede, mensajeWhatsapp, formatPrecio } from '../data/sede'
import { buscarCategoriaPorAnio } from '../data/categorias'
import { cifras } from '../data/estadisticas'
import { trackCTAClick, trackCategorySearch, trackWhatsAppClick } from '../hooks/useAnalytics'
import Reveal from './base/Reveal'

const HeroNew = () => {
  const [anioNacimiento, setAnioNacimiento] = useState('')
  const [resultadoBusqueda, setResultadoBusqueda] = useState<any>(null)

  const handleBuscar = () => {
    const anio = parseInt(anioNacimiento)
    if (!isNaN(anio)) {
      trackCategorySearch(anioNacimiento)
      const categoria = buscarCategoriaPorAnio(anio)
      setResultadoBusqueda(categoria)
    }
  }

  const whatsappLink = mensajeWhatsapp('Hola, quiero agendar una clase de prueba')
  const whatsappLinkResultado = resultadoBusqueda 
    ? mensajeWhatsapp(`Hola, mi hijo nació en ${anioNacimiento} (categoría ${resultadoBusqueda.nombre}). Quiero agendar una clase de prueba en Alianza Lima SJM.`)
    : whatsappLink

  const handleCTAClick = (ctaName: string) => {
    trackCTAClick(ctaName, 'hero')
  }

  const handleWhatsAppClick = (location: string) => {
    trackWhatsAppClick(location)
  }

  return (
    <section 
      id="inicio"
      className="relative w-full overflow-hidden bg-navy-950"
      style={{ paddingTop: '72px' }} // 72px Navbar
    >
      {/* Full-bleed background image con zoom lento */}
      <div className="absolute inset-0">
        <img
          src="/campus.jpg"
          alt="Entrenamiento en la Academia Alianza Lima SJM"
          className="h-full w-full object-cover"
          style={{ 
            objectPosition: 'center 25%',
            animation: 'zoom 18s ease-in-out infinite alternate',
          }}
          loading="eager"
          fetchPriority="high"
        />
        <style>{`
          @keyframes zoom {
            0% { transform: scale(1); }
            100% { transform: scale(1.06); }
          }
          @media (prefers-reduced-motion: reduce) {
            img { animation: none !important; }
          }
        `}</style>
        {/* Gradient overlay: lateral para legibilidad + inferior */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 via-navy-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/30" />
      </div>

      {/* Photo credit - dentro del contenedor, alineado a la derecha */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-8 pt-4 pb-2">
        <p className="text-xs text-white/70 font-condensed uppercase tracking-wider text-right">
          Campo La 10, San Juan de Miraflores
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-8">
        <div className="flex flex-col py-12">
          
          {/* Eyebrow con pastilla de confianza */}
          <Reveal delay={0}>
            <div className="mb-4 flex items-center gap-4 flex-wrap">
              <div className="h-[1px] w-12 bg-sky" />
              <p className="font-condensed text-eyebrow font-semibold uppercase tracking-[0.2em] text-white/80">
                ACADEMIA OFICIAL · ALIANZA LIMA SJM
              </p>
              <span className="hidden md:inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20">
                <span className="font-condensed text-eyebrow font-semibold uppercase text-sky">
                  Metodología del club
                </span>
              </span>
            </div>
          </Reveal>

          {/* Emotional headline - 2 lines */}
          <Reveal delay={100}>
            <h1 className="font-display font-bold uppercase leading-[0.92] mb-6" style={{ fontSize: 'clamp(3rem, 6.4vw, 6rem)' }}>
              <span className="block text-white">
                SE JUEGA CON EL CORAZÓN.
              </span>
              <span className="block text-sky">
                SE CRECE CON EL CLUB.
              </span>
            </h1>
          </Reveal>

          {/* Brief paragraph - max 44ch, 2 líneas */}
          <Reveal delay={200}>
            <p className="font-body text-body text-white/88 mb-8 max-w-[44ch]">
              Formamos futbolistas con la metodología del club, en el Campo La 10.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={300}>
            <div className="flex flex-wrap items-center gap-4 mb-12">
              {/* Primary CTA with WhatsApp */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('hero_primary_cta')}
                className="inline-flex items-center gap-2 rounded-base bg-white px-6 h-[52px] font-body text-body font-semibold text-navy-900 hover:bg-white/90 transition-all"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                {sede.ctaPrincipal}
              </a>
              
              {/* Secondary CTA outline con ArrowDown */}
              <a
                href="#nuestra-esencia"
                onClick={() => handleCTAClick('conoce_la_academia')}
                className="inline-flex items-center gap-2 rounded-base border-2 border-white/30 px-6 h-[52px] font-body text-body font-semibold text-white hover:bg-white/10 transition-all"
              >
                Conoce la academia
                <ArrowDown size={18} />
              </a>
            </div>
          </Reveal>

          {/* Barra de búsqueda - en flujo normal, grid con divisores por borde */}
          <Reveal delay={400}>
            <div className="bg-white/10 backdrop-blur-md rounded-[18px] p-5 border border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                
                {/* Bloque a: Buscador */}
                <div className="md:border-r md:border-white/20 md:pr-4">
                  <p className="font-condensed text-small font-semibold uppercase tracking-wider text-white/80 mb-3">
                    ¿En qué año nació tu hijo?
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Ej: 2015"
                      value={anioNacimiento}
                      onChange={(e) => setAnioNacimiento(e.target.value)}
                      className="flex-1 bg-white/10 border border-white/20 rounded-base px-4 text-white placeholder-white/40 focus:outline-none focus:border-sky h-[48px]"
                    />
                    <button
                      onClick={handleBuscar}
                      className="flex items-center justify-center gap-2 bg-sky hover:bg-sky/80 rounded-base px-4 transition-colors h-[48px] font-body text-body font-semibold text-navy-900"
                    >
                      <Search size={18} />
                      <span className="hidden sm:inline">Buscar</span>
                    </button>
                  </div>
                  {resultadoBusqueda && (
                    <div className="mt-3 pt-3 border-t border-white/20 bg-white/5 rounded-base p-3">
                      <p className="font-body text-body text-white font-semibold mb-1">
                        {resultadoBusqueda.nombre}
                      </p>
                      <p className="font-body text-small text-white/70 mb-2">
                        {resultadoBusqueda.dias} · {resultadoBusqueda.horario}
                      </p>
                      <p className="font-body text-small text-white/60 mb-3">
                        Matrícula: {formatPrecio(sede.matricula)}
                      </p>
                      <a
                        href={whatsappLinkResultado}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleWhatsAppClick('hero_search_result')}
                        className="inline-flex items-center gap-2 text-small font-condensed font-semibold uppercase text-sky hover:text-white transition-colors"
                      >
                        Reservar esta clase de prueba →
                      </a>
                    </div>
                  )}
                  {/* Microcopy de confianza */}
                  <p className="mt-3 text-xs text-white/50">
                    Sin compromiso · Te respondemos por WhatsApp
                  </p>
                </div>

                {/* Bloque b: Matrícula - dos líneas controladas */}
                <div className="md:border-r md:border-white/20 md:px-4 flex flex-col justify-center">
                  <span className="font-condensed text-small font-semibold uppercase text-sky">
                    Matrícula verano 2027 · {formatPrecio(sede.matricula)}
                  </span>
                  <span className="font-condensed text-xs font-semibold uppercase text-white/70 mt-1">
                    Uniforme y primer mes incluidos
                  </span>
                </div>

                {/* Bloque c: Ubicación */}
                <div className="md:pl-4 flex items-center gap-2 text-white/80">
                  <MapPin size={16} />
                  <span className="font-body text-small">
                    Campo La 10 · Vargas Machuca 211
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom cifras bar - pegada al borde */}
      <Reveal delay={700}>
        <div className="absolute bottom-0 left-0 right-0 bg-navy-900/80 backdrop-blur-sm border-t border-white/10">
          <div className="mx-auto max-w-[1320px] px-8">
            <div className="grid grid-cols-4 gap-0 py-4">
              {cifras.map((cifra, index) => (
                <div key={index} className={`flex flex-col items-center justify-center ${index > 0 ? 'border-l border-white/20' : ''}`}>
                  <span className="font-display text-display-lg font-bold text-sky leading-none">
                    {cifra.numero}
                  </span>
                  <span className="font-condensed text-small font-semibold uppercase tracking-wider text-white/90 mt-2">
                    {cifra.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default HeroNew
