import { useState, useEffect, useRef } from 'react'
import { Users, Trophy, Target, Eye, TrendingUp, ShieldCheck, Flag } from 'lucide-react'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const IdentidadYRutaFormativa = () => {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  const valores = [
    {
      titulo: 'Disciplina',
      descripcion: 'Desarrollamos hábitos de compromiso y respeto dentro y fuera de la cancha.',
      icon: ShieldCheck,
    },
    {
      titulo: 'Técnica',
      descripcion: 'Formamos futbolistas con habilidades técnicas sólidas y fundamentos del juego.',
      icon: Target,
    },
    {
      titulo: 'Trabajo en equipo',
      descripcion: 'Compañerizo, colaboración y espíritu de grupo en cada entrenamiento.',
      icon: Users,
    },
    {
      titulo: 'Ruta al club',
      descripcion: 'Camino estructurado para representar a Alianza Lima en categorías inferiores.',
      icon: Flag,
    },
  ]

  const etapas = [
    {
      titulo: 'Formación',
      descripcion: 'Educación en valores, habilidades técnicas y hábitos deportivos.',
      icon: Target,
    },
    {
      titulo: 'Competencia',
      descripcion: 'Campeonatos oficiales, amistosos y torneos internos.',
      icon: Trophy,
    },
    {
      titulo: 'Observación',
      descripcion: 'Visorías constantes del personal deportivo.',
      icon: Eye,
    },
    {
      titulo: 'Proyección',
      descripcion: 'Camino a representar al club en sus categorías inferiores.',
      icon: TrendingUp,
    },
  ]

  // Scroll-triggered timeline animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const steps = etapas.length
          const duration = 1200
          const stepDuration = duration / steps

          etapas.forEach((_, index) => {
            setTimeout(() => {
              setActiveStep(index)
            }, index * stepDuration)
          })
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="nuestra-esencia" ref={sectionRef} className="bg-navy-950 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>IDENTIDAD</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4 mb-4">
              Más que fútbol, una forma de crecer
            </h2>
            <p className="font-body text-body text-white/70 max-w-3xl mx-auto">
              Somos la academia de fútbol oficial de Alianza Lima en San Juan de Miraflores. 
              Formamos a niños y jóvenes con la metodología y los valores del club.
            </p>
          </div>
        </Reveal>

        {/* Values + Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Values */}
          <div className="space-y-6">
            {valores.map((valor, index) => {
              const Icon = valor.icon
              return (
                <Reveal key={valor.titulo} delay={index * 100}>
                  <div className="flex items-start gap-4 p-6 rounded-card bg-navy-800 border border-border hover:border-sky/50 transition-colors">
                    <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-lg bg-sky/20">
                      <Icon size={24} className="text-sky" />
                    </div>
                    <div>
                      <h3 className="font-condensed text-h3 font-bold text-white mb-2">
                        {valor.titulo}
                      </h3>
                      <p className="font-body text-body text-white/70">
                        {valor.descripcion}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Right: Photo with frame y tratamiento unificado */}
          <Reveal delay={300}>
            <div className="relative">
              <div className="aspect-[4/5] rounded-card overflow-hidden border-2 border-border">
                <img
                  src="/valores-alianza.jpg"
                  alt="Valores de la Academia Alianza Lima"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: 'center 40%' }}
                />
                {/* Tratamiento unificado: overlay navy + degradado inferior */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'rgba(7,13,36,0.18)'
                  }}
                />
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(7,13,36,0.7) 0%, transparent 55%)'
                  }}
                />
              </div>
              {/* Frame detail */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-l-2 border-b-2 border-sky rounded-br-2xl" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-r-2 border-t-2 border-sky rounded-tr-2xl" />
            </div>
          </Reveal>
        </div>

        {/* Timeline: De la academia al club */}
        <Reveal delay={400}>
          <div className="mb-16">
            <h3 className="font-condensed text-h2 font-bold text-white text-center mb-12">
              De la academia al club
            </h3>
            
            {/* Horizontal timeline */}
            <div className="relative">
              {/* Progress line */}
              <div className="absolute top-6 left-0 right-0 h-[2px] bg-white/20">
                <div 
                  className="h-full bg-sky transition-all duration-700 ease-custom"
                  style={{ width: `${(activeStep / (etapas.length - 1)) * 100}%` }}
                />
              </div>

              {/* Steps */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {etapas.map((etapa, index) => {
                  const Icon = etapa.icon
                  const isActive = index <= activeStep
                  return (
                    <div key={etapa.titulo} className="relative pt-12">
                      {/* Dot */}
                      <div className={`absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all duration-700 ease-custom ${
                        isActive ? 'bg-sky border-sky' : 'bg-navy-950 border-white/40'
                      }`} />
                      
                      <div className={`text-center transition-all duration-700 ease-custom ${
                        isActive ? 'opacity-100' : 'opacity-50'
                      }`}>
                        <div className="flex justify-center mb-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            isActive ? 'bg-sky/20' : 'bg-white/10'
                          }`}>
                            <Icon size={20} className={isActive ? 'text-sky' : 'text-white/60'} />
                          </div>
                        </div>
                        <h4 className="font-condensed text-small font-bold uppercase text-white mb-2">
                          {etapa.titulo}
                        </h4>
                        <p className="font-body text-small text-white/60">
                          {etapa.descripcion}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Nuestros Formadores - Short strip */}
        <Reveal delay={500}>
          <div className="bg-navy-800 rounded-card p-8 border border-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="font-condensed text-h3 font-bold text-white mb-2">
                  NUESTROS FORMADORES
                </h4>
                <p className="font-body text-small text-white/70 max-w-xl">
                  Directores técnicos licenciados por la FPF, capacitados en la metodología de Alianza Lima.
                </p>
              </div>
              <div className="flex gap-4">
                {/* TODO-CLIENTE: Agregar fotos reales de entrenadores */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-navy-700 border-2 border-border flex items-center justify-center text-white/40 text-small">
                      TODO
                    </div>
                    <p className="font-condensed text-eyebrow text-white/60 mt-2 uppercase">
                      Entrenador {i}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default IdentidadYRutaFormativa
