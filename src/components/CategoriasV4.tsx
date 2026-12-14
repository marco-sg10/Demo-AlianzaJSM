import { useState, useEffect, useRef } from 'react'
import { Clock, Check } from 'lucide-react'
import { buscarCategoriaPorAnio, categorias, grupos, whatsappPrincipal, TEMPORADA } from '../data/academia'
import { trackCategorySearch, trackWhatsAppClick } from '../hooks/useAnalytics'
import { useBuscador } from '../context/BuscadorContext'
import Eyebrow from './Eyebrow'

const CategoriasV4 = () => {
  const { anioBusqueda, setAnioBusqueda } = useBuscador()
  const [anio, setAnio] = useState('')
  const [categoriaEncontrada, setCategoriaEncontrada] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'lmv' | 'mjs'>('lmv')
  const [highlightedRow, setHighlightedRow] = useState<string | null>(null)
  const categoriaRef = useRef<HTMLAnchorElement>(null)

  // Sincronizar con el contexto cuando cambia anioBusqueda (desde HeroV4)
  useEffect(() => {
    if (anioBusqueda && anioBusqueda !== anio) {
      setAnio(anioBusqueda)
      const anioNum = parseInt(anioBusqueda)
      if (!isNaN(anioNum)) {
        const categoria = buscarCategoriaPorAnio(anioNum)
        setCategoriaEncontrada(categoria)
        if (categoria) {
          // Cambiar al tab correcto
          const grupo = grupos.find(g => g.categorias?.some(c => c.id === categoria.id))
          if (grupo) setActiveTab(grupo.id as 'lmv' | 'mjs')
          // Resaltar fila
          setHighlightedRow(categoria.id)
          setTimeout(() => {
            categoriaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }, 200)
          // Quitar resaltado después de 1.2s
          setTimeout(() => setHighlightedRow(null), 1200)
        }
      }
    }
  }, [anioBusqueda])

  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault()
    const anioNum = parseInt(anio, 10)
    if (!isNaN(anioNum)) {
      const categoria = buscarCategoriaPorAnio(anioNum)
      setCategoriaEncontrada(categoria)
      setAnioBusqueda(anio)
      trackCategorySearch(String(anioNum))
      
      if (categoria) {
        // Cambiar al tab correcto
        const grupo = grupos.find(g => g.categorias?.some(c => c.id === categoria.id))
        if (grupo) setActiveTab(grupo.id as 'lmv' | 'mjs')
        // Resaltar fila
        setHighlightedRow(categoria.id)
        setTimeout(() => {
          categoriaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 200)
        setTimeout(() => setHighlightedRow(null), 1200)
      }
    }
  }

  const handleInputChange = (value: string) => {
    setAnio(value)
    setHighlightedRow(null)
  }

  // Helper para números ordinales
  const nOrdinal = (n: number): string => {
    if (n === 1) return '1.er'
    if (n === 2) return '2.º'
    if (n === 3) return '3.er'
    return `${n}.º`
  }

  // Calcular edad para una categoría
  const calcularEdad = (anioMin: number, anioMax: number): string => {
    const edadMin = TEMPORADA - anioMax
    const edadMax = TEMPORADA - anioMin
    if (edadMin === edadMax) return `${edadMin} años`
    return `${edadMin} y ${edadMax} años`
  }

  const activeGrupo = grupos.find(g => g.id === activeTab)

  // Validar año (4 dígitos entre 2007 y 2023)
  const isValidYear = (value: string): boolean => {
    const num = parseInt(value, 10)
    return !isNaN(num) && value.length === 4 && num >= 2007 && num <= 2023
  }

  const getWhatsAppLink = (cat: any) => {
    return `https://wa.me/${whatsappPrincipal}?text=${encodeURIComponent(
      `Hola, quiero información para la categoría ${cat.nombre} (${cat.dias}, ${cat.horario}).`
    )}`
  }

  const whatsappLink = `https://wa.me/${whatsappPrincipal}?text=${encodeURIComponent('Hola, quiero información sobre las categorías de la academia.')}`

  return (
    <section 
      id="categorias" 
      className="scene bg-[#070C24]"
      data-label="Programas"
      aria-label="Programas y categorías"
    >
      <div className="mx-auto max-w-[1248px] px-6 py-12">
        <div className="flex flex-col" style={{ marginBlock: 'auto' }}>
          {/* Bloque A - Cabecera en 2 columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-[64px] items-end mb-10">
            {/* Izquierda: texto */}
            <div className="identidad-animate reveal" style={{ animationDelay: '0ms' }}>
              <Eyebrow>
                PROGRAMAS Y CATEGORÍAS
              </Eyebrow>
              <h2 className="font-display font-extrabold leading-[1.02] tracking-[0.005em] text-white uppercase text-[clamp(2rem,3.5vw,3rem)] mt-4">
                <span className="block whitespace-nowrap">ENCUENTRA LA CATEGORÍA</span>
                <span className="block text-[#8FB0FF] whitespace-nowrap">DE TU HIJO</span>
              </h2>
              <p className="font-sans text-[18px] font-normal leading-[1.65] text-[rgba(255,255,255,0.78)] max-w-[52ch] mt-5">
                Escribe el año de nacimiento y ve al instante su categoría, días y horario.
              </p>
            </div>

            {/* Derecha: buscador premium */}
            <div className="stat-card p-6 identidad-animate reveal" style={{ animationDelay: '70ms' }}>
              <label className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase block mb-4">
                AÑO DE NACIMIENTO
              </label>
              <form onSubmit={handleBuscar} className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="Ej. 2014"
                  value={anio}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="flex-1 min-w-0 h-[56px] rounded-[12px] bg-[rgba(255,255,255,0.06)] px-4 text-[20px] font-semibold placeholder:text-[rgba(255,255,255,0.5)] border border-[rgba(255,255,255,0.14)] focus:border-[#8FB0FF] focus:outline-none focus:ring-[3px] focus:ring-[rgba(143,176,255,0.2)]"
                />
                <button 
                  type="submit"
                  className="h-[52px] px-6 rounded-[12px] bg-[#8FB0FF] text-[#070C24] font-semibold whitespace-nowrap hover:bg-[#A9C4FF] transition-colors"
                >
                  Buscar
                </button>
              </form>
              {/* Resultado estructurado */}
              <div className="mt-4" aria-live="polite">
                {categoriaEncontrada ? (
                  <div className="bg-[rgba(143,176,255,0.14)] border border-[rgba(143,176,255,0.3)] rounded-[12px] p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Check size={18} className="text-[#8FB0FF]" />
                      <span className="font-sans text-[13px] font-bold text-[#BFD3FF] uppercase tracking-[0.14em]">
                        Categoría encontrada
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-sans text-[15px] font-semibold text-white">
                        {categoriaEncontrada.nombre}
                      </span>
                      <span className="font-sans text-[13px] text-[rgba(255,255,255,0.85)]">
                        {categoriaEncontrada.dias} · {categoriaEncontrada.turno}
                      </span>
                      <span className="font-sans text-[13px] text-[rgba(255,255,255,0.85)]">
                        {categoriaEncontrada.horario}
                      </span>
                    </div>
                  </div>
                ) : anio && !isValidYear(anio) ? (
                  <span className="font-sans text-[13px] text-[rgba(255,255,255,0.7)]">
                    Aún no tenemos categoría para ese año.{' '}
                    <a 
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener"
                      className="text-[#8FB0FF] hover:underline"
                    >
                      Escríbenos por WhatsApp
                    </a>
                  </span>
                ) : (
                  <span className="font-sans text-[13px] text-[rgba(255,255,255,0.7)]">
                    Años disponibles: 2007 a 2023
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Bloque B - Tabs segmentados */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <div className="flex bg-[rgba(255,255,255,0.05)] border border-[rgba(143,176,255,0.2)] rounded-[14px] p-1">
              {grupos.map(grupo => (
                <button
                  key={grupo.id}
                  onClick={() => setActiveTab(grupo.id as 'lmv' | 'mjs')}
                  role="tab"
                  aria-selected={activeTab === grupo.id}
                  className={`px-4 py-3 rounded-[12px] font-sans text-[14px] font-semibold transition-all duration-250 ${
                    activeTab === grupo.id
                      ? 'bg-[#8FB0FF] text-[#070C24]'
                      : 'text-[rgba(255,255,255,0.7)] hover:text-white'
                  }`}
                >
                  <span className="block">{grupo.dias}</span>
                  <span className="text-[13px] opacity-70 font-normal">{grupo.categorias?.length || 6} categorías</span>
                </button>
              ))}
            </div>
            <span className="font-sans text-[13px] text-[rgba(255,255,255,0.7)]">
              Edades calculadas al {TEMPORADA}
            </span>
          </div>

          {/* Bloque C - 3 columnas de turno */}
          {activeGrupo && (
            <div key={activeTab} className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch mb-8 categorias-crossfade">
              {activeGrupo.turnos.map((turno, index) => (
                <div key={turno.n} className="stat-card p-0 overflow-hidden flex flex-col identidad-animate" style={{ animationDelay: `${index * 80}ms` }}>
                  {/* Cabecera */}
                  <div className="p-5 border-b border-[rgba(143,176,255,0.18)] bg-[rgba(143,176,255,0.06)] flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-[clamp(2rem,3vw,40px)] leading-none text-[#8FB0FF]">
                        {nOrdinal(turno.n)}
                      </span>
                      <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                        TURNO
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-[#8FB0FF]" />
                      <span className="font-sans text-[clamp(1rem,2vw,18px)] font-semibold text-white whitespace-nowrap">
                        {turno.hora}
                      </span>
                    </div>
                  </div>
                  {/* Cuerpo - filas */}
                  <div className="flex-1 flex flex-col">
                    {turno.categorias.map(catId => {
                      const cat = categorias.find(c => c.id === catId)
                      if (!cat) return null
                      const isHighlighted = highlightedRow === cat.id
                      return (
                        <a
                          key={cat.id}
                          ref={isHighlighted ? categoriaRef : null}
                          href={getWhatsAppLink(cat)}
                          target="_blank"
                          rel="noopener"
                          onClick={() => trackWhatsAppClick('categorias')}
                          className={`flex flex-col sm:flex-row justify-between items-start sm:items-center p-[18px_24px] sm:p-[18px_24px] border-b border-[rgba(255,255,255,0.08)] last:border-b-0 hover:bg-[rgba(143,176,255,0.08)] transition-colors duration-200 gap-2 sm:gap-0 ${
                            isHighlighted ? 'bg-[rgba(143,176,255,0.15)]' : ''
                          }`}
                          style={{
                            ...(isHighlighted ? {
                              boxShadow: '0 0 0 2px #8FB0FF, 0 0 20px rgba(143,176,255,0.35)',
                              animation: 'pulse 1.2s ease-in-out'
                            } : {})
                          }}
                        >
                          <span className={`font-display font-bold text-[clamp(1.5rem,1.9vw,2rem)] leading-none whitespace-nowrap ${
                            isHighlighted ? 'text-[#8FB0FF]' : 'text-white'
                          }`}>
                            {cat.nombre}
                          </span>
                          <span className="font-sans text-[13px] font-bold bg-[rgba(143,176,255,0.14)] text-[#BFD3FF] border border-[rgba(143,176,255,0.3)] rounded-[999px] px-3 py-1.5 whitespace-nowrap flex-shrink-0">
                            {calcularEdad(cat.anioMin, cat.anioMax)}
                          </span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bloque D - Barra inferior */}
          <div className="border-t border-[rgba(143,176,255,0.18)] pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="font-sans text-[16px] text-[rgba(255,255,255,0.78)]">
              ¿Tu hijo no encaja en ninguna categoría? Escríbenos y te orientamos.
            </p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-[10px] h-[56px] px-[28px] rounded-[12px] whitespace-nowrap bg-[#8FB0FF] text-[#070C24] font-semibold hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px]"
              onClick={() => trackWhatsAppClick('categorias')}
            >
              Agenda una clase de prueba
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CategoriasV4
