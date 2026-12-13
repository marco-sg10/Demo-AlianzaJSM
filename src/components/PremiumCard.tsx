import { type ReactNode } from 'react'

interface PremiumCardProps {
  children: ReactNode
  variant?: 'glass' | 'solid' | 'navy'
  hoverable?: boolean
  className?: string
  onClick?: () => void
  href?: string
}

const PremiumCard = ({ 
  children, 
  variant = 'glass', 
  hoverable = false,
  className = '',
  onClick,
  href
}: PremiumCardProps) => {
  const baseClasses = 'rounded-[20px] p-4 border transition-all duration-200 min-w-0'
  
  const variantClasses = {
    glass: 'bg-[rgba(10,18,48,0.82)] border-[rgba(255,255,255,0.12)] backdrop-blur-[18px]',
    solid: 'bg-navy-950 border-border',
    navy: 'bg-navy-900 border-border'
  }
  
  const hoverClasses = hoverable 
    ? 'hover:bg-[rgba(10,18,48,0.92)] hover:border-[rgba(255,255,255,0.2)] cursor-pointer'
    : ''
  
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`
  
  if (href) {
    return (
      <a href={href} className={combinedClasses} onClick={onClick}>
        {children}
      </a>
    )
  }
  
  return (
    <div className={combinedClasses} onClick={onClick}>
      {children}
    </div>
  )
}

export default PremiumCard
