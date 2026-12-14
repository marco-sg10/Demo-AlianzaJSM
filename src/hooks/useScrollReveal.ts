import { useEffect, useRef } from 'react'

export const useScrollReveal = () => {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    // Respetar prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      // Marcar todos los elementos como visibles inmediatamente
      document.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement
            
            // Stagger para hermanos
            const siblings = Array.from(element.parentElement?.children || [])
              .filter((child): child is HTMLElement => child instanceof HTMLElement && child.classList.contains('reveal'))
              .filter((child) => !child.classList.contains('is-visible'))
            
            const index = siblings.indexOf(element)
            const delay = Math.min(index * 70, 280) // Máximo 5 elementos (4 * 70ms)
            
            setTimeout(() => {
              element.classList.add('is-visible')
            }, delay)
            
            // Unobserve después de revelar
            observer.unobserve(element)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px'
      }
    )

    observerRef.current = observer

    // Función para observar todos los elementos .reveal
    const observeRevealElements = () => {
      const revealElements = document.querySelectorAll('.reveal:not(.is-visible)')
      revealElements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight) {
          element.classList.add('is-visible')
        } else {
          observer.observe(element)
        }
      })
    }

    // Observar inicialmente
    observeRevealElements()

    // Usar MutationObserver para detectar elementos agregados dinámicamente
    const mutationObserver = new MutationObserver(() => {
      observeRevealElements()
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    })

    // También observar después de un pequeño delay para asegurar que React haya renderizado
    const timeoutId = setTimeout(() => {
      observeRevealElements()
    }, 100)

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      clearTimeout(timeoutId)
    }
  }, [])

  return observerRef
}
