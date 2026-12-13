import { motion } from 'framer-motion'
import { Award, Heart, MapPin } from 'lucide-react'

const Profesores = () => {
  const puntos = [
    {
      titulo: 'Licencia FIFA',
      texto: 'El cuerpo técnico está licenciado por FIFA y avalado por la FPF.',
      icon: Award,
    },
    {
      titulo: 'Evaluación médica',
      texto: 'La matrícula incluye electrocardiograma, chequeo general y examen de hemoglobina.',
      icon: Heart,
    },
    {
      titulo: 'Campo de práctica',
      texto: 'Las sesiones son en grass sintético, en Campo La 10 de San Juan de Miraflores.',
      icon: MapPin,
    },
  ]

  return (
    <section id="profesores" className="bg-white py-20 md:py-32">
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
            Cómo se entrena
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Datos publicados por la sede para la temporada 2027. Los nombres del cuerpo técnico se suman cuando la academia los confirme.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {puntos.map((punto, index) => {
            const Icon = punto.icon
            return (
              <motion.article
                key={punto.titulo}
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
                  {punto.titulo}
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  {punto.texto}
                </p>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#064EAE] to-[#082B63] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Profesores
