interface SectionContainerProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

const SectionContainer = ({ children, className, style }: SectionContainerProps) => {
  return (
    <div className={`mx-auto w-full max-w-[1248px] px-6 ${className || ''}`} style={style}>
      {children}
    </div>
  )
}

export default SectionContainer
