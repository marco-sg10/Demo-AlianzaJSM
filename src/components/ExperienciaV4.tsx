import { useState, useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'
import Eyebrow from './Eyebrow'
import SectionTitle from './SectionTitle'
import SectionContainer from './SectionContainer'
import { galeria } from '../data/galeria'

const ExperienciaV4 = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const openLightbox = (index: number) => {
    setCurrentImage(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
  }

  const goToPrevious = () => {
    setCurrentImage((prev) => (prev === 0 ? galeria.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentImage((prev) => (prev === galeria.length - 1 ? 0 : prev + 1))
  }

  // Atrapa el foco en el lightbox
  useEffect(() => {
    if (lightboxOpen && closeButtonRef.current) {
      closeButtonRef.current.focus()
    }
  }, [lightboxOpen])

  // Manejo de teclas
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'ArrowRight') goToNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen])

  const whatsappLink = 'https://wa.me/51946171857?text=Hola%2C%20quiero%20agendar%20una%20clase%20de%20prueba'

  return (
    <section 
      id="experiencia" 
      className="scene relative bg-[#0A1230]"
      data-label="Experiencia"
      aria-label="Vive la academia"
      style={{
        backgroundImage: 'radial-gradient(60% 50% at 80% 40%, rgba(30,79,216,0.18), transparent 70%)'
      }}
    >
      <SectionContainer className="py-12">
        <div className="flex flex-col" style={{ minHeight: 'calc(100svh - 80px)', marginBlock: 'auto', gap: '40px' }}>
          {/* Bloque A - Cabecera */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-[64px] items-end">
            {/* Izquierda */}
            <div className="reveal">
              <Eyebrow>
                VIVE LA ACADEMIA
              </Eyebrow>
              <SectionTitle className="mt-4">
                <span className="block whitespace-nowrap">MIRA CÓMO SE</span>
                <span className="block text-[#8FB0FF] whitespace-nowrap">ENTRENA EN SJM</span>
              </SectionTitle>
            </div>

            {/* Derecha */}
            <div className="reveal">
              <p className="font-sans text-[18px] font-normal leading-[1.65] text-[rgba(255,255,255,0.78)] max-w-[46ch]">
                Entrenamientos, partidos y el ambiente del campo. Conoce nuestra metodología antes de venir.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] bg-[rgba(143,176,255,0.1)] border border-[rgba(143,176,255,0.3)] text-[#BFD3FF] rounded-[999px] px-3.5 py-2">
                  CAMPO LA 10
                </span>
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] bg-[rgba(143,176,255,0.1)] border border-[rgba(143,176,255,0.3)] text-[#BFD3FF] rounded-[999px] px-3.5 py-2">
                  GRASS SINTÉTICO
                </span>
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] bg-[rgba(143,176,255,0.1)] border border-[rgba(143,176,255,0.3)] text-[#BFD3FF] rounded-[999px] px-3.5 py-2">
                  LUNES A SÁBADO
                </span>
              </div>
            </div>
          </div>

          {/* Bloque B - Galería Bento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 gap-3 lg:gap-4" style={{ minHeight: '380px' }}>
            {galeria.map((foto, index) => {
              const isFeatured = index === 0
              const colSpan = isFeatured ? 'col-span-1 sm:col-span-2 lg:col-span-6' : 
                              index === 1 ? 'col-span-1 sm:col-span-2 lg:col-span-6' :
                              index === 2 ? 'col-span-1 sm:col-span-1 lg:col-span-3' : 'col-span-1 sm:col-span-1 lg:col-span-3'
              const rowSpan = isFeatured ? 'row-span-1 lg:row-span-2' : 'row-span-1'
              const aspectRatio = isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'
              
              return (
                <button
                  key={index}
                  onClick={() => openLightbox(index)}
                  aria-label={`Ampliar foto: ${foto.titulo}`}
                  className={`relative rounded-[20px] overflow-hidden group cursor-pointer transition-transform duration-600 hover:scale-[1.02] experiencia-tile-animate ${colSpan} ${rowSpan} ${aspectRatio}`}
                  style={{
                    border: '1px solid transparent',
                    background: 'linear-gradient(145deg, rgba(143,176,255,0.55), rgba(143,176,255,0.12) 45%, rgba(255,255,255,0.05)) padding-box',
                    boxShadow: '0 24px 48px -24px rgba(0,0,0,0.65)',
                    animationDelay: `${index * 90}ms`
                  }}
                >
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                    style={{ objectPosition: 'center 30%' }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement?.classList.add('image-error')
                    }}
                  />
                  
                  {/* Placeholder degradado para error */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[rgba(143,176,255,0.1)] to-[rgba(7,12,36,0.3)] flex items-center justify-center image-error hidden">
                    <ImageIcon size={48} className="text-[rgba(143,176,255,0.3)]" />
                  </div>

                  {/* Overlay inferior */}
                  <div className="absolute inset-0 pointer-events-none" style={{ 
                    background: 'linear-gradient(180deg, transparent 45%, rgba(7,12,36,0.82) 100%)' 
                  }} />

                  {/* Etiqueta de vidrio */}
                  <div className="absolute bottom-4 left-4 bg-[rgba(7,12,36,0.62)] backdrop-blur-[12px] border border-[rgba(143,176,255,0.3)] rounded-[12px] p-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center gap-2">
                      <ImageIcon size={16} className="text-[#BFD3FF]" />
                      <div>
                        <p className="font-sans text-[15px] sm:text-[14px] font-bold text-white">{foto.titulo}</p>
                        <p className="font-sans text-[12px] text-[rgba(255,255,255,0.75)]">{foto.categoria}</p>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Bloque C - Barra inferior */}
          <div className="border-t border-[rgba(143,176,255,0.18)] pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="font-sans text-[16px] text-[rgba(255,255,255,0.78)]">
              ¿Quieres verlo en persona? Agenda una clase de prueba en la categoría de tu hijo.
            </p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-[10px] h-[56px] px-[28px] rounded-[12px] whitespace-nowrap bg-[#8FB0FF] text-[#070C24] font-semibold hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px]"
            >
              Agenda una clase de prueba
            </a>
          </div>
        </div>
      </SectionContainer>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ 
            background: 'rgba(4,8,24,0.92)',
            backdropFilter: 'blur(8px)'
          }}
          onClick={closeLightbox}
        >
          <div 
            className="relative max-w-[90vw] max-h-[80vh] rounded-[16px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galeria[currentImage].src}
              alt={galeria[currentImage].alt}
              className="max-w-full max-h-[80vh] object-contain"
            />
            
            {/* Botón cerrar */}
            <button
              ref={closeButtonRef}
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-11 h-11 bg-[rgba(7,12,36,0.6)] backdrop-blur-[8px] border border-[rgba(255,255,255,0.2)] rounded-full flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>

            {/* Botón anterior */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[rgba(7,12,36,0.6)] backdrop-blur-[8px] border border-[rgba(255,255,255,0.2)] rounded-full flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Botón siguiente */}
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[rgba(7,12,36,0.6)] backdrop-blur-[8px] border border-[rgba(255,255,255,0.2)] rounded-full flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
              aria-label="Siguiente"
            >
              <ChevronRight size={20} />
            </button>

            {/* Pie con título y contador */}
            <div className="absolute bottom-4 left-4 right-4 bg-[rgba(7,12,36,0.8)] backdrop-blur-[8px] rounded-[12px] p-3 flex justify-between items-center">
              <div>
                <p className="font-sans text-[15px] font-bold text-white">{galeria[currentImage].titulo}</p>
                <p className="font-sans text-[12px] text-[rgba(255,255,255,0.75)]">{galeria[currentImage].categoria}</p>
              </div>
              <span className="font-sans text-[14px] text-[rgba(255,255,255,0.7)]">
                {currentImage + 1} / {galeria.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ExperienciaV4
