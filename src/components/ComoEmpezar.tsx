import { Calendar, Users, FileCheck, ArrowRight } from 'lucide-react'
import { mensajeWhatsapp } from '../data/sede'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const ComoEmpezar = () => {
  const steps = [
    {
      number: '01',
      icon: Calendar,
      title: 'Agenda clase de prueba',
      description: 'Reserva tu clase de prueba gratuita por WhatsApp'
    },
    {
      number: '02',
      icon: Users,
      title: 'Prueba con el equipo',
      description: 'Conoce nuestras instalaciones y metodología'
    },
    {
      number: '03',
      icon: FileCheck,
      title: 'Inscríbete',
      description: 'Completa tu matrícula y comienza tu formación'
    }
  ]

  return (
    <section id="como-empezar" className="bg-navy-950 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>CÓMO EMPEZAR</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4">
              Tu camino comienza aquí
            </h2>
          </div>
        </Reveal>

        {/* Steps with connector line */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-[2px] bg-white/20" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <Reveal key={index} delay={index * 100}>
                  <div className="relative">
                    {/* Number badge */}
                    <div className="absolute -top-4 -left-2 font-display text-display-xl font-bold text-sky/20">
                      {step.number}
                    </div>
                    
                    <div className="relative z-10 pt-8">
                      {/* Icon circle */}
                      <div className="w-16 h-16 rounded-full bg-sky/20 flex items-center justify-center mb-4 border-2 border-sky/30">
                        <Icon size={32} className="text-sky" />
                      </div>
                      
                      <h3 className="font-condensed text-h3 font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="font-body text-body text-white/70">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <Reveal delay={300}>
          <div className="mt-16 text-center">
            <a
              href={mensajeWhatsapp('Hola, quiero agendar una clase de prueba')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-sky hover:bg-sky/80 rounded-base px-8 py-4 font-condensed text-small font-semibold uppercase text-navy-900 transition-colors"
            >
              Agenda tu clase de prueba
              <ArrowRight size={18} />
            </a>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default ComoEmpezar
