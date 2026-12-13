import { MapPin, Navigation } from 'lucide-react'
import { sede } from '../../data/academia'

const ComoLlegar = () => {
  return (
    <section id="como-llegar" className="bg-[#F5F7FA] py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <h2 className="mb-4 text-center font-condensed text-[28px] font-bold text-[#082B63] md:text-[40px]">
          Cómo llegar
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          {sede.direccion}. {sede.referencia}.
        </p>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-xl bg-white p-6 shadow-md">
              <div className="flex items-start gap-4">
                <MapPin className="shrink-0 text-[#064EAE]" size={24} />
                <div>
                  <h3 className="mb-2 font-condensed text-xl font-semibold text-[#082B63]">Dirección</h3>
                  <p className="text-gray-600">
                    {sede.direccion}
                    <br />
                    {sede.referencia}
                    <br />
                    {sede.distrito}
                  </p>
                </div>
              </div>
            </div>
            <a
              href={sede.mapaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#064EAE] py-3 font-semibold text-white transition-colors hover:bg-[#082B63]"
            >
              <Navigation size={20} />
              Abrir en Google Maps
            </a>
          </div>

          <div className="h-[320px] overflow-hidden rounded-xl bg-white shadow-md md:h-[400px]">
            <iframe
              src={sede.mapa}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de Campo La 10, Vargas Machuca 211, San Juan de Miraflores"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ComoLlegar
