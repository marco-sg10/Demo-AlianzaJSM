import { motion } from 'framer-motion'
import AcademyVideo from './AcademyVideo'
import AcademyPhotoCarousel from './AcademyPhotoCarousel'

interface Photo {
  id: number
  src: string
  alt: string
  title?: string
}

interface AcademyExperienceProps {
  videoUrl?: string
  thumbnailUrl?: string
  photos?: Photo[]
}

const AcademyExperience = ({
  videoUrl,
  thumbnailUrl,
  photos
}: AcademyExperienceProps) => {
  return (
    <section id="experiencia" className="bg-[#F5F7FA] py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#064EAE] mb-4">
            05 / VIVE LA EXPERIENCIA
          </p>
          <h2 className="font-condensed text-[36px] font-bold text-[#082B63] md:text-[52px] lg:text-[64px]">
            Vive la experiencia Alianza
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl leading-relaxed">
            Más que fútbol, una experiencia de formación, disciplina y pasión blanquiazul.
          </p>
        </motion.div>

        {/* Video */}
        <AcademyVideo
          videoUrl={videoUrl}
          thumbnailUrl={thumbnailUrl}
          title="Video Institucional Academia Alianza SJM"
        />

        {/* Photo Carousel */}
        <AcademyPhotoCarousel photos={photos} />
      </div>
    </section>
  )
}

export default AcademyExperience
