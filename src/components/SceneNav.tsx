import { useState, useEffect } from 'react'

interface SceneNavProps {
  scenes: Array<{ id: string; label: string }>
}

const SceneNav = ({ scenes }: SceneNavProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const sectionElements = scenes.map(scene => document.getElementById(scene.id))
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = scenes.findIndex(s => s.id === entry.target.id)
            if (index !== -1) setActiveIndex(index)
          }
        })
      },
      { threshold: 0.5 }
    )

    sectionElements.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => {
      sectionElements.forEach((section) => {
        if (section) observer.unobserve(section)
      })
    }
  }, [scenes])

  const scrollToScene = (index: number) => {
    const scene = document.getElementById(scenes[index].id)
    if (scene) {
      scene.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Ocultar en móvil y pantallas menores a 1280px
  if (typeof window !== 'undefined' && (window.innerWidth < 1280 || window.innerHeight < 700)) {
    return null
  }

  return (
    <>
      {/* Puntos laterales */}
      <nav 
        className="dots fixed right-[22px] top-1/2 -translate-y-1/2 z-70 grid gap-1.5 p-2.5 py-3 rounded-[99px] bg-[rgba(7,13,36,0.6)] backdrop-blur-[8px] border border-border"
        aria-label="Secciones"
      >
        {scenes.map((scene, index) => (
          <button
            key={scene.id}
            onClick={() => scrollToScene(index)}
            className={`relative w-[18px] h-[18px] rounded-full bg-transparent border-0 cursor-pointer grid place-items-center ${
              activeIndex === index ? 'on' : ''
            }`}
            aria-label={scene.label}
          >
            <span 
              className={`w-2 h-2 rounded-full transition-transform duration-300 bg-[rgba(255,255,255,0.45)] ${
                activeIndex === index ? 'bg-sky scale-160' : ''
              }`}
              style={{
                transform: activeIndex === index ? 'scale(1.6)' : 'scale(1)'
              }}
            />
            <span className="absolute right-[30px] top-1/2 -translate-y-1/2 whitespace-nowrap bg-navy-950 border border-border px-2.5 py-1 rounded-[6px] text-[12px] font-semibold opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100">
              {scene.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Contador - solo desde escena 2 en adelante */}
      {activeIndex > 0 && (
        <div 
          className="counter fixed left-[18px] bottom-[76px] z-70 font-condensed font-semibold tracking-[0.14em] text-[13px] px-2.5 py-1.5 rounded-[99px] bg-[rgba(7,13,36,0.6)] backdrop-blur-[8px] border border-border"
          aria-hidden="true"
        >
          <b className="text-sky">{String(activeIndex + 1).padStart(2, '0')}</b> / {String(scenes.length).padStart(2, '0')}
        </div>
      )}
    </>
  )
}

export default SceneNav
