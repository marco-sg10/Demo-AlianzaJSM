import { useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

const Reveal = ({ children, className = '', delay = 0 }: RevealProps) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const animationClasses = prefersReducedMotion
    ? ''
    : `transition-all duration-700 ease-custom ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`

  const style = prefersReducedMotion ? {} : { transitionDelay: `${delay}ms` }

  return (
    <div ref={ref} className={`${animationClasses} ${className}`} style={style}>
      {children}
    </div>
  )
}

export default Reveal
