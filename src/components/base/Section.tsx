import type { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  tone?: 'dark' | 'darker' | 'light'
  eyebrow?: string
  title?: string
  subtitle?: string
  className?: string
}

const Section = ({ 
  children, 
  tone = 'dark', 
  eyebrow, 
  title, 
  subtitle,
  className = '' 
}: SectionProps) => {
  const toneClasses = {
    dark: 'bg-navy-900',
    darker: 'bg-navy-950',
    light: 'bg-ivory',
  }

  return (
    <section className={`py-section-mobile md:py-section-desktop ${toneClasses[tone]} ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className="mb-12 text-center">
          {eyebrow && (
            <p className="font-condensed text-eyebrow font-semibold uppercase tracking-[0.2em] text-sky mb-4">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="font-display text-h2 font-bold uppercase text-white mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="font-body text-body text-white/70 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

export default Section
