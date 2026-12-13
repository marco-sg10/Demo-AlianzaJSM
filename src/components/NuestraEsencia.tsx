import { motion } from 'framer-motion'
import { Heart, Trophy, Users } from 'lucide-react'

const NuestraEsencia = () => {
  const valores = [
    {
      titulo: 'Aprender jugando',
      descripcion: 'Desarrollamos habilidades técnicas y tácticas a través del juego, fomentando el amor por el fútbol desde temprana edad.',
      icon: Heart,
    },
    {
      titulo: 'Crecer en equipo',
      descripcion: 'Promovemos valores como el compañerismo, el respeto y la disciplina, formando mejores personas dentro y fuera de la cancha.',
      icon: Users,
    },
    {
      titulo: 'Vivir el club',
      descripcion: 'Somos la academia oficial de Alianza Lima, transmitiendo la pasión, historia y tradición del íntimo de la victoria.',
      icon: Trophy,
    },
  ]

  return (
    <section id="nuestra-esencia" className="bg-white py-20 md:py-32">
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
            01 / NUESTRA ESENCIA
          </p>
          <h2 className="font-condensed text-[36px] font-bold text-[#082B63] md:text-[52px] lg:text-[64px]">
            Más que fútbol, una forma de crecer
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Somos la academia de fútbol oficial de Alianza Lima en San Juan de Miraflores. Formamos a niños y jóvenes con la metodología y los valores del club, dentro y fuera de la cancha.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {valores.map((valor, index) => {
            const Icon = valor.icon
            return (
              <motion.article
                key={valor.titulo}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#F5F7FA] to-white p-10 shadow-lg transition-all hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#064EAE] to-[#082B63] shadow-lg">
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="mb-4 font-condensed text-2xl font-bold text-[#082B63]">
                  {valor.titulo}
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  {valor.descripcion}
                </p>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#064EAE] to-[#082B63] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
              </motion.article>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <a
            href="#categorias"
            className="inline-flex items-center gap-3 rounded-2xl bg-[#064EAE] px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-[#082B63] hover:shadow-xl"
          >
            Conoce los programas
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default NuestraEsencia
