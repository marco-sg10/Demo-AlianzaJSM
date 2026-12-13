interface SectionTitleProps {
  children: React.ReactNode
  className?: string
}

const SectionTitle = ({ children, className }: SectionTitleProps) => {
  return (
    <h2 className={`font-display font-extrabold leading-[1.02] tracking-[0.005em] text-white uppercase text-[clamp(1.875rem,3.2vw,2.75rem)] ${className || ''}`}>
      {children}
    </h2>
  )
}

export default SectionTitle
