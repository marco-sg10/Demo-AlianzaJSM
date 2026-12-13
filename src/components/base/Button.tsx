import { ArrowRight } from 'lucide-react'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  onClick?: () => void
  className?: string
}

const Button = ({ 
  children, 
  variant = 'primary', 
  href, 
  onClick,
  className = '' 
}: ButtonProps) => {
  const baseClasses = 'inline-flex items-center gap-2 rounded-base px-6 py-3 font-body text-body font-semibold transition-all duration-400 ease-custom'
  
  const variantClasses = {
    primary: 'bg-white text-navy-900 hover:bg-white/90 hover:scale-105 hover:shadow-lg',
    secondary: 'border-2 border-white text-white hover:bg-white hover:text-navy-900',
    ghost: 'text-white hover:text-sky group',
  }

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  const content = (
    <>
      {children}
      {variant === 'ghost' && (
        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-400" />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  )
}

export default Button
