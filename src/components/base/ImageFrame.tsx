interface ImageFrameProps {
  src: string
  alt: string
  aspectRatio?: '16/9' | '4/3' | '1/1' | '3/2'
  objectPosition?: string
  overlay?: boolean
  className?: string
}

const ImageFrame = ({ 
  src, 
  alt, 
  aspectRatio = '16/9', 
  objectPosition = 'center',
  overlay = false,
  className = '' 
}: ImageFrameProps) => {
  const aspectClasses = {
    '16/9': 'aspect-video',
    '4/3': 'aspect-[4/3]',
    '1/1': 'aspect-square',
    '3/2': 'aspect-[3/2]',
  }

  return (
    <div className={`relative overflow-hidden rounded-card ${aspectClasses[aspectRatio]} ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={{ objectPosition }}
        loading="lazy"
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/40 to-transparent" />
      )}
    </div>
  )
}

export default ImageFrame
