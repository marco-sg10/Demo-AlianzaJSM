import { sede, formatPrecio } from '../../data/sede'

const frases = [
  'Academia oficial Alianza Lima',
  'Sede San Juan de Miraflores',
  `Matrícula Verano 2027 · ${formatPrecio(sede.matricula)}`,
  'Uniforme y primer mes incluidos',
  'Campo La 10 · Vargas Machuca 211',
  `Mensualidad ${formatPrecio(sede.mensualidad)}`,
  sede.dias,
  'Metodología del club',
]

const Fila = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {frases.map((frase) => (
      <li key={frase} className="flex items-center gap-4 pr-10">
        <img src="/escudo-alianza.svg" alt="Escudo Alianza Lima" className="h-8 w-auto shrink-0" width={26} height={33} />
        <span className="font-condensed text-sm font-semibold uppercase tracking-[0.16em] text-[#082B63] md:text-base">
          {frase}
        </span>
        <span aria-hidden className="ml-6 h-1.5 w-1.5 rounded-full bg-[#064EAE]" />
      </li>
    ))}
  </ul>
)

const NewsTicker = () => {
  return (
    <div className="border-t-4 border-[#0B3A8F] bg-white">
      <div className="overflow-hidden py-3" role="region" aria-label="Datos de la academia en movimiento">
        <div className="marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3">
          <Fila />
          <div className="motion-reduce:hidden">
            <Fila hidden />
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewsTicker
