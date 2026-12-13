import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

interface AcademyVideoProps {
  videoUrl?: string
  thumbnailUrl?: string
  title?: string
}

const AcademyVideo = ({
  videoUrl = '',
  thumbnailUrl = '/hero-sede.jpg',
  title = 'Video Institucional Academia Alianza SJM'
}: AcademyVideoProps) => {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-16 w-full max-w-4xl"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-3xl shadow-2xl">
        {isPlaying && videoUrl ? (
          <video
            className="h-full w-full object-cover"
            controls
            autoPlay
            onPause={() => setIsPlaying(false)}
          >
            <source src={videoUrl} type="video/mp4" />
            Tu navegador no soporta videos.
          </video>
        ) : (
          <>
            <img
              src={thumbnailUrl}
              alt={title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#082B63]/60 to-transparent" />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(true)}
              className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-2xl transition-all hover:bg-white"
              aria-label="Reproducir video"
            >
              <Play size={32} className="ml-1 text-[#064EAE]" fill="currentColor" />
            </motion.button>
          </>
        )}
      </div>
    </motion.div>
  )
}

export default AcademyVideo
