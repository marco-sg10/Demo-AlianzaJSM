import { useState, useEffect } from 'react'
import { ArrowRight, Check, Heart, Activity, ClipboardCheck, Droplet, IdCard, Camera, Calendar } from 'lucide-react'
import { matricula, formatPrecio } from '../data/academia'
import { trackCTAClick } from '../hooks/useAnalytics'
import Eyebrow from './Eyebrow'
import SectionTitle from './SectionTitle'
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
      className="scene relative bg-[#F5F7FC]"
      data-label="Matrícula"
      aria-label="Matrícula verano 2027"
      style={{
        backgroundImage: 'repeating-linear-gradient(90deg, rgba(10,18,48,0.035) 0 36px, transparent 36px 72px)',
        maskImage: 'linear-gradient(90deg, transparent, #000 20%)'
      }}
    >
      {/* Línea superior */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-[rgba(10,18,48,0.08)]" />

      <SectionContainer className="py-10">
        <div className="flex flex-col" style={{ minHeight: 'calc(100svh - 80px)', marginBlock: 'auto', gap: 'clamp(24px,3vh,32px)' }}>
          {/* Cabecera - fila única */}
          <div className="flex flex-col sm:flex-row justify-between items-end gap-6">
            <div className="reveal">
              <Eyebrow variant="light">
                MATRÍCULA VERANO 2027
              </Eyebrow>
              <SectionTitle className="mt-4 text-[#070C24]">
                <span className="block whitespace-nowrap">TODO LISTO PARA EL </span>
                <span className="block text-[#1E4FD8] whitespace-nowrap">PRIMER DÍA</span>
              </SectionTitle>
            </div>
            <p className="font-sans text-[14px] text-[rgba(7,12,36,0.7)] text-right reveal">
              El uniforme mostrado es imagen referencial.
            </p>
          </div>

          {/* Tablero de 3 columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr_1fr] gap-6 items-stretch reveal" style={{ flex: 1, minHeight: 0 }}>
            {/* Columna 1 - Tarjeta de precio */}
            <div 
              className="rounded-[24px] p-6 lg:p-8 flex flex-col relative matricula-card-animate hover:-translate-y-1 transition-transform duration-300"
              style={{
                background: 'linear-gradient(160deg, #12204F 0%, #070C24 100%)',
                border: '1px solid transparent',
                backgroundClip: 'padding-box',
                boxShadow: '0 32px 64px -32px rgba(7,12,36,0.6)',
                animationDelay: '0ms'
              }}
            >
              {/* Borde degradado */}
              <div 
                className="absolute inset-0 rounded-[24px] -z-10"
                style={{
                  background: 'linear-gradient(145deg, rgba(143,176,255,0.6), rgba(143,176,255,0.12) 45%, rgba(255,255,255,0.06)) padding-box',
                  border: '1px solid transparent'
                }}
              />

              {/* Etiqueta */}
              <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                COSTO DE MATRÍCULA
              </span>

              {/* Precio */}
              <div className="mt-4">
                <span className="font-display font-extrabold leading-[0.9] text-white" style={{ fontSize: 'clamp(4rem,6vw,5.5rem)' }}>
                  S/ {animatedPrice}
                  <span className="text-[#8FB0FF]" style={{ fontSize: '40%' }}>.00</span>
                </span>
              </div>

              {/* Incluye */}
              <p className="font-sans text-[16px] text-[rgba(255,255,255,0.82)] mt-2">
                Incluye primer mes y uniforme completo
              </p>

              {/* Separador */}
              <div className="h-[1px] bg-[rgba(255,255,255,0.12)] my-6" />

              {/* Mensualidad */}
              <div className="flex-1">
                <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase block mb-2">
                  DESDE EL 2.º MES
                </span>
                <p className="font-display font-bold text-[28px] lg:text-[32px] text-white">
                  S/ {formatPrecio(matricula.mensualidad)} mensuales
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Calendar size={15} className="text-[rgba(255,255,255,0.8)]" />
                  <span className="font-sans text-[15px] text-[rgba(255,255,255,0.8)]">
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
                  className="inline-flex items-center justify-center gap-[10px] h-[56px] w-full rounded-[12px] whitespace-nowrap bg-[#8FB0FF] text-[#070C24] font-semibold hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px]"
                  onClick={handleCTAClick}
                >
                  Inscríbete
                  <ArrowRight size={18} />
                </a>
                <p className="font-sans text-[13px] text-[rgba(255,255,255,0.7)] text-center mt-2">
                  Respondemos por WhatsApp
                </p>
              </div>
            </div>

            {/* Columna 2 - Incluye */}
            <div 
              className="rounded-[24px] p-5 lg:p-7 bg-[#FFFFFF] border border-[rgba(10,18,48,0.1)] flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-300"
              style={{ 
                boxShadow: '0 24px 48px -32px rgba(10,18,48,0.25)',
                animationDelay: '90ms'
              }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display font-bold text-[22px] tracking-[0.04em] text-[#070C24]">
                  INCLUYE
                </h3>
                <span className="font-sans text-[13px] text-[rgba(7,12,36,0.6)]">
                  {matricula.incluye.length} ítems
                </span>
              </div>

              <ul className="flex-1 space-y-0">
                {matricula.incluye.map((item, index) => (
                  <li 
                    key={index}
                    className="flex items-center gap-3 h-10 border-b border-[rgba(10,18,48,0.07)] last:border-b-0"
                  >
                    <div className="w-[22px] h-[22px] rounded-full bg-[rgba(30,79,216,0.1)] flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-[#1E4FD8]" strokeWidth={2.5} />
                    </div>
                    <span className="font-sans text-[16px] font-medium text-[#070C24]">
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
                className="rounded-[24px] p-5 lg:p-7 bg-[#FFFFFF] border border-[rgba(10,18,48,0.1)] flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-300"
                style={{ 
                  boxShadow: '0 24px 48px -32px rgba(10,18,48,0.25)',
                  animationDelay: '180ms'
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Heart size={20} className="text-[#1E4FD8]" strokeWidth={2} />
                  <h3 className="font-display font-bold text-[18px] text-[#070C24]">
                    EVALUACIÓN MÉDICA INCLUIDA
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-[#1E4FD8]" strokeWidth={2} />
                    <span className="font-sans text-[15px] text-[#070C24]">Electrocardiograma</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClipboardCheck size={16} className="text-[#1E4FD8]" strokeWidth={2} />
                    <span className="font-sans text-[15px] text-[#070C24]">Chequeo general</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet size={16} className="text-[#1E4FD8]" strokeWidth={2} />
                    <span className="font-sans text-[15px] text-[#070C24]">Examen de hemoglobina</span>
                  </div>
                </div>
              </div>

              {/* Requisitos */}
              <div 
                className="rounded-[24px] p-5 lg:p-7 flex flex-col matricula-card-animate hover:-translate-y-1 transition-transform duration-300"
                style={{
                  background: 'rgba(30,79,216,0.06)',
                  border: '1px solid rgba(30,79,216,0.25)',
                  animationDelay: '270ms'
                }}
              >
                <h3 className="font-display font-bold text-[18px] text-[#070C24] mb-4">
                  REQUISITOS
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <IdCard size={16} className="text-[#1E4FD8]" strokeWidth={2} />
                    <span className="font-sans text-[15px] text-[#070C24]">Copia de DNI</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Camera size={16} className="text-[#1E4FD8]" strokeWidth={2} />
                    <span className="font-sans text-[15px] text-[#070C24]">2 fotos tamaño carnet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pasos - fila inferior */}
          <div className="border-t border-[rgba(10,18,48,0.08)] pt-6">
            <span className="font-sans text-[13px] font-bold tracking-[0.14em] text-[#1E4FD8] uppercase block mb-4">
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
                        ? 'bg-[#1E4FD8] text-white' 
                        : 'bg-transparent border-[1.5px] border-[#1E4FD8] text-[#1E4FD8]'
                    }`}
                  >
                    {paso.numero}
                  </div>
                  <div>
                    <h4 className="font-sans text-[16px] font-bold text-[#070C24]">
                      {paso.titulo}
                    </h4>
                    <p className="font-sans text-[14px] text-[rgba(7,12,36,0.7)]">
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
