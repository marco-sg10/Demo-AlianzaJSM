import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Download, Maximize2 } from 'lucide-react'

interface Photo {
  id: number
  src: string
  alt: string
  title?: string
}

interface AcademyPhotoCarouselProps {
  photos?: Photo[]
}

const AcademyPhotoCarousel = ({
  photos = [
    { id: 1, src: '/hero-sede.jpg', alt: 'Entrenamiento en la sede', title: 'Entrenamiento' },
    { id: 2, src: '/hero-sede.jpg', alt: 'Profesores dirigiendo práctica', title: 'Profesores' },
    { id: 3, src: '/hero-sede.jpg', alt: 'Ejercicios técnicos', title: 'Técnica' },
    { id: 4, src: '/hero-sede.jpg', alt: 'Partidos y encuentros', title: 'Partidos' },
    { id: 5, src: '/hero-sede.jpg', alt: 'Actividades grupales', title: 'Grupos' },
    { id: 6, src: '/hero-sede.jpg', alt: 'Experiencias de la academia', title: 'Experiencia' },
    { id: 7, src: '/hero-sede.jpg', alt: 'Formación integral', title: 'Formación' },
    { id: 8, src: '/hero-sede.jpg', alt: 'Disciplina y pasión', title: 'Pasión' },
    { id: 9, src: '/hero-sede.jpg', alt: 'Valores blanquiazules', title: 'Valores' },
    { id: 10, src: '/hero-sede.jpg', alt: 'Futuro brillante', title: 'Futuro' },
  ]
}: AcademyPhotoCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const handlePrevious = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % photos.length)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = photos[currentIndex].src
    link.download = `alianza-sjm-${photos[currentIndex].id}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX
    handleSwipe()
  }

  const handleSwipe = () => {
    const diff = touchStartX.current - touchEndX.current
    if (diff > 50) handleNext()
    if (diff < -50) handlePrevious()
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevious()
    if (e.key === 'ArrowRight') handleNext()
    if (e.key === 'Escape') setIsLightboxOpen(false)
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.8,
    }),
  }

  const getPreviousIndex = () => (currentIndex - 1 + photos.length) % photos.length
  const getNextIndex = () => (currentIndex + 1) % photos.length

  return (
    <div className="relative w-full bg-white">
      {/* Carousel Container */}
      <div className="relative mx-auto w-full max-w-[95%] md:max-w-[90%]">
        {/* Main Image */}
        <div
          ref={containerRef}
          className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-3xl shadow-2xl"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
              }}
              className="absolute inset-0"
            >
              <img
                src={photos[currentIndex].src}
                alt={photos[currentIndex].alt}
                className="h-full w-full object-cover cursor-pointer"
                onClick={() => setIsLightboxOpen(true)}
              />
            </motion.div>
          </AnimatePresence>

          {/* Previous Image (peek) */}
          <div className="absolute left-0 top-0 h-full w-1/6 opacity-40 pointer-events-none hidden md:block">
            <img
              src={photos[getPreviousIndex()].src}
              alt=""
              role="presentation"
              className="h-full w-full object-cover scale-110 origin-left"
            />
          </div>

          {/* Next Image (peek) */}
          <div className="absolute right-0 top-0 h-full w-1/6 opacity-40 pointer-events-none hidden md:block">
            <img
              src={photos[getNextIndex()].src}
              role="presentation"
              alt=""
              className="h-full w-full object-cover scale-110 origin-right"
            />
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-lg text-[#082B63] hover:bg-white transition-all hover:scale-110 md:left-8"
            aria-label="Anterior"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-lg text-[#082B63] hover:bg-white transition-all hover:scale-110 md:right-8"
            aria-label="Siguiente"
          >
            <ChevronRight size={28} />
          </button>

          {/* Expand Button */}
          <button
            onClick={() => setIsLightboxOpen(true)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-lg text-[#082B63] hover:bg-white transition-all hover:scale-110"
            aria-label="Ampliar"
          >
            <Maximize2 size={20} />
          </button>
        </div>

        {/* Info Bar */}
        <div className="mt-6 flex items-center justify-between px-4 md:px-8">
          {/* Counter */}
          <div className="flex items-baseline gap-2">
            <span className="font-condensed text-4xl font-bold text-[#082B63] md:text-5xl">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-lg text-gray-500 md:text-xl">
              de {photos.length}
            </span>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className="flex items-center gap-3 rounded-full bg-[#064EAE] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#082B63] hover:shadow-lg md:px-8 md:py-4 md:text-base"
          >
            <Download size={20} />
            <span className="hidden sm:inline">DESCARGAR IMAGEN</span>
            <span className="sm:hidden">DESCARGAR</span>
          </button>
        </div>

        {/* Indicators */}
        <div className="mt-4 flex justify-center gap-2">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1)
                setCurrentIndex(index)
              }}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-[#064EAE]'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Ir a foto ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={photos[currentIndex].src}
              alt={photos[currentIndex].alt}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Cerrar"
            >
              <ChevronRight size={24} className="rotate-90" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AcademyPhotoCarousel
