import { motion } from 'framer-motion'

const ElJuegoSeSiente = () => {
  return (
    <section id="el-juego-se-siente" className="bg-[#082B63] py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#064EAE] mb-4">
            05 / VIVE LA ACADEMIA
          </p>
          <h2 className="font-condensed text-[48px] font-bold text-white md:text-[72px] lg:text-[80px]">
            El juego se siente
          </h2>
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-[#064EAE] px-10 py-5 text-lg font-semibold text-white transition-all hover:bg-white hover:text-[#082B63] hover:shadow-2xl"
          >
            Inscríbete aquí
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default ElJuegoSeSiente
