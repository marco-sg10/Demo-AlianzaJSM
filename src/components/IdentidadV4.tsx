import { MapPin } from 'lucide-react'
import { totalCategorias, rangoEdades, sede, identidad } from '../data/academia'
import Eyebrow from './Eyebrow'

const IdentidadV4 = () => {
  const pilares = [
    {
      numero: '01',
      titulo: 'Entrenadores con licencia FIFA',
      descripcion: 'Cuerpo técnico con licencia FIFA y aval de la FPF.'
    },
    {
      numero: '02',
      titulo: 'Campos en excelente estado',
      descripcion: 'Entrenamos en el Campo La 10, con grass sintético.'
    },
    {
      numero: '03',
      titulo: 'Evaluación médica incluida',
      descripcion: 'Electrocardiograma, chequeo general y examen de hemoglobina.'
    },
    {
      numero: '04',
      titulo: 'Trabajamos todo el año',
      descripcion: 'Clases de lunes a sábado, en tres turnos.'
    }
  ]

  const cifras = [
    { numero: totalCategorias, label: 'CATEGORÍAS' },
    { numero: rangoEdades, label: 'AÑOS DE EDAD' },
    { numero: 6, label: 'DÍAS A LA SEMANA' },
    { numero: 3, label: 'TURNOS DIARIOS' }
  ]

  return (
    <section 
      id="identidad" 
      className="scene relative bg-[#0A1230]"
      style={{
        backgroundImage: 'repeating-linear-gradient(90deg, rgba(143,176,255,.05) 0 36px, transparent 36px 72px)',
        backgroundPosition: 'right center',
        backgroundSize: '50% 100%',
        backgroundRepeat: 'no-repeat'
      }}
      data-label="Identidad"
      aria-label="Identidad"
    >
      <div className="mx-auto max-w-[1248px] px-6 py-4">
        <div className="flex flex-col" style={{ marginBlock: 'auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-[40px] items-stretch">
            {/* Columna izquierda */}
            <div className="flex flex-col gap-3 order-2 lg:order-1">
              {/* Eyebrow con barra decorativa */}
              <Eyebrow identidad-animate style={{ animationDelay: '0ms' }}>
                SOBRE NOSOTROS
              </Eyebrow>

              {/* h2 en 2 líneas */}
              <h2 className="font-display font-extrabold leading-[1.02] tracking-[0.005em] text-white uppercase text-[clamp(1.875rem,3.2vw,2.75rem)] identidad-animate" style={{ animationDelay: '70ms' }}>
                <span className="block whitespace-nowrap">SE ENTRENA EL FÚTBOL.</span>
                <span className="block text-[#8FB0FF] whitespace-nowrap">SE FORMA LA PERSONA.</span>
              </h2>

              {/* Párrafo lead */}
              <p className="font-sans text-[18px] font-normal leading-[1.65] text-[rgba(255,255,255,0.78)] max-w-[56ch] identidad-animate" style={{ animationDelay: '140ms' }}>
                Cada alumno entrena con la metodología del club, en un campo pensado para jugar.
              </p>

              {/* 4 pilares con líneas finas */}
              <div className="grid grid-cols-1 gap-0 border border-[rgba(143,176,255,0.18)] identidad-animate" style={{ animationDelay: '210ms' }}>
                {pilares.map((pilar, index) => (
                  <div 
                    key={index}
                    className="p-4 pl-5 border-b border-[rgba(143,176,255,0.18)] group hover:bg-[rgba(143,176,255,0.03)] transition-colors duration-200"
                    style={{
                      borderBottom: index < pilares.length - 1 ? '1px solid rgba(143,176,255,0.18)' : 'none'
                    }}
                  >
                    <span className="font-display font-bold text-[24px] text-[#8FB0FF] opacity-90 group-hover:text-white group-hover:opacity-100 transition-colors duration-200">
                      {pilar.numero}
                    </span>
                    <h3 className="font-sans text-[16px] font-bold text-white mt-1 group-hover:text-[#BFD3FF] transition-colors duration-200">
                      {pilar.titulo}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.4] text-[rgba(255,255,255,0.7)] mt-1 line-clamp-2">
                      {pilar.descripcion}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA de texto */}
              <a 
                href="#categorias" 
                className="font-sans text-[16px] font-semibold text-[#8FB0FF] hover:text-[#BFD3FF] underline decoration-1 underline-offset-4 hover:underline-offset-2 transition-all duration-200 inline-block identidad-animate"
                style={{ animationDelay: '280ms' }}
              >
                Encuentra la categoría de tu hijo →
              </a>
            </div>

            {/* Columna derecha - imagen */}
            <div className="relative h-full min-h-[350px] rounded-[24px] overflow-hidden identidad-image-animate order-1 lg:order-2" style={{
              border: '1px solid transparent',
              background: 'linear-gradient(155deg, rgba(20,33,86,.82) 0%, rgba(9,15,44,.88) 100%) padding-box, linear-gradient(145deg, rgba(143,176,255,.55) 0%, rgba(143,176,255,.14) 40%, rgba(255,255,255,.05) 100%) border-box',
              boxShadow: '0 32px 64px -32px rgba(0,0,0,.7)'
            }}>
              {/* Marco desfasado detrás */}
              <div 
                className="absolute inset-0 border border-[rgba(143,176,255,0.25)] rounded-[24px] z-[-1]"
                style={{ transform: 'translate(16px, 16px)' }}
              />
              
              {/* Imagen */}
              <img 
                src="/futbol_alianza.jpg"
                alt="Entrenamiento en el Campo La 10"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              
              {/* Overlay degradado inferior */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, rgba(7,12,36,0.75) 0%, rgba(7,12,36,0) 55%)'
                }}
              />

              {/* Etiqueta flotante */}
              <div className="absolute left-6 bottom-6 z-10 bg-[rgba(7,12,36,0.72)] backdrop-blur-[12px] border border-[rgba(143,176,255,0.3)] rounded-[14px] p-[14px_18px]">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#8FB0FF]" />
                  <span className="font-sans font-bold text-[16px] text-white">{sede.nombre}</span>
                </div>
                <p className="font-sans text-[13px] text-[rgba(255,255,255,0.72)] mt-1">
                  {sede.direccion}, {sede.distrito}
                </p>
              </div>

              {/* Sello temporada */}
              <div className="absolute right-6 top-6 z-10 bg-[rgba(7,12,36,0.72)] backdrop-blur-[12px] border border-[rgba(143,176,255,0.3)] rounded-[99px] px-4 py-2">
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-white uppercase">
                  {identidad.temporada}
                </span>
              </div>
            </div>
          </div>

          {/* Banda de cifras reales */}
          <div 
            className="mt-6 pt-4 border-t border-[rgba(143,176,255,0.18)]"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[rgba(143,176,255,0.18)]">
              {cifras.map((cifra, index) => (
                <div 
                  key={index}
                  className="px-3 py-2"
                >
                  <p className="font-display font-bold text-[clamp(1.75rem,2.5vw,2.25rem)] leading-none text-white">
                    {cifra.numero}
                  </p>
                  <span className="font-sans text-[11px] font-bold tracking-[0.12em] uppercase text-[#BFD3FF] mt-0.5 block">
                    {cifra.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IdentidadV4
