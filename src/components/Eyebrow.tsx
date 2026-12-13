interface EyebrowProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  variant?: 'dark' | 'light'
}

const Eyebrow = ({ children, className, style, variant = 'dark' }: EyebrowProps) => {
  const isLight = variant === 'light'
  return (
    <div className={`flex items-center gap-3 ${className || ''}`} style={style}>
      <span className={`w-10 h-[3px] rounded-full ${isLight ? 'bg-[#1E4FD8]' : 'bg-[#8FB0FF]'}`} />
      <span className={`font-sans text-[13px] font-bold tracking-[0.18em] uppercase ${isLight ? 'text-[#1E4FD8]' : 'text-[#8FB0FF]'}`}>
        {children}
      </span>
    </div>
  )
}

export default Eyebrow
