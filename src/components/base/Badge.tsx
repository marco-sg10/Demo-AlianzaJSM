interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'sky'
}

const Badge = ({ children, className = '', variant = 'default' }: BadgeProps) => {
  const variantClasses = {
    default: 'bg-navy-700 text-white',
    sky: 'bg-sky/20 text-sky',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-small font-condensed font-semibold uppercase tracking-wider ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
