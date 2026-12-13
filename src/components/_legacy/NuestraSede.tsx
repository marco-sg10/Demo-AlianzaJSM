import { motion } from 'framer-motion'
import { MapPin, Clock, Phone } from 'lucide-react'

const NuestraSede = () => {
  return (
    <section id="nuestra-sede" className="bg-[#082B63] py-20 md:py-32">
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
            04 / DÓNDE ESTAMOS
          </p>
          <h2 className="font-condensed text-[36px] font-bold text-white md:text-[52px] lg:text-[64px]">
            Un mismo escudo, nuestra sede
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/80 md:text-xl leading-relaxed">
            Campo La 10, San Juan de Miraflores. Consulta nuestros horarios y programas de entrenamiento.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl bg-white/10 backdrop-blur-md p-10 border border-white/20"
          >
            <h3 className="font-condensed text-3xl font-bold text-white mb-8">
              Campo La 10
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#064EAE]">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Ubicación</p>
                  <p className="text-white/80">Campo La 10, San Juan de Miraflores, Lima</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#064EAE]">
                  <Clock size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Horarios</p>
                  <p className="text-white/80">Lunes a sábado, de 3:30 pm a 7:00 pm</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#064EAE]">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Contacto</p>
                  <p className="text-white/80">Información disponible en la sección de contacto</p>
                </div>
              </div>
            </div>
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#064EAE] px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-[#082B63]"
            >
              Contactar
            </motion.a>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="aspect-video bg-gradient-to-br from-[#064EAE]/30 to-[#082B63]/30 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-white/60 mx-auto mb-4" />
                <p className="text-white/80 text-lg">Campo La 10</p>
                <p className="text-white/60 text-sm">San Juan de Miraflores</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default NuestraSede
