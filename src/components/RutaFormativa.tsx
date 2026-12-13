import { motion } from 'framer-motion'
import { Target, Trophy, Eye, TrendingUp } from 'lucide-react'

const RutaFormativa = () => {
  const etapas = [
    {
      numero: '01',
      titulo: 'Formación',
      descripcion: 'Educación en valores, habilidades técnicas y hábitos deportivos.',
      icon: Target,
    },
    {
      numero: '02',
      titulo: 'Competencia',
      descripcion: 'Campeonatos oficiales, amistosos y torneos internos.',
      icon: Trophy,
    },
    {
      numero: '03',
      titulo: 'Observación',
      descripcion: 'Visorías constantes del personal deportivo dentro de nuestra academia.',
      icon: Eye,
    },
    {
      numero: '04',
      titulo: 'Proyección',
      descripcion: 'Camino a representar al club en sus categorías inferiores.',
      icon: TrendingUp,
    },
  ]

  return (
    <section id="ruta-formativa" className="bg-white py-20 md:py-32">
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
            03 / RUTA FORMATIVA
          </p>
          <h2 className="font-condensed text-[36px] font-bold text-[#082B63] md:text-[52px] lg:text-[64px]">
            De la academia al club
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Formación, competencia y evaluación: una ruta de proyección hacia las categorías inferiores de Alianza Lima.
          </p>
        </motion.div>

        {/* Stages Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {etapas.map((etapa, index) => {
            const Icon = etapa.icon
            return (
              <motion.article
                key={etapa.titulo}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#F5F7FA] to-white p-8 shadow-lg transition-all hover:shadow-2xl"
              >
                <div className="mb-4">
                  <span className="font-condensed text-5xl font-bold text-[#064EAE]/30">
                    {etapa.numero}
                  </span>
                </div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#064EAE] to-[#082B63] shadow-lg">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="mb-3 font-condensed text-xl font-bold text-[#082B63]">
                  {etapa.titulo}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {etapa.descripcion}
                </p>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#064EAE] to-[#082B63] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
              </motion.article>
            )
          })}
        </div>

        {/* Nuestros Formadores */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 rounded-3xl bg-[#082B63] p-10 md:p-12"
        >
          <h3 className="font-condensed text-3xl font-bold text-white mb-4">
            NUESTROS FORMADORES
          </h3>
          <p className="text-lg text-white/90 leading-relaxed">
            Todos los formadores de nuestra academia son directores técnicos licenciados por la FPF y pasan un riguroso proceso de selección para asegurar que cumplan con el perfil profesional al que aspira el Club. Adicionalmente, cursan una capacitación integral de la metodología de Alianza Lima que se aplica y reciben nuestros alumnos.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default RutaFormativa
