import { ArrowRight, MapPin } from 'lucide-react'
// import { sede, formatPrecio } from '../data/sede'
// import NewsTicker from './NewsTicker'

const sede = {
  mensualidad: 'S/ 180',
  matricula: 'S/ 380',
  horarioGeneral: 'De 2:30 pm a 7:00 pm',
}

const senales = [
  { valor: 'Campo La 10', detalle: 'Vargas Machuca 211' },
  { valor: '2007 – 2023', detalle: 'Año de nacimiento' },
  { valor: sede.mensualidad, detalle: 'Mensualidad' },
  { valor: 'Lun a sáb', detalle: sede.horarioGeneral },
]

const Hero = () => {
  return (
    <section id="inicio" className="relative h-[100svh] overflow-hidden bg-[#082B63] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-30 flex w-3">
        <span className="w-1 bg-white" />
        <span className="w-1 bg-[#064EAE]" />
        <span className="w-1 bg-white" />
      </div>

      <div className="grid h-full grid-rows-[minmax(120px,24svh)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:grid-rows-1">
        <div className="relative z-10 row-start-2 flex min-h-0 flex-col justify-center px-6 pb-20 pt-3 sm:px-10 lg:col-start-1 lg:row-start-1 lg:justify-center lg:pb-24 lg:pl-16 lg:pr-10 lg:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
            Academia oficial · San Juan de Miraflores
          </p>

          <h1 className="mt-2 max-w-xl font-condensed text-[38px] font-bold uppercase leading-[0.9] tracking-tight sm:text-6xl lg:mt-4 lg:text-[68px]">
            Juega con Alianza.
            <span className="mt-1 block text-white/80">Crece en San Juan.</span>
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-lg">
            Entrena en Campo La 10 con la metodología del club. Matrícula Verano 2027: {sede.matricula}, con
            uniforme y el primer mes.
          </p>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row lg:mt-7">
            <a
              href="#matricula-verano"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-[#082B63] transition hover:bg-[#064EAE] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Inscribirme ahora
              <ArrowRight size={18} aria-hidden />
            </a>
            <a
              href="#categorias"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 text-base font-semibold text-white transition hover:bg-white hover:text-[#082B63] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Ver horarios
            </a>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-4 sm:grid-cols-4 lg:mt-7">
            {senales.map((item) => (
              <div key={item.detalle}>
                <dt className="font-condensed text-sm font-semibold uppercase leading-none tracking-wide sm:text-lg">
                  {item.valor}
                </dt>
                <dd className="mt-1 text-[11px] uppercase tracking-wider text-white/60">{item.detalle}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative row-start-1 min-h-0 lg:col-start-2 lg:row-start-1">
          <img
            src="/hero-sede.jpg"
            alt="Entrenamiento en la sede San Juan de Miraflores de la Academia Alianza Lima"
            className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082B63] via-transparent to-[#082B63]/30 lg:bg-gradient-to-r lg:from-[#082B63] lg:via-[#082B63]/25 lg:to-transparent" />
          <p className="absolute bottom-20 right-4 hidden max-w-[16rem] items-center gap-2 rounded-full bg-[#082B63]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-sm lg:inline-flex">
            <MapPin size={14} aria-hidden />
            San Juan de Miraflores
          </p>
        </div>
      </div>

      {/* NewsTicker commented out for legacy */}
      {/* <div className="absolute inset-x-0 bottom-0 z-20">
        <NewsTicker />
      </div> */}
    </section>
  )
}

export default Hero
