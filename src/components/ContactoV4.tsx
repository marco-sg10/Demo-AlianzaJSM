import { useState, type FormEvent } from 'react'
import { MapPin, PhoneCall, MessageCircle, ArrowRight, Check, Send, ChevronDown } from 'lucide-react'
import { telefonos } from '../data/academia'
import Eyebrow from './Eyebrow'
import SectionTitle from './SectionTitle'
import SectionContainer from './SectionContainer'

const ContactoV4 = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    anioNacimiento: '',
    horario: 'Sin preferencia',
    mensaje: '',
    consentimiento: false
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [enviado, setEnviado] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Generar años de nacimiento (2007-2023)
  const anios = Array.from({ length: 2023 - 2007 + 1 }, (_, i) => 2007 + i).reverse()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    })
    // Limpiar error al cambiar el valor
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'Este campo es requerido'
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'Este campo es requerido'
    } else if (!/^9\d{8}$/.test(formData.telefono)) {
      newErrors.telefono = 'Ingresa un número válido (9 dígitos que empiezan con 9)'
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Ingresa un email válido'
    }

    if (!formData.consentimiento) {
      newErrors.consentimiento = 'Debes aceptar para continuar'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    // Construir mensaje para WhatsApp
    const mensaje = `Hola, soy ${formData.nombre}.%0A%0ATeléfono: ${formData.telefono}${formData.email ? `%0AEmail: ${formData.email}` : ''}${formData.anioNacimiento ? `%0AAño de nacimiento del alumno: ${formData.anioNacimiento}` : ''}${formData.horario !== 'Sin preferencia' ? `%0AHorario preferido: ${formData.horario}` : ''}${formData.mensaje ? `%0A%0AMensaje: ${formData.mensaje}` : ''}%0A%0AQuiero agendar una clase de prueba.`

    // Abrir WhatsApp en nueva pestaña
    const whatsappUrl = `https://wa.me/51946171857?text=${mensaje}`
    window.open(whatsappUrl, '_blank')

    setEnviado(true)
    setIsSubmitting(false)

    // TODO: conectar backend/email
  }

  const handleEnviarOtro = () => {
    setEnviado(false)
    setFormData({
      nombre: '',
      telefono: '',
      email: '',
      anioNacimiento: '',
      horario: 'Sin preferencia',
      mensaje: '',
      consentimiento: false
    })
    setErrors({})
  }

  return (
    <section
      id="contacto"
      className="scene relative bg-[#070C24]"
      data-label="Contacto"
      aria-label="Contacto"
    >
      {/* Fondo con resplandor */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(60% 55% at 85% 30%, rgba(30,79,216,0.22), transparent 70%)'
        }}
        aria-hidden="true"
      />

      {/* Trazo sutil de cancha */}
      <svg 
        className="absolute inset-0 z-0 w-full h-full pointer-events-none"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#8FB0FF" strokeWidth="3" fill="none" opacity="0.06">
          <circle cx="800" cy="450" r="280" />
          <line x1="800" y1="170" x2="800" y2="730" />
        </g>
      </svg>

      <SectionContainer className="py-10">
        <div 
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center"
          style={{ minHeight: 'calc(100svh - 80px)' }}
        >
          {/* Columna izquierda */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {/* Cabecera */}
            <div className="contacto-block-animate reveal" style={{ animationDelay: '0ms' }}>
              <Eyebrow>
                INFORMES
              </Eyebrow>
              <SectionTitle className="mt-4">
                <span className="block text-[clamp(2rem,3.5vw,3rem)]">CONTÁCTANOS</span>
                <span className="block text-[#8FB0FF] text-[clamp(2rem,3.5vw,3rem)] whitespace-nowrap">
                  Y AGENDA TU CLASE DE PRUEBA
                </span>
              </SectionTitle>
            </div>

            {/* Párrafo */}
            <p className="font-sans text-[17px] leading-[1.6] text-[rgba(255,255,255,0.78)] max-w-[46ch] contacto-block-animate reveal" style={{ animationDelay: '80ms' }}>
              Déjanos tus datos y te escribimos para coordinar la clase de prueba en la categoría de tu hijo.
            </p>

            {/* Teléfonos */}
            <div className="space-y-3 contacto-block-animate reveal" style={{ animationDelay: '160ms' }}>
              {telefonos.map((tel, index) => (
                <div 
                  key={index}
                  className="h-[72px] px-5 rounded-[16px] flex items-center gap-4 transition-all duration-250 hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(12,19,52,0.7)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid transparent',
                    backgroundClip: 'padding-box',
                    backgroundImage: 'linear-gradient(145deg, rgba(143,176,255,0.5), rgba(143,176,255,0.1) 45%, rgba(255,255,255,0.04))'
                  }}
                >
                  <div className="flex flex-col justify-center gap-0.5">
                    <span className="font-sans text-[11px] font-bold tracking-[0.14em] text-[#BFD3FF] uppercase">
                      INFORMES {index + 1}
                    </span>
                    <span className="font-display font-bold text-[28px] text-white leading-none">
                      {tel.mostrar}
                    </span>
                  </div>
                  <div className="flex gap-2 ml-auto">
                    <a
                      href={`tel:+51${tel.marcar}`}
                      className="w-11 h-11 rounded-[8px] bg-transparent border border-[rgba(255,255,255,0.3)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors"
                      aria-label={`Llamar a ${tel.mostrar}`}
                    >
                      <PhoneCall size={20} strokeWidth={2} />
                    </a>
                    <a
                      href={`https://wa.me/51${tel.marcar}`}
                      target="_blank"
                      rel="noopener"
                      className="w-11 h-11 rounded-[8px] bg-[#8FB0FF] flex items-center justify-center text-[#070C24] hover:bg-[#A9C4FF] transition-colors"
                      aria-label={`WhatsApp ${tel.mostrar}`}
                    >
                      <MessageCircle size={20} strokeWidth={2} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Dirección */}
            <div className="pt-4 border-t border-[rgba(143,176,255,0.18)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 contacto-block-animate reveal" style={{ animationDelay: '240ms' }}>
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-[#8FB0FF]" strokeWidth={2} />
                <span className="font-sans text-[15px] font-semibold text-white">
                  Vargas Machuca 211, San Juan de Miraflores
                </span>
              </div>
              <a
                href="#sede"
                className="font-sans text-[15px] font-semibold text-[#8FB0FF] hover:text-[#BFD3FF] transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                Ver mapa
                <ArrowRight size={16} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Columna derecha - Formulario */}
          <div 
            className="relative rounded-[24px] overflow-hidden contacto-form-animate reveal order-1 lg:order-2 self-center"
            style={{
              background: 'linear-gradient(155deg, rgba(20,33,86,0.82), rgba(9,15,44,0.9))',
              backdropFilter: 'blur(14px)',
              padding: '28px 32px',
              boxShadow: '0 32px 64px -32px rgba(0,0,0,0.7)',
              border: '1px solid transparent',
              backgroundClip: 'padding-box',
              backgroundImage: 'linear-gradient(145deg, rgba(143,176,255,0.5), rgba(143,176,255,0.1) 45%, rgba(255,255,255,0.04))',
              animationDelay: '320ms'
            }}
          >
            {/* Línea de luz superior */}
            <div 
              className="absolute top-0 left-0 right-0 h-[1px]"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(191,211,255,0.7), transparent)'
              }}
            />

            {enviado ? (
              /* Estado de éxito */
              <div className="flex flex-col items-center justify-center text-center py-6">
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                  style={{ background: 'rgba(143,176,255,0.15)' }}
                >
                  <Check size={28} className="text-[#8FB0FF]" strokeWidth={2.5} />
                </div>
                <h3 className="font-display font-bold text-[28px] text-white mb-2">
                  ¡Gracias! Ya casi estamos
                </h3>
                <p className="font-sans text-[15px] text-[rgba(255,255,255,0.75)] mb-6 max-w-[320px]">
                  Se abrió WhatsApp con tu mensaje. Si no se abrió, escríbenos aquí.
                </p>
                <button
                  onClick={handleEnviarOtro}
                  className="inline-flex items-center justify-center gap-2 h-[56px] px-6 rounded-[12px] font-semibold text-[#070C24] bg-[#8FB0FF] hover:bg-[#A9C4FF] transition-colors"
                >
                  <Send size={18} strokeWidth={2} />
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              /* Formulario */
              <form onSubmit={handleSubmit} className="space-y-[14px]">
                {/* Cabecera del formulario */}
                <div className="mb-4">
                  <h3 className="font-display font-bold text-[24px] text-white leading-tight">
                    ENVÍANOS UN MENSAJE
                  </h3>
                  <p className="font-sans text-[14px] text-[rgba(255,255,255,0.75)] mt-1">
                    Te respondemos por WhatsApp o llamada.
                  </p>
                </div>

                {/* Campo honeypot anti-spam */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                />

                {/* Nombre */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 col-span-2">
                  <div className="col-span-2">
                    <label htmlFor="nombre" className="block font-sans text-[13px] font-semibold text-[#BFD3FF] mb-1.5">
                      Nombre completo <span className="text-[#FFB4A8]">*</span>
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                      aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                      aria-invalid={!!errors.nombre}
                      className="w-full h-[48px] px-4 rounded-[12px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] text-[16px] text-white placeholder-[rgba(255,255,255,0.45)] focus:outline-none focus:border-[#8FB0FF] focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.2)] transition-all"
                      placeholder="Tu nombre completo"
                    />
                    {errors.nombre && (
                      <p id="nombre-error" className="font-sans text-[13px] text-[#FFB4A8] mt-1" role="alert">
                        {errors.nombre}
                      </p>
                    )}
                  </div>
                </div>

                {/* Teléfono y Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="telefono" className="block font-sans text-[13px] font-semibold text-[#BFD3FF] mb-1.5">
                      Teléfono <span className="text-[#FFB4A8]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                      aria-invalid={!!errors.telefono}
                      className="w-full h-[48px] px-4 rounded-[12px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] text-[16px] text-white placeholder-[rgba(255,255,255,0.45)] focus:outline-none focus:border-[#8FB0FF] focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.2)] transition-all"
                      placeholder="946 171 857"
                    />
                    {errors.telefono && (
                      <p id="telefono-error" className="font-sans text-[13px] text-[#FFB4A8] mt-1" role="alert">
                        {errors.telefono}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-sans text-[13px] font-semibold text-[#BFD3FF] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      aria-invalid={!!errors.email}
                      className="w-full h-[48px] px-4 rounded-[12px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] text-[16px] text-white placeholder-[rgba(255,255,255,0.45)] focus:outline-none focus:border-[#8FB0FF] focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.2)] transition-all"
                      placeholder="tu@email.com"
                    />
                    {errors.email && (
                      <p id="email-error" className="font-sans text-[13px] text-[#FFB4A8] mt-1" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Año de nacimiento y Horario */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label htmlFor="anioNacimiento" className="block font-sans text-[13px] font-semibold text-[#BFD3FF] mb-1.5">
                      Año de nacimiento del alumno
                    </label>
                    <select
                      id="anioNacimiento"
                      name="anioNacimiento"
                      value={formData.anioNacimiento}
                      onChange={handleChange}
                      className="w-full h-[48px] pl-4 pr-10 rounded-[12px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] text-[16px] text-white focus:outline-none focus:border-[#8FB0FF] focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.2)] transition-all cursor-pointer appearance-none"
                    >
                      <option value="">No estoy seguro</option>
                      {anios.map(anio => (
                        <option key={anio} value={anio}>{anio}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-[38px] text-[#BFD3FF] pointer-events-none" strokeWidth={2} />
                  </div>
                  <div className="relative">
                    <label htmlFor="horario" className="block font-sans text-[13px] font-semibold text-[#BFD3FF] mb-1.5">
                      Horario preferido
                    </label>
                    <select
                      id="horario"
                      name="horario"
                      value={formData.horario}
                      onChange={handleChange}
                      className="w-full h-[48px] pl-4 pr-10 rounded-[12px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] text-[16px] text-white focus:outline-none focus:border-[#8FB0FF] focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.2)] transition-all cursor-pointer appearance-none"
                    >
                      <option value="Sin preferencia">Sin preferencia</option>
                      <option value="Lun · Mié · Vie">Lun · Mié · Vie</option>
                      <option value="Mar · Jue · Sáb">Mar · Jue · Sáb</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-[38px] text-[#BFD3FF] pointer-events-none" strokeWidth={2} />
                  </div>
                </div>

                {/* Mensaje */}
                <div>
                  <label htmlFor="mensaje" className="block font-sans text-[13px] font-semibold text-[#BFD3FF] mb-1.5">
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-[12px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] text-[16px] text-white placeholder-[rgba(255,255,255,0.45)] focus:outline-none focus:border-[#8FB0FF] focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.2)] transition-all resize-none"
                    placeholder="Cuéntanos más sobre lo que buscas..."
                  />
                </div>

                {/* Consentimiento */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="consentimiento"
                      checked={formData.consentimiento}
                      onChange={handleChange}
                      required
                      aria-describedby={errors.consentimiento ? 'consentimiento-error' : undefined}
                      aria-invalid={!!errors.consentimiento}
                      className="mt-0.5 w-[22px] h-[22px] rounded-[6px] border-[1.5px] border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.06)] checked:bg-[#8FB0FF] checked:border-[#8FB0FF] focus:outline-none focus:ring-0 focus:shadow-[0_0_0_3px_rgba(143,176,255,0.35)] transition-all cursor-pointer appearance-none relative"
                      style={{
                        backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23070C24\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'20 6 9 17 4 12\'%3E%3C/polyline%3E%3C/svg%3E")',
                        backgroundSize: '14px',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                      }}
                    />
                    <span className="font-sans text-[14px] text-[rgba(255,255,255,0.85)] leading-relaxed">
                      Acepto que me contacten por teléfono o WhatsApp. <span className="text-[#FFB4A8]">*</span>
                    </span>
                  </label>
                  {errors.consentimiento && (
                    <p id="consentimiento-error" className="font-sans text-[13px] text-[#FFB4A8] mt-1" role="alert">
                      {errors.consentimiento}
                    </p>
                  )}
                </div>

                {/* Botón enviar */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[56px] px-6 rounded-[12px] font-semibold text-[#070C24] bg-[#8FB0FF] hover:bg-[#A9C4FF] transition-all duration-250 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 inline-flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <span>Enviar mensaje</span>
                      <ArrowRight size={18} strokeWidth={2} />
                    </>
                  )}
                </button>

                {/* Texto de privacidad */}
                <p className="font-sans text-[13px] text-[rgba(255,255,255,0.65)] text-center mt-3">
                  Tus datos solo se usan para responderte.
                </p>
              </form>
            )}
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}

export default ContactoV4
