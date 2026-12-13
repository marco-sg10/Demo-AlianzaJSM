import { Check, ArrowRight } from 'lucide-react'
import { sede, mensajeWhatsapp, formatPrecio } from '../data/sede'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const incluye = [
  'Primer mes de entrenamiento',
  'Uniforme completo: camiseta, short y medias',
  'Chaleco y bolsa de entrenamiento',
  'Carnet de ingreso y ficha de datos',
  'Guía de alimentación y guía de evaluación',
  'Evaluación médica: electrocardiograma, chequeo general y examen de hemoglobina',
]

const MatriculaVerano = () => {
  // TODO-CLIENTE: Si hay fecha límite real, agregar badge de urgencia
  const tieneFechaLimite = false
  const fechaLimite = '31 de diciembre 2026'

  return (
    <section id="matricula-verano" className="bg-ivory py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>MATRÍCULA VERANO 2027</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-navy-900 mt-4 mb-4">
              Inscríbete hoy
            </h2>
            <p className="font-body text-body text-navy-700 max-w-2xl mx-auto">
              Trabajamos todo el año en Campo La 10. La matrícula de la temporada 2027 ya está publicada.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Left: Pricing cards + checklist */}
          <div className="space-y-6">
            {/* Pricing cards */}
            <Reveal delay={100}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Matrícula card */}
                <div className="bg-white rounded-card p-6 border border-border shadow-sm">
                  <p className="font-condensed text-eyebrow font-semibold uppercase text-navy-600 mb-2">
                    Matrícula
                  </p>
                  <p className="font-display text-h2 font-bold text-navy-900">
                    {formatPrecio(sede.matricula)}
                  </p>
                  <p className="font-body text-small text-navy-600 mt-1">
                    Incluye el primer mes
                  </p>
                </div>

                {/* Mensualidad card */}
                <div className="bg-white rounded-card p-6 border border-border shadow-sm">
                  <p className="font-condensed text-eyebrow font-semibold uppercase text-navy-600 mb-2">
                    Desde el segundo mes
                  </p>
                  <p className="font-display text-h2 font-bold text-sky">
                    {formatPrecio(sede.mensualidad)}
                  </p>
                  <p className="font-body text-small text-navy-600 mt-1">
                    Mensualidad
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Checklist */}
            <Reveal delay={200}>
              <div className="bg-white rounded-card p-6 border border-border shadow-sm">
                <h3 className="font-condensed text-h3 font-bold text-navy-900 mb-4">
                  La matrícula incluye
                </h3>
                <ul className="space-y-3">
                  {incluye.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 font-body text-body text-navy-700">
                      <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-sky/10 mt-0.5">
                        <Check size={14} className="text-sky" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Requisitos */}
            <Reveal delay={300}>
              <div className="bg-navy-50 rounded-card p-6 border border-border">
                <h3 className="font-condensed text-h3 font-bold text-navy-900 mb-2">
                  Requisitos
                </h3>
                <p className="font-body text-body text-navy-700">
                  Copia de DNI y 2 fotos tamaño carnet.
                </p>
              </div>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={400}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={mensajeWhatsapp('Hola, quiero inscribir a mi hijo en la matrícula verano 2027')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 rounded-base px-8 py-4 font-condensed text-small font-semibold uppercase text-white transition-colors"
                >
                  Inscríbete
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2 border-2 border-navy-900 hover:bg-navy-900 hover:text-white rounded-base px-8 py-4 font-condensed text-small font-semibold uppercase text-navy-900 transition-colors"
                >
                  Ver qué incluye
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: Photo with badge */}
          <Reveal delay={200}>
            <div className="relative">
              <div className="rounded-card overflow-hidden border border-border shadow-lg">
                <img
                  src="/matricula-verano-2027.jpg"
                  alt="Afiche de matrícula y uniforme 2027 de la Academia Alianza Lima SJM"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>

              {/* Badge de urgencia - SOLO si hay fecha límite real */}
              {tieneFechaLimite && (
                <div className="absolute -bottom-4 -right-4 bg-sky rounded-card px-6 py-4 shadow-lg">
                  <p className="font-condensed text-eyebrow font-semibold uppercase text-navy-900">
                    Oferta limitada
                  </p>
                  <p className="font-body text-small text-navy-800">
                    Hasta {fechaLimite}
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

export default MatriculaVerano
