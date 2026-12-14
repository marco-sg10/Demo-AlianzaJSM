import { useState } from 'react'
import { ArrowRight, MapPin, Users, Calendar, Clock, ArrowUpRight } from 'lucide-react'
import { buscarCategoriaPorAnio, totalCategorias, rangoEdades, whatsappPrincipal } from '../data/academia'
import { trackCTAClick, trackCategorySearch } from '../hooks/useAnalytics'
import { useBuscador } from '../context/BuscadorContext'

const HeroV4 = () => {
  const { setAnioBusqueda } = useBuscador()
  const [anioNacimiento, setAnioNacimiento] = useState('')

  const handleCTAClick = () => {
    trackCTAClick('inscribete', 'hero')
  }

  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault()
    const anio = parseInt(anioNacimiento)
    if (!isNaN(anio)) {
      buscarCategoriaPorAnio(anio)
      setAnioBusqueda(anioNacimiento)
      trackCategorySearch(String(anio))
    }
  }

  const whatsappLink = `https://wa.me/${whatsappPrincipal}?text=${encodeURIComponent('Hola, quiero información sobre la academia.')}`

  return (
    <>
      <section 
        id="inicio" 
        className="scene hero in bg-navy-900 flex flex-col relative"
        style={{ height: 'auto', minHeight: 'calc(100svh - 56px)' }}
        data-label="Inicio"
        aria-label="Inicio"
      >
      {/* Background con imagen borde a borde */}
      <div className="hero-bg absolute inset-0 z-[-2]" aria-hidden="true">
        <img
          src="/campus.jpeg"
          alt=""
          className="w-full h-full object-cover"
          style={{
            filter: 'var(--photo-grade)',
            opacity: 0.5,
            animation: 'zoom 20s ease-in-out infinite alternate',
            transformOrigin: 'center center'
          }}
          loading="eager"
          fetchPriority="high"
        />
        {/* Overlay uniforme para móvil */}
        <div 
          className="absolute inset-0 pointer-events-none lg:hidden"
          style={{
            background: 'rgba(8,16,36,.62)'
          }}
        />
        {/* Degradado horizontal para desktop */}
        <div 
          className="absolute inset-0 pointer-events-none hidden lg:block"
          style={{
            background: 'linear-gradient(to right, #070C24 0%, #070C24 36%, rgba(7,12,36,0.78) 52%, rgba(7,12,36,0.25) 100%)'
          }}
        />
        {/* Degradado inferior para fundir con la franja */}
        <div 
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: '160px',
            background: 'linear-gradient(to top, #070C24 0%, transparent 100%)'
          }}
        />
      </div>

      {/* Contenedor principal - mismo que el header */}
      <div className="mx-auto w-full max-w-[1248px] px-5 flex-1 flex flex-col lg:pt-16 lg:px-6" style={{ paddingTop: 'calc(64px + 20px)', paddingBottom: '0px' }}>
        {/* Bloque de texto - centrado con margin-block:auto */}
        <div className="flex flex-col items-start gap-3 lg:gap-4" style={{ marginBlock: 'auto' }}>
          {/* 1) Chip pill */}
          <div className="flex items-center" style={{ marginTop: '20px' }}>
            <a 
              href="#matricula" 
              className="inline-flex items-center gap-2 h-[36px] px-4 border border-[#3A4B86] rounded-[99px] bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#8FB0FF]" />
              <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-white uppercase leading-none whitespace-nowrap lg:tracking-[0.14em]">
                MATRÍCULA VERANO 2027 ABIERTA
              </span>
            </a>
          </div>

          {/* 2) Título en 2 líneas */}
          <h1 className="font-display font-extrabold leading-[0.92] tracking-[0.005em] text-white uppercase lg:block hidden" style={{ fontSize: 'clamp(3.5rem, min(7.5vw, 12svh), 6.5rem)' }}>
            <span className="block whitespace-nowrap">ALIANZA LIMA</span>
            <span className="block text-[#8FB0FF] whitespace-nowrap">SJM</span>
          </h1>
          <h1 className="font-display font-extrabold leading-[0.92] tracking-[0.005em] text-white uppercase lg:hidden" style={{ fontSize: 'clamp(3rem, 15vw, 4rem)', textShadow: '0 1px 12px rgba(0,0,0,.4)' }}>
            <span className="block whitespace-nowrap">ALIANZA LIMA</span>
            <span className="block text-[#8FB0FF] whitespace-nowrap">SJM</span>
          </h1>

          {/* 3) Texto descriptivo */}
          <p className="font-sans text-[16px] lg:text-[17px] font-normal leading-[1.5] text-white max-w-[640px]" style={{ textShadow: '0 1px 12px rgba(0,0,0,.4)' }}>
            Academia oficial de fútbol formativo en San Juan de Miraflores. Entrenamos a niños y jóvenes de {rangoEdades} en {totalCategorias} categorías, de lunes a sábado, en el Campo La 10.
          </p>

          {/* 4) Eslogan */}
          <p className="font-sans text-[20px] font-semibold leading-[1.3] text-white" style={{ textShadow: '0 1px 12px rgba(0,0,0,.4)' }}>
            Se juega con el corazón. Se crece con el club.
          </p>

          {/* 5) Botones en columna para móvil */}
          <div className="flex flex-col gap-4 w-full lg:w-auto lg:flex-row lg:gap-4">
            <a 
              href="#matricula" 
              className="inline-flex items-center justify-center gap-[10px] h-[52px] px-5 rounded-[12px] whitespace-nowrap font-semibold transition-all duration-150 focus:outline-none w-full lg:w-auto lg:px-[32px] lg:h-[56px]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
                fontWeight: '600'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#A9BDFF'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--accent)'}
              onClick={handleCTAClick}
            >
              Inscríbete aquí
              <ArrowRight size={18} className="stroke-current" strokeWidth={1.8} />
            </a>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 h-[52px] px-5 rounded-[12px] whitespace-nowrap font-medium transition-all duration-150 focus:outline-none w-full lg:w-auto lg:h-[56px] lg:px-[32px]"
              style={{
                backgroundColor: 'transparent',
                border: '1.5px solid rgba(255,255,255,.5)',
                color: '#FFFFFF'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent-ink)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#FFFFFF'
              }}
            >
              Agenda una clase de prueba
              <ArrowRight size={16} className="stroke-current" strokeWidth={1.8} />
            </a>
          </div>
        </div>

        {/* 6) Fila de 4 tarjetas - abajo con padding-bottom */}
        <div className="pb-12" style={{ marginTop: '40px' }}>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-3 lg:gap-5 items-stretch">
            {/* Tarjeta 1: Buscador por año - ocupa 2 columnas en móvil */}
            <div className="stat-card stat-card-animate col-span-2 sm:col-span-1 lg:col-span-1 p-[14px] lg:p-[16px_18px]" style={{ animationDelay: '0ms' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '12px' }}>
                <div className="w-9 h-9 rounded-[10px] bg-[rgba(143,176,255,0.12)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center">
                  <Calendar size={18} className="text-[#BFD3FF]" strokeWidth={1.8} />
                </div>
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                  BUSCADOR POR AÑO
                </span>
              </div>
              <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />
              <form onSubmit={handleBuscar} className="flex gap-2 w-full min-w-0 flex-col sm:flex-row">
                <input 
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="Año"
                  value={anioNacimiento}
                  onChange={(e) => setAnioNacimiento(e.target.value)}
                  className="flex-1 min-w-0 w-full h-[48px] sm:h-[44px] rounded-[12px] bg-[rgba(255,255,255,0.06)] px-3 text-[1rem] font-semibold placeholder:text-[rgba(255,255,255,0.5)] border border-[rgba(255,255,255,0.14)] focus:border-[#8FB0FF] focus:outline-none focus:ring-[3px] focus:ring-[rgba(143,176,255,0.2)]"
                />
                <button 
                  type="submit"
                  className="shrink-0 h-[48px] sm:h-[44px] px-4 rounded-[12px] bg-[#8FB0FF] text-navy-950 font-semibold whitespace-nowrap"
                >
                  Buscar
                </button>
              </form>
              <p className="font-sans text-[13px] text-[rgba(255,255,255,0.7)] hidden lg:block">Escribe el año de nacimiento</p>
            </div>

            {/* Tarjeta 2: Edades */}
            <div className="stat-card stat-card-animate p-[14px] lg:p-[16px_18px]" style={{ animationDelay: '80ms' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '12px' }}>
                <div className="w-9 h-9 rounded-[10px] bg-[rgba(143,176,255,0.12)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center">
                  <Users size={18} className="text-[#BFD3FF]" strokeWidth={1.8} />
                </div>
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                  EDADES
                </span>
              </div>
              <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />
              <p className="font-display font-bold leading-[1.1] whitespace-nowrap text-white text-[22px] lg:text-[clamp(1.5rem,1.9vw,1.75rem)]">{rangoEdades}</p>
              <p className="font-sans text-[13px] lg:text-[14px] text-[rgba(255,255,255,0.7)] mt-1">{totalCategorias} categorías</p>
            </div>

            {/* Tarjeta 3: Horarios */}
            <div className="stat-card stat-card-animate p-[14px] lg:p-[16px_18px]" style={{ animationDelay: '160ms' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '12px' }}>
                <div className="w-9 h-9 rounded-[10px] bg-[rgba(143,176,255,0.12)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center">
                  <Clock size={18} className="text-[#BFD3FF]" strokeWidth={1.8} />
                </div>
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                  HORARIOS
                </span>
              </div>
              <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />
              <p className="font-display font-bold leading-[1.1] whitespace-nowrap text-white text-[22px] lg:text-[clamp(1.5rem,1.9vw,1.75rem)]">3 turnos</p>
              <p className="font-sans text-[13px] lg:text-[14px] text-[rgba(255,255,255,0.7)] mt-1">Lunes a sábado</p>
            </div>

            {/* Tarjeta 4: Sede - ocupa 2 columnas en móvil */}
            <a href="#sede" className="stat-card stat-card-animate group col-span-2 sm:col-span-1 lg:col-span-1 p-[14px] lg:p-[16px_18px]" style={{ animationDelay: '240ms' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[10px] bg-[rgba(143,176,255,0.12)] border border-[rgba(143,176,255,0.25)] flex items-center justify-center">
                    <MapPin size={18} className="text-[#BFD3FF]" strokeWidth={1.8} />
                  </div>
                  <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                    SEDE
                  </span>
                </div>
                <ArrowUpRight size={16} className="text-[#8FB0FF] transition-transform duration-250 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />
              <p className="font-display font-bold leading-[1.1] whitespace-nowrap text-white text-[22px] lg:text-[clamp(1.5rem,1.9vw,1.75rem)]">Campo La 10</p>
              <p className="font-sans text-[13px] lg:text-[14px] text-[rgba(255,255,255,0.7)] mt-1">SJM · Ver mapa</p>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Franja blanca animada - fuera del hero para ancho completo */}
    <div 
      className="w-full bg-white flex items-center overflow-hidden flex-shrink-0"
      style={{ 
        height: '56px',
        borderTop: '3px solid #2F5BEA',
        width: '100vw',
        marginLeft: 'calc(50% - 50vw)'
      }}
    >
      <div 
        className="flex items-center whitespace-nowrap"
        style={{ 
          width: 'max-content',
          animation: 'marquee 35s linear infinite'
        }}
        onMouseEnter={(e) => {
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            e.currentTarget.style.animationPlayState = 'paused'
          }
        }}
        onMouseLeave={(e) => {
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            e.currentTarget.style.animationPlayState = 'running'
          }
        }}
      >
        {/* Primera copia */}
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }}>MACHUCA 211</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }}>MENSUALIDAD S/ 180 DESDE EL 2.º MES</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }}>ENTRENADORES CON LICENCIA FIFA</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }}>MATRÍCULA VERANO 2027 · S/ 380</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }}>UNIFORME Y PRIMER MES INCLUIDOS</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }}>CAMPO LA 10</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" />
        
        {/* Segunda copia para loop continuo */}
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }} aria-hidden="true">MACHUCA 211</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" aria-hidden="true" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }} aria-hidden="true">MENSUALIDAD S/ 180 DESDE EL 2.º MES</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" aria-hidden="true" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }} aria-hidden="true">ENTRENADORES CON LICENCIA FIFA</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" aria-hidden="true" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }} aria-hidden="true">MATRÍCULA VERANO 2027 · S/ 380</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" aria-hidden="true" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }} aria-hidden="true">UNIFORME Y PRIMER MES INCLUIDOS</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" aria-hidden="true" />
        <span className="text-[#0B1426] font-semibold uppercase tracking-[0.1em]" style={{ fontSize: '15px', fontWeight: '600', paddingInline: '32px' }} aria-hidden="true">CAMPO LA 10</span>
        <span className="w-2 h-2 rounded-full bg-[#2F5BEA]" aria-hidden="true" />
      </div>
    </div>
  </>
  )
}

export default HeroV4
