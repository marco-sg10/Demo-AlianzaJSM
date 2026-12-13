import { sede, formatPrecio } from '../data/sede'

const Uniformes = () => {
  return (
    <section id="uniformes" className="bg-[#F5F7FA] py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <h2 className="mb-4 text-center font-condensed text-[28px] font-bold text-[#082B63] md:text-[40px]">
          Uniforme 2027
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          El uniforme completo entra en la matrícula de {formatPrecio(sede.matricula)}. La imagen del afiche es referencial.
        </p>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <img
            src="/noticias/matricula-2027.jpg"
            alt="Uniforme referencial de la temporada 2027"
            className="w-full rounded-xl shadow-md"
          />
          <div className="rounded-xl bg-white p-6 shadow-md md:p-8">
            <h3 className="mb-4 font-condensed text-2xl font-semibold text-[#082B63]">Qué lleva el alumno</h3>
            <ul className="space-y-3 text-gray-700">
              <li>Camiseta, short y medias de la academia</li>
              <li>Chaleco de entrenamiento</li>
              <li>Bolsa de entrenamiento</li>
              <li>Carnet de ingreso</li>
            </ul>
            <p className="mt-6 text-sm text-gray-600">
              Los entrenadores cuentan con licencia FIFA y están avalados por la FPF. Las prácticas son en grass sintético.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Uniformes
