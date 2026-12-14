import { useState } from 'react'
import { PhoneCall, MessageCircle, Plus, X } from 'lucide-react'
import { matricula } from '../data/academia'
import Eyebrow from './Eyebrow'
import SectionTitle from './SectionTitle'
import SectionContainer from './SectionContainer'

const FAQV4 = () => {
  const [openIndex, setOpenIndex] = useState(0) // Primera abierta por defecto

  const preguntas = [
    {
      pregunta: '¿Desde qué edad pueden entrenar?',
      respuesta: 'Desde los 4 años hasta los 20 años, en 12 categorías según el año de nacimiento. Usa el buscador de Programas para ver la categoría exacta.',
    },
    {
      pregunta: '¿Qué incluye la matrícula?',
      respuesta: `La matrícula de S/ ${matricula.costo} incluye el primer mes, uniforme completo (camiseta, short y medias), chaleco y bolsa de entrenamiento, carnet de ingreso, ficha de datos, guía de alimentación, guía de evaluación y evaluación médica.`,
    },
    {
      pregunta: '¿Cuál es el costo mensual?',
      respuesta: `S/ ${matricula.mensualidad} a partir del segundo mes. El primer mes está incluido en la matrícula. Trabajamos todo el año.`,
    },
    {
      pregunta: '¿Cuáles son los horarios?',
      respuesta: 'Lunes, miércoles y viernes, y martes, jueves y sábado, en tres turnos cada día-grupo. Cada categoría tiene su turno; búscalo en Programas.',
    },
    {
      pregunta: '¿Qué necesito para inscribirme?',
      respuesta: 'Copia de DNI y 2 fotos tamaño carnet.',
    },
    {
      pregunta: '¿Hay evaluación médica?',
      respuesta: 'Sí, está incluida: electrocardiograma, chequeo general y examen de hemoglobina.',
    },
  ]

  const toggleQuestion = (index: number) => {
    setOpenIndex(index === openIndex ? -1 : index)
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleQuestion(index)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIndex = Math.min(index + 1, preguntas.length - 1)
      const nextButton = document.getElementById(`faq-button-${nextIndex}`)
      nextButton?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIndex = Math.max(index - 1, 0)
      const prevButton = document.getElementById(`faq-button-${prevIndex}`)
      prevButton?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      const firstButton = document.getElementById('faq-button-0')
      firstButton?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      const lastButton = document.getElementById(`faq-button-${preguntas.length - 1}`)
      lastButton?.focus()
    }
  }

  return (
    <div
      className="flex flex-col"
      style={{ 
        flex: '1 1 auto', 
        background: '#0A1230', 
        position: 'relative', 
        zIndex: 0,
        scrollSnapAlign: 'none'
      }}
    >
      <SectionContainer className="py-10 pb-8 lg:py-10 lg:pb-8" style={{ paddingTop: '96px', paddingBottom: '96px', display: 'flex', alignItems: 'flex-start' }}>
        <div 
          className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-14 items-start"
          style={{ width: '100%' }}
        >
          {/* Columna izquierda - compacta */}
          <div className="flex flex-col gap-6 faq-left-animate lg:flex hidden reveal" style={{ animationDelay: '0ms', position: 'sticky', top: '120px' }}>
            {/* Cabecera */}
            <div className="reveal">
              <Eyebrow>
                PREGUNTAS FRECUENTES
              </Eyebrow>
              <SectionTitle className="mt-4">
                <span className="block text-white">LO QUE MÁS</span>
                <span className="block text-[#8FB0FF]">NOS PREGUNTAN</span>
              </SectionTitle>
            </div>

            {/* Tarjeta de ayuda */}
            <div 
              className="rounded-[20px] overflow-hidden reveal"
              style={{
                background: 'linear-gradient(155deg, rgba(20,33,86,0.82), rgba(9,15,44,0.9))',
                backdropFilter: 'blur(14px)',
                padding: '20px',
                boxShadow: '0 24px 48px -24px rgba(0,0,0,0.65)',
                border: '1px solid transparent',
                backgroundClip: 'padding-box',
                backgroundImage: 'linear-gradient(145deg, rgba(143,176,255,0.55), rgba(143,176,255,0.12) 45%, rgba(255,255,255,0.05))'
              }}
            >
              <h3 className="font-display font-bold text-[22px] text-white mb-2">
                ¿TIENES OTRA DUDA?
              </h3>
              <p className="font-sans text-[14px] text-[rgba(255,255,255,0.75)] mb-4">
                Escríbenos y te respondemos por WhatsApp.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://wa.me/51946171857?text=Hola%2C%20tengo%20una%20consulta."
                  target="_blank"
                  rel="noopener"
                  className="h-[44px] px-4 rounded-[12px] font-semibold text-[#070C24] bg-[#8FB0FF] hover:bg-[#A9C4FF] transition-colors flex items-center gap-2 text-[14px]"
                >
                  <MessageCircle size={16} strokeWidth={2} />
                  WhatsApp
                </a>
                <a
                  href="tel:+51946171857"
                  className="h-[44px] px-4 rounded-[12px] font-semibold text-white border border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.1)] transition-colors flex items-center gap-2 text-[14px]"
                >
                  <PhoneCall size={16} strokeWidth={2} />
                  Llamar
                </a>
              </div>
            </div>
          </div>

          {/* Columna derecha - Acordeón compacto */}
          <div className="flex flex-col gap-3 lg:col-span-1 col-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Cabecera móvil */}
            <div className="lg:hidden mb-4 faq-left-animate">
              <Eyebrow>
                PREGUNTAS FRECUENTES
              </Eyebrow>
              <SectionTitle className="mt-4">
                <span className="block text-white">LO QUE MÁS</span>
                <span className="block text-[#8FB0FF]">NOS PREGUNTAN</span>
              </SectionTitle>
            </div>

            {preguntas.map((item, index) => (
              <div
                key={index}
                className={`rounded-[16px] overflow-hidden transition-all duration-250 faq-item-animate ${
                  openIndex === index ? 'border-[#8FB0FF]' : 'border-[rgba(143,176,255,0.18)]'
                }`}
                style={{
                  background: openIndex === index ? 'rgba(20,33,86,0.55)' : 'rgba(12,19,52,0.6)',
                  border: '1px solid',
                  borderColor: openIndex === index ? 'transparent' : 'rgba(143,176,255,0.18)',
                  backgroundClip: 'padding-box',
                  backgroundImage: openIndex === index 
                    ? 'linear-gradient(145deg, rgba(143,176,255,0.55), rgba(143,176,255,0.12) 45%, rgba(255,255,255,0.05))'
                    : 'none',
                  animationDelay: `${index * 50}ms`
                }}
              >
                <button
                  id={`faq-button-${index}`}
                  className="w-full h-[56px] sm:h-[52px] px-5 sm:px-4 grid grid-cols-[auto_1fr_auto] gap-4 items-center text-left hover:translate-x-1 transition-transform duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BFD3FF] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0A1230]"
                  onClick={() => toggleQuestion(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span 
                    className={`font-display font-bold text-[20px] sm:text-[18px] ${
                      openIndex === index ? 'text-white' : 'text-[#8FB0FF]'
                    }`}
                    style={{ opacity: openIndex === index ? 1 : 0.8 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-[18px] sm:text-[16px] font-semibold text-white">
                    {item.pregunta}
                  </span>
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center border border-[rgba(143,176,255,0.35)] transition-transform duration-250"
                    style={{
                      transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)'
                    }}
                  >
                    {openIndex === index ? (
                      <X size={16} className="text-white" strokeWidth={2} />
                    ) : (
                      <Plus size={16} className="text-[#8FB0FF]" strokeWidth={2} />
                    )}
                  </div>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className="transition-all duration-250"
                  style={{
                    display: 'grid',
                    gridTemplateRows: openIndex === index ? '1fr' : '0fr'
                  }}
                  aria-hidden={openIndex !== index}
                >
                  <div style={{ overflow: 'hidden', minHeight: 0 }}>
                    <div className="px-5 sm:px-4 pb-4 pl-[65px] sm:pl-4 font-sans text-[15px] leading-[1.55] text-[rgba(255,255,255,0.78)]">
                      {typeof item.respuesta === 'string' ? item.respuesta : item.respuesta}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Tarjeta de ayuda móvil */}
            <div 
              className="lg:hidden rounded-[20px] overflow-hidden mt-4 faq-item-animate"
              style={{
                background: 'linear-gradient(155deg, rgba(20,33,86,0.82), rgba(9,15,44,0.9))',
                backdropFilter: 'blur(14px)',
                padding: '20px',
                boxShadow: '0 24px 48px -24px rgba(0,0,0,0.65)',
                border: '1px solid transparent',
                backgroundClip: 'padding-box',
                backgroundImage: 'linear-gradient(145deg, rgba(143,176,255,0.55), rgba(143,176,255,0.12) 45%, rgba(255,255,255,0.05))',
                animationDelay: '300ms'
              }}
            >
              <h3 className="font-display font-bold text-[22px] text-white mb-2">
                ¿TIENES OTRA DUDA?
              </h3>
              <p className="font-sans text-[14px] text-[rgba(255,255,255,0.75)] mb-4">
                Escríbenos y te respondemos por WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/51946171857?text=Hola%2C%20tengo%20una%20consulta."
                  target="_blank"
                  rel="noopener"
                  className="h-[44px] px-4 rounded-[12px] font-semibold text-[#070C24] bg-[#8FB0FF] hover:bg-[#A9C4FF] transition-colors flex items-center justify-center gap-2 text-[14px]"
                >
                  <MessageCircle size={16} strokeWidth={2} />
                  WhatsApp
                </a>
                <a
                  href="tel:+51946171857"
                  className="h-[44px] px-4 rounded-[12px] font-semibold text-white border border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.1)] transition-colors flex items-center justify-center gap-2 text-[14px]"
                >
                  <PhoneCall size={16} strokeWidth={2} />
                  Llamar
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  )
}

export default FAQV4
