import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { noticias } from '../data/noticias'
import type { Noticia } from '../data/noticias'
import Reveal from './base/Reveal'
import Eyebrow from './base/Eyebrow'

const Noticias = () => {
  const [abierta, setAbierta] = useState<Noticia | null>(null)
  
  // Solo mostrar las 3 más recientes
  const noticiasRecientes = noticias.slice(0, 3)

  useEffect(() => {
    if (!abierta) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAbierta(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [abierta])

  return (
    <section id="noticias" className="bg-navy-950 py-section-mobile md:py-section-desktop">
      <div className="mx-auto max-w-[1320px] px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <Eyebrow>NOTICIAS</Eyebrow>
            <h2 className="font-display text-display-lg font-bold uppercase text-white mt-4 mb-4">
              Últimas publicaciones
            </h2>
            <p className="font-body text-body text-white/70 max-w-2xl mx-auto">
              Lo que la academia está comunicando ahora: matrícula de verano 2027 y horarios por categoría.
            </p>
          </div>
        </Reveal>

        {/* Grid de 3 tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {noticiasRecientes.map((noticia, index) => (
            <Reveal key={noticia.id} delay={index * 100}>
              <article className="flex flex-col overflow-hidden rounded-card bg-navy-800 border border-border hover:border-sky/50 transition-colors">
                <button
                  type="button"
                  onClick={() => setAbierta(noticia)}
                  className="block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
                >
                  <img
                    src={noticia.imagen}
                    alt={`Imagen de ${noticia.titulo}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="rounded-full bg-sky/20 px-3 py-1 text-eyebrow font-semibold uppercase text-sky">
                        {noticia.etiqueta}
                      </span>
                      <span className="text-small text-white/60">{noticia.fecha}</span>
                    </div>
                    <h3 className="mb-2 font-condensed text-h3 font-bold text-white">{noticia.titulo}</h3>
                    <p className="text-small text-white/70">{noticia.resumen}</p>
                    <span className="mt-4 inline-block font-condensed text-small font-semibold uppercase text-sky">
                      Ver publicación
                    </span>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Enlace "Ver todas" - TODO-CLIENTE: Solo si existe esa página */}
        {/* <Reveal delay={300}>
          <div className="mt-12 text-center">
            <a href="/noticias" className="inline-flex items-center gap-2 text-sky hover:text-white font-condensed text-small font-semibold uppercase transition-colors">
              Ver todas las noticias
              <X size={16} className="rotate-45" />
            </a>
          </div>
        </Reveal> */}
      </div>

      {/* Modal para imagen completa */}
      {abierta && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={abierta.titulo}
          onClick={() => setAbierta(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-2xl overflow-auto rounded-card bg-navy-800 border border-border"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAbierta(null)}
              className="absolute right-4 top-4 rounded-full bg-navy-900 p-2 text-white border border-border hover:bg-navy-700 transition-colors"
              aria-label="Cerrar publicación"
            >
              <X size={20} />
            </button>
            <img src={abierta.imagen} alt={abierta.titulo} className="w-full" />
            <div className="p-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="rounded-full bg-sky/20 px-3 py-1 text-eyebrow font-semibold uppercase text-sky">
                  {abierta.etiqueta}
                </span>
                <span className="text-small text-white/60">{abierta.fecha}</span>
              </div>
              <h3 className="font-condensed text-h2 font-bold text-white">{abierta.titulo}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Noticias
