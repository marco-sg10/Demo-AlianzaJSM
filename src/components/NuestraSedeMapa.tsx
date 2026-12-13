import { MapPin, Clock, Phone } from 'lucide-react'
import { sede } from '../data/sede'

const NuestraSedeMapa = () => {
  return (
    <section className="bg-[#0D1A40] py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Info */}
          <div>
            <h2 
              className="font-bold uppercase mb-6"
              style={{ 
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: '#EEF3FF'
              }}
            >
              Nuestra sede
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0B3A8F] flex items-center justify-center shrink-0">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Dirección</h3>
                  <p className="text-white/70">{sede.direccion}</p>
                  <p className="text-white/70">{sede.distrito}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0B3A8F] flex items-center justify-center shrink-0">
                  <Clock size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Horarios</h3>
                  <p className="text-white/70">Lunes a Viernes: 15:00 - 20:00</p>
                  <p className="text-white/70">Sábados: 08:00 - 14:00</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0B3A8F] flex items-center justify-center shrink-0">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Contacto</h3>
                  <p className="text-white/70">{sede.telefonos[0].mostrar}</p>
                  <a 
                    href={`https://wa.me/${sede.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 bg-[#8FB4FF] text-[#0A1230] px-6 py-3 rounded-lg font-semibold hover:bg-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative aspect-video rounded-xl overflow-hidden border border-[#243061]">
            <iframe
              src={sede.mapa}
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default NuestraSedeMapa
