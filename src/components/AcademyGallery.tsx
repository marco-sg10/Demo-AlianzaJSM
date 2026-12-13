import { useState } from 'react'
import { motion } from 'framer-motion'
import GalleryLightbox from './GalleryLightbox'

interface GalleryImage {
  src: string
  alt: string
  size: 'large' | 'medium' | 'small'
}

interface AcademyGalleryProps {
  images?: GalleryImage[]
}

const AcademyGallery = ({
  images = [
    { src: '/hero-sede.jpg', alt: 'Entrenamiento en la sede', size: 'large' },
    { src: '/hero-sede.jpg', alt: 'Profesores dirigiendo práctica', size: 'medium' },
    { src: '/hero-sede.jpg', alt: 'Ejercicios técnicos', size: 'small' },
    { src: '/hero-sede.jpg', alt: 'Partidos y encuentros', size: 'medium' },
    { src: '/hero-sede.jpg', alt: 'Actividades grupales', size: 'large' },
    { src: '/hero-sede.jpg', alt: 'Experiencias de la academia', size: 'small' },
    { src: '/hero-sede.jpg', alt: 'Formación integral', size: 'medium' },
    { src: '/hero-sede.jpg', alt: 'Disciplina y pasión', size: 'medium' },
  ]
}: AcademyGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handleNext = () => {
    if (selectedIndex === null) return
    setSelectedIndex((selectedIndex + 1) % images.length)
  }

  const handlePrevious = () => {
    if (selectedIndex === null) return
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
  }

  const handleClose = () => setSelectedIndex(null)

  const sizeClasses = {
    large: 'md:col-span-2 md:row-span-2',
    medium: 'md:col-span-1 md:row-span-1',
    small: 'md:col-span-1 md:row-span-1',
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-4"
      >
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedIndex(index)}
            className={`relative cursor-pointer overflow-hidden rounded-2xl shadow-lg ${sizeClasses[image.size]}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute bottom-4 left-4 right-4 text-white opacity-0 transition-opacity duration-300"
            >
              <p className="text-sm font-medium">{image.alt}</p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {selectedIndex !== null && (
        <GalleryLightbox
          images={images.map(img => img.src)}
          currentIndex={selectedIndex}
          onClose={handleClose}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}
    </>
  )
}

export default AcademyGallery
