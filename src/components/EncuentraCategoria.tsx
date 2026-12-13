import { useState } from 'react'
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react'
import { buscarCategoriaPorAnio, categorias } from '../data/categorias'
import { sede, mensajeWhatsapp, formatPrecio } from '../data/sede'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const EncuentraCategoria = () => {
  const [anio, setAnio] = useState('')
  const [filtroTurno, setFiltroTurno] = useState<'todos' | 'mañana' | 'tarde'>('todos')
  const [categoriaEncontrada, setCategoriaEncontrada] = useState<any>(null)
  const [estado, setEstado] = useState<'idle' | 'encontrado' | 'no-encontrado'>('idle')

  const handleBuscar = () => {
    const anioNum = parseInt(anio, 10)
    if (isNaN(anioNum)) {
      setEstado('no-encontrado')
      setCategoriaEncontrada(null)
      return
    }
    
    const categoria = buscarCategoriaPorAnio(anioNum)
    if (categoria) {
      setEstado('encontrado')
      setCategoriaEncontrada(categoria)
    } else {
      setEstado('no-encontrado')
      setCategoriaEncontrada(null)
    }
  }

  // Filtrar categorías por turno
  const categoriasFiltradas = categorias.filter((cat) => {
    if (filtroTurno === 'todos') return true
    if (filtroTurno === 'mañana') return cat.turno.includes('1.er')
    if (filtroTurno === 'tarde') return cat.turno.includes('2.do') || cat.turno.includes('3.er')
    return true
  })

  // Agrupar por rango de edad
  const gruposPorEdad = [
    { titulo: '2007 - 2010', categorias: categoriasFiltradas.filter(c => c.anioMax <= 2010) },
    { titulo: '2011 - 2015', categorias: categoriasFiltradas.filter(c => c.anioMin >= 2011 && c.anioMax <= 2015) },
    { titulo: '2016 - 2019', categorias: categoriasFiltradas.filter(c => c.anioMin >= 2016 && c.anioMax <= 2019) },
    { titulo: '2020 - 2023', categorias: categoriasFiltradas.filter(c => c.anioMin >= 2020) },
  ].filter(g => g.categorias.length > 0)

  const whatsappMensaje = categoriaEncontrada
    ? `Hola, quiero reservar una clase de prueba para mi hijo nacido en ${anio}. Su categoría sería ${categoriaEncontrada.nombre} (${categoriaEncontrada.dias}, ${categoriaEncontrada.horario}).`
    : 'Hola, quiero información sobre las categorías de la academia.'

  return (
    <section id="categorias" className="bg-navy-950 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>ENCUENTRA TU CAMINO</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4 mb-4">
              Encuentra la categoría de tu hijo
            </h2>
            <p className="font-body text-body text-white/70 max-w-2xl mx-auto">
              Los grupos se arman por año de nacimiento. Busca la categoría ideal y agenda una clase de prueba.
            </p>
          </div>
        </Reveal>

        {/* Buscador grande centrado */}
        <Reveal delay={100}>
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-navy-800 rounded-card p-8 border border-border">
              <label htmlFor="anio" className="block font-condensed text-small font-semibold uppercase tracking-wider text-white mb-4">
                ¿En qué año nació tu hijo?
              </label>
              <div className="flex gap-4">
                <input
                  id="anio"
                  type="number"
                  value={anio}
                  onChange={(e) => {
                    setAnio(e.target.value)
                    setEstado('idle')
                  }}
                  placeholder="Ej: 2015"
                  min={2007}
                  max={2023}
                  className="flex-1 bg-navy-900 border border-border rounded-base px-6 py-4 text-white placeholder-white/40 focus:outline-none focus:border-sky font-body text-body"
                />
                <button
                  onClick={handleBuscar}
                  className="flex items-center justify-center gap-2 bg-sky hover:bg-sky/80 rounded-base px-8 transition-colors font-condensed text-small font-semibold uppercase text-navy-900"
                >
                  <Search size={20} />
                  Buscar
                </button>
              </div>

              {/* Resultado inmediato */}
              {estado === 'encontrado' && categoriaEncontrada && (
                <div className="mt-6 bg-sky/10 border border-sky/30 rounded-card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-display text-h2 font-bold text-sky mb-2">
                        {categoriaEncontrada.nombre}
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-white/80">
                          <Calendar size={18} className="text-sky" />
                          <span className="font-body text-small">{categoriaEncontrada.dias}</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/80">
                          <Clock size={18} className="text-sky" />
                          <span className="font-body text-small">{categoriaEncontrada.horario}</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/80">
                          <span className="font-condensed text-small font-semibold uppercase text-sky">
                            {categoriaEncontrada.turno}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-condensed text-eyebrow text-white/60 uppercase">Mensualidad</p>
                      <p className="font-display text-h3 font-bold text-white">{formatPrecio(sede.mensualidad)}</p>
                    </div>
                  </div>
                  <a
                    href={mensajeWhatsapp(whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 bg-sky hover:bg-sky/80 rounded-base px-6 py-3 font-condensed text-small font-semibold uppercase text-navy-900 transition-colors"
                  >
                    Reservar clase de prueba
                    <ArrowRight size={18} />
                  </a>
                </div>
              )}

              {/* Estado no encontrado */}
              {estado === 'no-encontrado' && (
                <div className="mt-6 bg-white/5 border border-white/10 rounded-card p-6">
                  <p className="font-body text-body text-white/70">
                    Esa categoría no está en la temporada publicada. Escríbenos por WhatsApp y te orientamos.
                  </p>
                  <a
                    href={mensajeWhatsapp(whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sky hover:text-white font-condensed text-small font-semibold uppercase transition-colors"
                  >
                    Contactar por WhatsApp
                    <ArrowRight size={18} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Filtro por turno */}
        <Reveal delay={200}>
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-navy-800 rounded-base p-1 border border-border">
              {[
                { value: 'todos', label: 'Todos' },
                { value: 'mañana', label: 'Mañana' },
                { value: 'tarde', label: 'Tarde' },
              ].map((opcion) => (
                <button
                  key={opcion.value}
                  onClick={() => setFiltroTurno(opcion.value as any)}
                  className={`px-6 py-2 rounded-base font-condensed text-small font-semibold uppercase transition-colors ${
                    filtroTurno === opcion.value
                      ? 'bg-sky text-navy-900'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {opcion.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grilla compacta de categorías agrupadas por edad */}
        <div className="space-y-12">
          {gruposPorEdad.map((grupo, grupoIndex) => (
            <Reveal key={grupo.titulo} delay={300 + grupoIndex * 100}>
              <div>
                <h3 className="font-condensed text-h3 font-bold text-white mb-6">
                  {grupo.titulo}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {grupo.categorias.map((categoria) => (
                    <div
                      key={categoria.id}
                      className="bg-navy-800 rounded-card p-4 border border-border hover:border-sky/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h4 className="font-condensed text-small font-bold text-white">
                          {categoria.nombre}
                        </h4>
                        <span className="text-eyebrow font-condensed font-semibold uppercase text-sky">
                          {categoria.turno}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-white/60">
                          <Calendar size={14} />
                          <span className="font-body text-eyebrow">{categoria.dias}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/60">
                          <Clock size={14} />
                          <span className="font-body text-eyebrow">{categoria.horario}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Info mensualidad */}
        <Reveal delay={500}>
          <div className="mt-12 text-center">
            <p className="font-body text-body text-white/60">
              La mensualidad, desde el segundo mes, es{' '}
              <span className="font-semibold text-sky">{formatPrecio(sede.mensualidad)}</span>.
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default EncuentraCategoria
