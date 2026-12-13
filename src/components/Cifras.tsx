import { categorias, matricula, formatPrecio } from '../data/academia'

const Cifras = () => {
  const cifras = [
    { numero: String(categorias.length), label: 'Categorías' },
    { numero: '3', label: 'Turnos' },
    { numero: formatPrecio(matricula.costo), label: 'Matrícula' },
    { numero: '6', label: 'Días a la semana' },
  ]

  return (
    <section className="bg-[#082B63] py-14 md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-8 px-4 md:grid-cols-4 md:px-8">
        {cifras.map((cifra) => (
          <div key={cifra.label} className="text-center">
            <div className="mb-2 font-condensed text-[32px] font-bold text-white md:text-[44px]">{cifra.numero}</div>
            <div className="text-sm text-white/80 md:text-base">{cifra.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Cifras
