import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const Programas = () => {
  const programas = [
    {
      titulo: 'Categorías por Edad',
      descripcion: 'Formación por edades con metodología oficial, hábitos deportivos y primeras experiencias competitivas. Desde 2007 hasta 2023.',
      edad: '1 - 17 años',
    },
    {
      titulo: 'Matrícula Verano 2027',
      descripcion: 'Programa especial de temporada de verano con entrenamientos intensivos, uniforme completo y evaluación médica incluida.',
      edad: 'Todas las edades',
    },
    {
      titulo: 'Entrenamiento Profesional',
      descripcion: 'Entrenamientos en Campo La 10 con técnicos licenciados por la FPF, siguiendo la metodología de Alianza Lima.',
      edad: 'Todas las edades',
    },
  ]

  return (
    <section id="programas" className="bg-[#F5F7FA] py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#064EAE] mb-4">
            02 / ENCUENTRA TU CAMINO
          </p>
          <h2 className="font-condensed text-[36px] font-bold text-[#082B63] md:text-[52px] lg:text-[64px]">
            Fútbol para distintas edades y niveles
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Programas diseñados para cada etapa de desarrollo, desde la iniciación hasta el entrenamiento competitivo.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {programas.map((programa, index) => (
            <motion.article
              key={programa.titulo}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl bg-white p-10 shadow-lg transition-all hover:shadow-2xl"
            >
              <div className="mb-4">
                <span className="inline-block rounded-full bg-[#064EAE]/10 px-4 py-2 text-sm font-semibold text-[#064EAE]">
                  {programa.edad}
                </span>
              </div>
              <h3 className="mb-4 font-condensed text-2xl font-bold text-[#082B63]">
                {programa.titulo}
              </h3>
              <p className="text-base text-gray-600 leading-relaxed mb-6">
                {programa.descripcion}
              </p>
              <motion.a
                href={programa.titulo === 'Categorías por Edad' ? '#categorias' : '#matricula-verano'}
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 font-semibold text-[#064EAE] transition-colors"
              >
                Conocer más
                <ArrowRight size={18} />
              </motion.a>
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#064EAE] to-[#082B63] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programas
