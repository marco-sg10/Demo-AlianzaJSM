import { useEffect, useRef, useState, useCallback } from 'react'

interface ScenePagerOptions {
  onSceneChange?: (index: number) => void
}

export const useScenePager = ({ onSceneChange }: ScenePagerOptions = {}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scenesRef = useRef<HTMLElement[]>([])
  const flowTopRef = useRef(0)
  const isAnimatingRef = useRef(false)
  const lastWheelTimeRef = useRef(0)
  const lastWheelDeltaRef = useRef(0)
  const scrollTimeoutRef = useRef<number | null>(null)
  const animationFrameRef = useRef<number | null>(null)

  // Detección del modo escritorio
  const isDesktopMode = useCallback(() => {
    return (
      window.matchMedia('(hover: hover)').matches &&
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(min-width: 1024px)').matches &&
      window.matchMedia('(min-height: 620px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }, [])

  // easeInOutCubic
  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  }

  // Animación de scroll
  const scrollToScene = useCallback((targetIndex: number, duration: number = 720) => {
    if (isAnimatingRef.current) return
    
    const scenes = scenesRef.current
    if (targetIndex < 0 || targetIndex >= scenes.length) return
    
    const targetY = scenes[targetIndex].offsetTop
    const startY = window.scrollY
    const distance = targetY - startY
    const startTime = performance.now()
    
    isAnimatingRef.current = true
    document.documentElement.classList.add('paging')
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeInOutCubic(progress)
      
      window.scrollTo(0, startY + distance * eased)
      
      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate)
      } else {
        isAnimatingRef.current = false
        document.documentElement.classList.remove('paging')
        setCurrentIndex(targetIndex)
        onSceneChange?.(targetIndex)
      }
    }
    
    animationFrameRef.current = requestAnimationFrame(animate)
  }, [onSceneChange])

  // Wheel listener
  const handleWheel = useCallback((e: WheelEvent) => {
    if (!isDesktopMode() || isAnimatingRef.current) return
    
    // Ignorar si el evento viene de un elemento scrolleable
    const target = e.target as HTMLElement
    const isScrollable = target.closest('[data-scrollable="true"]') || 
                         target.closest('input, textarea, select') ||
                         target.closest('iframe')
    
    if (isScrollable) return
    
    // Ignorar ruido del trackpad
    if (Math.abs(e.deltaY) < 4) return
    
    e.preventDefault()
    
    const direction = e.deltaY > 0 ? 1 : -1
    const scenes = scenesRef.current
    const flowTop = flowTopRef.current
    
    // Verificar si estamos en la zona de flujo
    const currentScroll = window.scrollY
    if (currentScroll > flowTop && direction === -1) {
      // Volver a la última escena
      scrollToScene(scenes.length - 1)
      return
    }
    
    if (currentScroll >= flowTop && direction === 1) {
      // Ya estamos en flujo, no interceptar
      return
    }
    
    const newIndex = currentIndex + direction
    
    if (newIndex >= 0 && newIndex < scenes.length) {
      scrollToScene(newIndex)
    } else if (newIndex >= scenes.length) {
      // Ir a la zona de flujo
      window.scrollTo({ top: flowTop, behavior: 'smooth' })
    }
    
    // Bloquear por 120ms para evitar encadenado con inercia
    lastWheelTimeRef.current = Date.now()
    lastWheelDeltaRef.current = Math.abs(e.deltaY)
  }, [currentIndex, isDesktopMode, scrollToScene])

  // Keyboard listener
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isDesktopMode() || isAnimatingRef.current) return
    
    // Ignorar si el foco está en un input/textarea/select
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || 
        target.tagName === 'SELECT' || target.isContentEditable) {
      return
    }
    
    let direction: number | null = null
    
    switch (e.key) {
      case 'PageDown':
      case 'ArrowDown':
      case ' ':
        direction = 1
        break
      case 'PageUp':
      case 'ArrowUp':
        direction = -1
        break
      case 'Home':
        scrollToScene(0)
        return
      case 'End':
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
        return
      default:
        return
    }
    
    if (direction !== null) {
      e.preventDefault()
      const newIndex = currentIndex + direction
      const scenes = scenesRef.current
      
      if (newIndex >= 0 && newIndex < scenes.length) {
        scrollToScene(newIndex)
      }
    }
  }, [currentIndex, isDesktopMode, scrollToScene])

  // Scroll listener para detectar scroll manual
  const handleScroll = useCallback(() => {
    if (isAnimatingRef.current) return
    
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }
    
    scrollTimeoutRef.current = setTimeout(() => {
      const currentScroll = window.scrollY
      const scenes = scenesRef.current
      const flowTop = flowTopRef.current
      
      // Si estamos en zona de flujo, no hacer nada
      if (currentScroll > flowTop) return
      
      // Encontrar la escena más cercana
      let closestIndex = 0
      let closestDistance = Infinity
      
      scenes.forEach((scene, index) => {
        const distance = Math.abs(scene.offsetTop - currentScroll)
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })
      
      if (closestIndex !== currentIndex) {
        setCurrentIndex(closestIndex)
        onSceneChange?.(closestIndex)
      }
    }, 140)
  }, [currentIndex, onSceneChange])

  // Inicialización
  useEffect(() => {
    if (!isDesktopMode()) return
    
    // Obtener escenas
    scenesRef.current = Array.from(document.querySelectorAll('[data-scene]')) as HTMLElement[]
    
    // Calcular flowTop (inicio de la zona de flujo)
    const flowZone = document.querySelector('[data-flow-zone]')
    if (flowZone) {
      flowTopRef.current = flowZone.getBoundingClientRect().top + window.scrollY
    }
    
    // Agregar listeners
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleScroll)
      
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      
      document.documentElement.classList.remove('paging')
    }
  }, [isDesktopMode, handleWheel, handleKeyDown, handleScroll])

  // Resize listener
  useEffect(() => {
    const handleResize = () => {
      if (!isDesktopMode()) {
        // Salir del modo paginado
        document.documentElement.classList.remove('paging')
        return
      }
      
      // Recalcular posiciones
      scenesRef.current = Array.from(document.querySelectorAll('[data-scene]')) as HTMLElement[]
      
      const flowZone = document.querySelector('[data-flow-zone]')
      if (flowZone) {
        flowTopRef.current = flowZone.getBoundingClientRect().top + window.scrollY
      }
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isDesktopMode])

  // Método público para ir a una escena específica
  const goTo = useCallback((index: number) => {
    if (isDesktopMode()) {
      scrollToScene(index, 900)
    } else {
      const scenes = scenesRef.current
      if (scenes[index]) {
        scenes[index].scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [isDesktopMode, scrollToScene])

  return { currentIndex, goTo }
}
