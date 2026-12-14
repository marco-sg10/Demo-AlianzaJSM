import { useState, useEffect } from 'react'
import { ArrowRight, Check, Heart, Activity, ClipboardCheck, Droplet, IdCard, Camera, Calendar } from 'lucide-react'
import { matricula } from '../data/academia'
import { trackCTAClick } from '../hooks/useAnalytics'
import SectionContainer from './SectionContainer'

const MatriculaV4 = () => {
  const [animatedPrice, setAnimatedPrice] = useState(0)
  const whatsappLink = 'https://wa.me/51946171857?text=Hola%2C%20quiero%20inscribir%20a%20mi%20hijo'

  const handleCTAClick = () => {
    trackCTAClick('inscribete', 'matricula')
  }

  // Animación del precio
  useEffect(() => {
    const duration = 900
    const start = 0
    const end = matricula.costo
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setAnimatedPrice(Math.floor(start + (end - start) * easeOutQuart))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [])

  return (
    <section 
      id="matricula" 
      className="scene relative"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--text)'
      }}
      data-label="Matrícula"
      aria-label="Matrícula verano 2027"
    >

      <SectionContainer className="py-10">
        <div className="flex flex-col" style={{ minHeight: 'calc(100svh - 80px)', marginBlock: 'auto', gap: 'clamp(32px,4vh,48px)' }}>
          {/* Cabecera - fila única */}
          <div className="flex flex-col sm:flex-row justify-between items-end gap-6">
            <div className="reveal">
              <span className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase block mb-4" style={{ color: 'var(--text-muted)' }}>
                MATRÍCULA VERANO 2027
              </span>
              <h2 className="font-display font-extrabold leading-[1.02] tracking-[0.005em] uppercase" style={{ fontSize: 'clamp(2rem,3.5vw,3rem)' }}>
                <span className="block whitespace-nowrap" style={{ color: 'var(--text)' }}>TODO LISTO PARA EL </span>
                <span className="block whitespace-nowrap" style={{ color: 'var(--accent)' }}>PRIMER DÍA</span>
              </h2>
            </div>
            <p className="font-sans text-[14px] text-right reveal" style={{ color: 'var(--text-muted)' }}>
              El uniforme mostrado es imagen referencial.
            </p>
          </div>

          {/* Tablero de 3 columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr_1fr] gap-6 items-stretch reveal" style={{ flex: 1, minHeight: 0 }}>
            {/* Columna 1 - Tarjeta de precio */}
            <div 
              className="rounded-[12px] p-7 flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-150"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line)',
                boxShadow: '0 20px 50px -20px rgba(0,0,0,.55)',
                animationDelay: '0ms'
              }}
            >
              {/* Etiqueta */}
              <span className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase block" style={{ color: 'var(--text-muted)' }}>
                COSTO DE MATRÍCULA
              </span>

              {/* Precio */}
              <div className="mt-4">
                <span className="font-display font-extrabold leading-[0.9]" style={{ fontSize: 'clamp(4rem,6vw,5.5rem)', color: 'var(--text)' }}>
                  S/ {animatedPrice}
                  <span style={{ fontSize: '40%', color: 'var(--text-muted)' }}>.00</span>
                </span>
              </div>

              {/* Incluye */}
              <p className="font-sans text-[16px] mt-2" style={{ color: 'var(--text-muted)' }}>
                Incluye primer mes y uniforme completo
              </p>

              {/* Separador */}
              <div className="h-[1px] my-6" style={{ backgroundColor: 'var(--line)' }} />

              {/* Mensualidad */}
              <div className="flex-1">
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase block mb-2" style={{ color: 'var(--text-muted)' }}>
                  DESDE EL 2.º MES
                </span>
                <p className="font-display font-bold text-[28px] lg:text-[32px]" style={{ color: 'var(--text)' }}>
                  {matricula.mensualidad}.00 mensuales
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Calendar size={15} style={{ color: 'var(--text-muted)' }} />
                  <span className="font-sans text-[15px]" style={{ color: 'var(--text-muted)' }}>
                    Trabajamos todo el año
                  </span>
                </div>
              </div>

              {/* Botón */}
              <div className="mt-auto pt-6">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-[10px] h-[56px] w-full rounded-[12px] whitespace-nowrap font-semibold transition-all duration-150 focus:outline-none"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                    fontWeight: '600'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#A9BDFF'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--accent)'}
                  onClick={handleCTAClick}
                >
                  Inscríbete
                  <ArrowRight size={18} />
                </a>
                <p className="font-sans text-[13px] text-center mt-2" style={{ color: 'var(--text-muted)' }}>
                  Respondemos por WhatsApp
                </p>
              </div>
            </div>

            {/* Columna 2 - Incluye */}
            <div 
              className="rounded-[12px] p-5 lg:p-7 flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-150"
              style={{ 
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line)',
                boxShadow: '0 20px 50px -20px rgba(0,0,0,.55)',
                animationDelay: '90ms'
              }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display font-bold text-[22px] tracking-[0.04em] uppercase" style={{ color: 'var(--text)' }}>
                  INCLUYE
                </h3>
                <span className="font-sans text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  {matricula.incluye.length} ítems
                </span>
              </div>

              <ul className="flex-1 space-y-0">
                {matricula.incluye.map((item, index) => (
                  <li 
                    key={index}
                    className="flex items-center gap-3 h-10 border-b last:border-b-0"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(143,168,255,0.15)' }}>
                      <Check size={14} style={{ color: 'var(--accent)' }} strokeWidth={2.5} />
                    </div>
                    <span className="font-sans text-[16px] font-medium" style={{ color: 'var(--text)' }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 3 - Dos tarjetas apiladas */}
            <div className="grid grid-rows-[1.15fr_0.85fr] gap-5">
              {/* Evaluación médica */}
              <div 
                className="rounded-[12px] p-5 lg:p-7 flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-150"
                style={{ 
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--line)',
                  boxShadow: '0 20px 50px -20px rgba(0,0,0,.55)',
                  animationDelay: '180ms'
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Heart size={20} style={{ color: 'var(--accent)' }} strokeWidth={2} />
                  <h3 className="font-display font-bold text-[18px] uppercase" style={{ color: 'var(--text)' }}>
                    EVALUACIÓN MÉDICA INCLUIDA
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Activity size={16} style={{ color: 'var(--accent)' }} strokeWidth={2} />
                    <span className="font-sans text-[15px]" style={{ color: 'var(--text)' }}>Electrocardiograma</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClipboardCheck size={16} style={{ color: 'var(--accent)' }} strokeWidth={2} />
                    <span className="font-sans text-[15px]" style={{ color: 'var(--text)' }}>Chequeo general</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet size={16} style={{ color: 'var(--accent)' }} strokeWidth={2} />
                    <span className="font-sans text-[15px]" style={{ color: 'var(--text)' }}>Examen de hemoglobina</span>
                  </div>
                </div>
              </div>

              {/* Requisitos */}
              <div 
                className="rounded-[12px] p-5 lg:p-7 flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-150"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--line)',
                  boxShadow: '0 20px 50px -20px rgba(0,0,0,.55)',
                  animationDelay: '270ms'
                }}
              >
                <h3 className="font-display font-bold text-[18px] uppercase mb-4" style={{ color: 'var(--text)' }}>
                  REQUISITOS
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <IdCard size={16} style={{ color: 'var(--accent)' }} strokeWidth={2} />
                    <span className="font-sans text-[15px]" style={{ color: 'var(--text)' }}>Copia de DNI</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Camera size={16} style={{ color: 'var(--accent)' }} strokeWidth={2} />
                    <span className="font-sans text-[15px]" style={{ color: 'var(--text)' }}>2 fotos tamaño carnet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pasos - fila inferior */}
          <div className="border-t pt-6" style={{ borderColor: 'var(--line)' }}>
            <span className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase block mb-4" style={{ color: 'var(--accent)' }}>
              CÓMO INSCRIBIRTE
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { numero: '1', titulo: 'Agenda tu clase de prueba', descripcion: 'Por WhatsApp o desde el formulario.' },
                { numero: '2', titulo: 'Prueba con el equipo', descripcion: 'Entrena con su categoría.' },
                { numero: '3', titulo: 'Inscríbete', descripcion: 'Recibe uniforme, carnet y primer mes.' }
              ].map((paso, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-[18px] flex-shrink-0 ${
                      index === 2 
                        ? 'text-white' 
                        : 'border-[1.5px]'
                    }`}
                    style={{
                      backgroundColor: index === 2 ? 'var(--accent)' : 'transparent',
                      borderColor: index === 2 ? 'var(--accent)' : 'var(--accent)',
                      color: index === 2 ? 'var(--accent-ink)' : 'var(--accent)'
                    }}
                  >
                    {paso.numero}
                  </div>
                  <div>
                    <h4 className="font-sans text-[16px] font-bold" style={{ color: 'var(--text)' }}>
                      {paso.titulo}
                    </h4>
                    <p className="font-sans text-[14px]" style={{ color: 'var(--text-muted)' }}>
                      {paso.descripcion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}

export default MatriculaV4
