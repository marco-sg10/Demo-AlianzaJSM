import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { sede, formatPrecio } from '../data/sede'

const incluye = [
  'Primer mes de entrenamiento',
  'Uniforme completo: camiseta, short y medias',
  'Chaleco y bolsa de entrenamiento',
  'Carnet de ingreso y ficha de datos',
  'Guía de alimentación y guía de evaluación',
  'Evaluación médica: electrocardiograma, chequeo general y examen de hemoglobina',
]

const MatriculaVerano2027 = () => {
  return (
    <section id="matricula-verano" className="bg-gradient-to-b from-[#F5F7FA] to-white py-20 md:py-32">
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
            Matrícula verano 2027
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Trabajamos todo el año en Campo La 10. La matrícula de la temporada 2027 ya está publicada.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Pricing Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl bg-white p-8 md:p-10 shadow-2xl"
          >
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl bg-gradient-to-br from-[#082B63] to-[#064EAE] p-8 text-white shadow-xl"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-white/80">Matrícula</p>
                <p className="font-condensed text-5xl font-bold mt-2">{formatPrecio(sede.matricula)}</p>
                <p className="mt-2 text-sm text-white/90">Incluye el primer mes</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl bg-white border-2 border-gray-100 p-8 shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">Desde el segundo mes</p>
                <p className="font-condensed text-5xl font-bold mt-2 text-[#064EAE]">{formatPrecio(sede.mensualidad)}</p>
                <p className="mt-2 text-sm text-gray-500">Mensualidad</p>
              </motion.div>
            </div>

            <h3 className="mb-6 font-condensed text-2xl font-bold text-[#082B63]">
              La matrícula incluye
            </h3>
            <ul className="mb-8 space-y-4">
              {incluye.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  className="flex items-start gap-3 text-base text-gray-700"
                >
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#064EAE]/10 mt-0.5">
                    <Check size={16} className="text-[#064EAE]" />
                  </div>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mb-8 rounded-2xl bg-[#F5F7FA] p-6 border border-gray-100">
              <h3 className="mb-2 font-condensed text-xl font-bold text-[#082B63]">Requisitos</h3>
              <p className="text-base text-gray-700">Copia de DNI y 2 fotos tamaño carnet.</p>
            </div>

            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#064EAE] px-8 py-5 text-lg font-semibold text-white transition-all hover:bg-[#082B63] hover:shadow-xl"
            >
              Pedir informes
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="overflow-hidden rounded-3xl bg-white shadow-2xl w-full"
              onClick={() => document.getElementById('noticias')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <img
                src="/matricula-verano-2027.jpg"
                alt="Afiche de matrícula y uniforme 2027 de la Academia Alianza Lima SJM"
                className="w-full h-auto"
              />
            </motion.button>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 rounded-2xl bg-[#064EAE] px-6 py-4 shadow-xl"
            >
              <p className="text-sm font-semibold text-white uppercase tracking-wider">Oferta limitada</p>
              <p className="text-xs text-white/80">Verano 2027</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default MatriculaVerano2027
