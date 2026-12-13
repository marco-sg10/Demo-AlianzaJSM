import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Search, ArrowRight } from 'lucide-react'
import { buscarCategoriaPorAnio, gruposHorario } from '../data/categorias'
import type { Categoria } from '../data/categorias'
import { sede, formatPrecio } from '../data/sede'

const Categorias = () => {
  const [anio, setAnio] = useState('')
  const [buscado, setBuscado] = useState(false)
  const [categoriaEncontrada, setCategoriaEncontrada] = useState<Categoria | null>(null)

  const handleBuscar = () => {
    const anioNum = parseInt(anio, 10)
    setBuscado(true)
    setCategoriaEncontrada(Number.isNaN(anioNum) ? null : buscarCategoriaPorAnio(anioNum))
  }

  return (
    <section id="categorias" className="bg-[#F5F7FA] py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-condensed text-[36px] font-bold text-[#082B63] md:text-[52px] lg:text-[64px]">
            Categorías y horarios
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Los grupos se arman por año de nacimiento. La mensualidad, desde el segundo mes, es{' '}
            <span className="font-semibold text-[#064EAE]">{formatPrecio(sede.mensualidad)}</span>.
          </p>
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-20 max-w-xl"
        >
          <form
            className="rounded-3xl bg-white p-8 shadow-xl"
            onSubmit={(event) => {
              event.preventDefault()
              handleBuscar()
            }}
          >
            <label htmlFor="anio" className="mb-3 block text-sm font-semibold uppercase tracking-wider text-gray-700">
              Año de nacimiento
            </label>
            <div className="flex gap-3">
              <input
                id="anio"
                type="number"
                value={anio}
                onChange={(event) => {
                  setAnio(event.target.value)
                  setBuscado(false)
                }}
                placeholder="Ej: 2014"
                min={2007}
                max={2023}
                className="flex-1 rounded-2xl border-2 border-gray-200 px-6 py-4 text-lg outline-none transition-all focus:border-[#064EAE] focus:ring-4 focus:ring-[#064EAE]/10"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="flex min-h-16 items-center justify-center rounded-2xl bg-[#064EAE] px-6 text-white transition-all hover:bg-[#082B63] hover:shadow-lg"
                aria-label="Buscar categoría"
              >
                <Search size={24} />
              </motion.button>
            </div>
            {buscado && categoriaEncontrada && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border-2 border-green-200 bg-green-50 p-6"
              >
                <p className="font-condensed text-xl font-bold text-green-800">
                  Categoría {categoriaEncontrada.nombre}
                </p>
                <p className="mt-2 text-base text-green-700">
                  {categoriaEncontrada.dias} · {categoriaEncontrada.horario}
                </p>
              </motion.div>
            )}
            {buscado && !categoriaEncontrada && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border-2 border-red-200 bg-red-50 p-6"
              >
                <p className="text-base text-red-800">
                  Esa categoría no está en la temporada publicada. Escríbenos y te orientamos.
                </p>
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Categories Grid */}
        <div className="space-y-16">
          {gruposHorario.map((grupo, grupoIndex) => (
            <motion.div
              key={grupo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + grupoIndex * 0.1 }}
            >
              <h3 className="mb-8 font-condensed text-3xl font-bold text-[#082B63] md:text-4xl">
                {grupo.titulo}
              </h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {grupo.categorias?.map((categoria, index) => (
                  <motion.article
                    key={categoria.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + grupoIndex * 0.1 + index * 0.05 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition-all hover:shadow-2xl"
                  >
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <h4 className="font-condensed text-2xl font-bold text-[#082B63]">
                        {categoria.nombre}
                      </h4>
                      <span className="rounded-full bg-gradient-to-br from-[#064EAE] to-[#082B63] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
                        {categoria.turno}
                      </span>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-gray-600">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064EAE]/10">
                          <Calendar size={20} className="text-[#064EAE]" />
                        </div>
                        <span className="font-medium">{categoria.dias}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064EAE]/10">
                          <Clock size={20} className="text-[#064EAE]" />
                        </div>
                        <span className="font-medium">{categoria.horario}</span>
                      </div>
                    </div>
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#064EAE] to-[#082B63] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                    />
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 rounded-2xl bg-[#064EAE] px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-[#082B63] hover:shadow-xl"
          >
            ¿Tienes dudas?
            <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Categorias
