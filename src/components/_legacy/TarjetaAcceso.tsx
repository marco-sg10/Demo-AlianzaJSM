import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { TarjetaAcceso as TarjetaAccesoType } from '../../config/siteConfig'

interface TarjetaAccesoProps {
  tarjeta: TarjetaAccesoType
}

const TarjetaAcceso = ({ tarjeta }: TarjetaAccesoProps) => {
  return (
    <Link
      to={tarjeta.url}
      className="group block focus:outline-none focus:ring-2 focus:ring-[#8FB4FF] focus:ring-offset-2 focus:ring-offset-[#0A1230] bg-[#0D1A40] rounded-[16px] overflow-hidden border-2 border-transparent hover:border-[#8FB4FF]/50 transition-all"
    >
      {/* Image con tratamiento unificado */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={tarjeta.imagen}
          alt={tarjeta.alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          style={{ aspectRatio: '4/3' }}
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
          }}
        />
        {/* Tratamiento unificado: overlay navy + degradado inferior */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'rgba(7,13,36,0.18)'
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(7,13,36,0.7) 0%, transparent 55%)'
          }}
        />
      </div>
      
      {/* Content abajo en fondo --navy-800 */}
      <div className="p-6 bg-[#0D1A40]">
        <h3 className="font-condensed text-[24px] font-bold leading-tight text-white mb-2">
          {tarjeta.titulo}
        </h3>
        <p className="font-body text-sm text-white/70 mb-4 truncate">
          Descubre más sobre {tarjeta.titulo.toLowerCase()}
        </p>
        <div className="flex items-center gap-2 text-[#8FB4FF] group-hover:text-white transition-colors">
          <span className="text-sm font-semibold">Ver más</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  )
}

export default TarjetaAcceso
