interface ContainerProps {
  children: React.ReactNode
  className?: string
}

const Container = ({ children, className = '' }: ContainerProps) => {
  return (
    <div className={`mx-auto max-w-[1320px] px-8 ${className}`}>
      {children}
    </div>
  )
}

export default Container
