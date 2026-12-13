interface EyebrowProps {
  children: React.ReactNode
  className?: string
  withStripe?: boolean
}

let sectionCounter = 0

const Eyebrow = ({ children, className = '', withStripe = false }: EyebrowProps) => {
  sectionCounter++
  const number = sectionCounter.toString().padStart(2, '0')

  return (
    <div className="relative">
      <p className={`font-condensed text-eyebrow font-semibold uppercase tracking-[0.2em] ${className}`}>
        {number} — {children}
      </p>
      {withStripe && (
        <div 
          className="absolute -bottom-2 left-0 w-[64px] h-[4px]"
          style={{
            background: 'linear-gradient(90deg, #1456C8 0 50%, #fff 50% 100%)',
          }}
        />
      )}
    </div>
  )
}

export default Eyebrow
