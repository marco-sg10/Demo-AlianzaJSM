import { useState } from 'react'
import { ArrowRight, Phone, MessageCircle, Send } from 'lucide-react'
import { sede, mensajeWhatsapp } from '../data/sede'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const CTAContacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    categoria: ''
  })
  const [enviado, setEnviado] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí se implementaría el envío del formulario
    setEnviado(true)
    setTimeout(() => setEnviado(false), 3000)
  }

  return (
    <section id="contacto" className="relative py-section-mobile md:py-section-desktop">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-sede.jpg"
          alt="Campo de fútbol"
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        {/* Navy Overlay */}
        <div className="absolute inset-0 bg-navy-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>¿LISTO PARA EMPEZAR?</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4 mb-4">
              Agenda tu clase de prueba
            </h2>
            <p className="font-body text-body text-white/70 max-w-2xl mx-auto">
              Completa el formulario o escríbenos por WhatsApp. Te contactaremos pronto para coordinar la visita.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Formulario */}
          <Reveal delay={100}>
            <div className="bg-navy-800 rounded-card p-8 border border-border">
              {enviado ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-sky/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-sky" size={32} />
                  </div>
                  <h3 className="font-condensed text-h2 font-bold text-white mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="font-body text-body text-white/70">
                    Te contactaremos pronto. ¡Gracias por escribirnos!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="nombre" className="block font-condensed text-small font-semibold uppercase text-white mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full bg-navy-900 border border-border rounded-base px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-sky font-body text-body"
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefono" className="block font-condensed text-small font-semibold uppercase text-white mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                      className="w-full bg-navy-900 border border-border rounded-base px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-sky font-body text-body"
                      placeholder="51 XXX XXX XXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="categoria" className="block font-condensed text-small font-semibold uppercase text-white mb-2">
                      Categoría de interés
                    </label>
                    <select
                      id="categoria"
                      name="categoria"
                      value={formData.categoria}
                      onChange={handleChange}
                      className="w-full bg-navy-900 border border-border rounded-base px-4 py-3 text-white focus:outline-none focus:border-sky font-body text-body"
                    >
                      <option value="">Selecciona una opción</option>
                      <option value="2007-2010">2007 - 2010</option>
                      <option value="2011-2015">2011 - 2015</option>
                      <option value="2016-2019">2016 - 2019</option>
                      <option value="2020-2023">2020 - 2023</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-sky hover:bg-sky/80 text-navy-900 py-4 rounded-base font-condensed text-small font-semibold uppercase transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={20} />
                    Enviar mensaje
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* CTA primario + datos de contacto */}
          <Reveal delay={200}>
            <div className="space-y-8">
              {/* CTA primario WhatsApp */}
              <a
                href={mensajeWhatsapp('Hola, quiero información sobre la Academia Alianza Lima sede San Juan de Miraflores')}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-sky hover:bg-sky/80 rounded-card p-8 text-center transition-colors"
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <MessageCircle size={24} className="text-navy-900" />
                  <span className="font-condensed text-h2 font-bold text-navy-900">
                    WhatsApp directo
                  </span>
                </div>
                <p className="font-body text-body text-navy-800 mb-4">
                  Respuesta inmediata
                </p>
                <div className="inline-flex items-center gap-2 font-condensed text-small font-semibold uppercase text-navy-900">
                  {sede.ctaPrincipal}
                  <ArrowRight size={18} />
                </div>
              </a>

              {/* Datos de contacto */}
              <div className="bg-navy-800 rounded-card p-6 border border-border space-y-4">
                <h3 className="font-condensed text-h3 font-bold text-white mb-4">
                  Información de contacto
                </h3>
                
                {sede.telefonos.map((telefono) => (
                  <a
                    key={telefono.marcar}
                    href={`tel:+${telefono.marcar}`}
                    className="flex items-center gap-4 p-3 bg-navy-900 rounded-lg hover:bg-navy-700 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky/20">
                      <Phone size={20} className="text-sky" />
                    </div>
                    <div>
                      <p className="font-condensed text-small font-semibold uppercase text-white/60">Teléfono</p>
                      <p className="font-body text-body text-white">{telefono.mostrar}</p>
                    </div>
                  </a>
                ))}

                <div className="pt-2 border-t border-border">
                  <p className="font-condensed text-small font-semibold uppercase text-white/60 mb-2">
                    Horario de atención
                  </p>
                  <p className="font-body text-small text-white/70">
                    {sede.horarioGeneral}
                  </p>
                  <p className="font-body text-small text-white/70">
                    {sede.dias}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

export default CTAContacto
