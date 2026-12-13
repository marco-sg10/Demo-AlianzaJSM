import { useState } from 'react'
import { Play } from 'lucide-react'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const Experiencia = () => {
  const [isPlaying, setIsPlaying] = useState(false)

  const fotos = [
    { src: '/academia-1.jpg', alt: 'Entrenamiento en Campo La 10' },
    { src: '/academia-2.jpg', alt: 'Niños entrenando' },
    { src: '/academia-3.jpg', alt: 'Partido amistoso' },
    { src: '/academia-4.jpg', alt: 'Entrenador con jugadores' },
    { src: '/academia-5.jpg', alt: 'Celebración de gol' },
    { src: '/academia-6.jpg', alt: 'Calentamiento' },
  ]

  return (
    <section id="experiencia" className="bg-navy-950 py-section-mobile md:py-section-desktop">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>VIVE LA EXPERIENCIA</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4">
              El juego se siente
            </h2>
          </div>
        </Reveal>

        {/* Video grande con botón play elegante */}
        <Reveal delay={100}>
          <div className="relative aspect-video rounded-card overflow-hidden mb-12 border border-border">
            <img
              src="/video-thumbnail.jpg"
              alt="Video institucional Academia Alianza Lima SJM"
              className="h-full w-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-navy-950/40 hover:bg-navy-950/30 transition-colors" />
            
            {/* Botón play elegante */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/30 group-hover:bg-white group-hover:border-white transition-all duration-400">
                <Play size={32} className="text-white group-hover:text-navy-900 fill-current ml-1" />
              </div>
            </button>

            {/* TODO-CLIENTE: Integrar video real */}
            {isPlaying && (
              <div className="absolute inset-0 bg-navy-950 flex items-center justify-center">
                <p className="text-white/60">Video placeholder - TODO-CLIENTE</p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Galería mosaico */}
        <Reveal delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {fotos.map((foto, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-card ${
                  index === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <img
                  src={foto.src}
                  alt={foto.alt}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default Experiencia
