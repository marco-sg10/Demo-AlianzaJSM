import { ArrowRight } from 'lucide-react'
import { sede } from '../data/sede'

const CTAFinal = () => {
  const whatsappMessage = encodeURIComponent('Hola, quiero información sobre la Academia Alianza Lima sede San Juan de Miraflores')
  const whatsappLink = `https://wa.me/${sede.whatsapp}?text=${whatsappMessage}`

  return (
    <section className="relative py-14 md:py-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-sede.jpg"
          alt="Campo de fútbol"
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        {/* Blue Overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(10,18,48,0.95) 0%, rgba(11,58,143,0.85) 100%)'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-8 text-center">
        <h2 
          className="font-bold uppercase mb-4"
          style={{ 
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            color: '#EEF3FF',
            lineHeight: '1'
          }}
        >
          ¿Listo para empezar?
        </h2>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
          Agenda tu clase de prueba gratuita y descubre la metodología de Alianza Lima
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-[8px] bg-white px-10 text-[18px] font-bold transition-all hover:bg-white/90 hover:scale-105 hover:shadow-xl"
          style={{ 
            height: '64px',
            color: '#0A1230',
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)'
          }}
        >
          {sede.ctaPrincipal}
          <ArrowRight size={24} />
        </a>
      </div>
    </section>
  )
}

export default CTAFinal
