import { cifras } from '../data/estadisticas'

const Estadisticas = () => {
  return (
    <section className="bg-navy-800 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-8">
        <div className="flex items-center justify-center gap-4 md:gap-12 flex-wrap">
          {cifras.map((stat, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="text-center">
                <p className="font-display text-display-lg font-bold text-sky leading-none">
                  {stat.numero}
                </p>
                <p className="font-condensed text-small font-semibold uppercase tracking-wider text-white/80 mt-2">
                  {stat.label}
                </p>
              </div>
              {index < cifras.length - 1 && (
                <div className="hidden md:block w-[1px] h-12 bg-white/20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Estadisticas
