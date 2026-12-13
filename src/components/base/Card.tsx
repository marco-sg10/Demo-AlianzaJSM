import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

const Card = ({ children, className = '', hover = false }: CardProps) => {
  const hoverClasses = hover 
    ? 'transition-all duration-400 ease-custom hover:scale-105 hover:shadow-lg'
    : ''

  return (
    <div className={`bg-navy-800 rounded-card p-6 border border-border ${hoverClasses} ${className}`}>
      {children}
    </div>
  )
}

export default Card
