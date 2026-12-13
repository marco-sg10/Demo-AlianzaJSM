import { MapPin, Clock, Phone, Navigation } from 'lucide-react'
import { sede, mensajeWhatsapp } from '../data/sede'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const Sede = () => {
  // TODO-CLIENTE: Añadir datos de acceso útiles si el cliente los provee
  const datosAcceso: { icon: string; text: string }[] = [
    // { icon: Bus, text: 'Paradero más cercano: Av. Defensores del Morro' },
    // { icon: Car, text: 'Estacionamiento disponible en la cuadra' },
  ]

  return (
    <section id="sede" className="bg-navy-950 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>DÓNDE ESTAMOS</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4 mb-4">
              Campo La 10
            </h2>
            <p className="font-body text-body text-white/70 max-w-2xl mx-auto">
              San Juan de Miraflores · Vargas Machuca 211
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info Card */}
          <Reveal delay={100}>
            <div className="bg-navy-800 rounded-card p-8 border border-border">
              <h3 className="font-condensed text-h2 font-bold text-white mb-8">
                Información de la sede
              </h3>
              
              <div className="space-y-6">
                {/* Dirección */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-sky/20">
                    <MapPin size={24} className="text-sky" />
                  </div>
                  <div>
                    <p className="font-condensed text-small font-semibold uppercase text-white/60 mb-1">
                      Dirección
                    </p>
                    <p className="font-body text-body text-white">{sede.direccion}</p>
                    <p className="font-body text-body text-white/70">{sede.distrito}</p>
                    {sede.referencia && (
                      <p className="font-body text-small text-white/60 mt-1">
                        Ref: {sede.referencia}
                      </p>
                    )}
                  </div>
                </div>

                {/* Horarios */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-sky/20">
                    <Clock size={24} className="text-sky" />
                  </div>
                  <div>
                    <p className="font-condensed text-small font-semibold uppercase text-white/60 mb-1">
                      Horarios
                    </p>
                    <p className="font-body text-body text-white">{sede.horarioGeneral}</p>
                    <p className="font-body text-small text-white/70">{sede.dias}</p>
                  </div>
                </div>

                {/* Teléfono */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-sky/20">
                    <Phone size={24} className="text-sky" />
                  </div>
                  <div>
                    <p className="font-condensed text-small font-semibold uppercase text-white/60 mb-1">
                      Contacto
                    </p>
                    {sede.telefonos.map((tel, index) => (
                      <p key={index} className="font-body text-body text-white">
                        {tel.mostrar}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Datos de acceso útiles - TODO-CLIENTE */}
                {datosAcceso.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    <p className="font-condensed text-small font-semibold uppercase text-white/60 mb-3">
                      Cómo llegar
                    </p>
                    {datosAcceso.map((dato, index) => (
                      <div key={index} className="flex items-center gap-3 text-white/80">
                        <span className="text-sky">•</span>
                        <span className="font-body text-small">{dato.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={sede.mapaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-sky hover:bg-sky/80 rounded-base px-6 py-3 font-condensed text-small font-semibold uppercase text-navy-900 transition-colors"
                >
                  <Navigation size={18} />
                  Cómo llegar
                </a>
                <a
                  href={mensajeWhatsapp('Hola, quiero información sobre la sede')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-sky hover:bg-sky/20 rounded-base px-6 py-3 font-condensed text-small font-semibold uppercase text-sky transition-colors"
                >
                  <Phone size={18} />
                  Escríbenos
                </a>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={200}>
            <div className="relative aspect-video rounded-card overflow-hidden border border-border">
              <iframe
                src={sede.mapa}
                className="w-full h-full"
                style={{ border: 0, filter: 'grayscale(20%) contrast(110%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

export default Sede
