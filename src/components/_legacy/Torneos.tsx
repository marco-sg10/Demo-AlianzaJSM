const Torneos = () => {
  const torneos = [
    {
      nombre: 'Torneo Interacademias 2024',
      resultado: 'Participación destacada',
      imagen: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80',
      año: '2024'
    },
    {
      nombre: 'Copa Verano SJM',
      resultado: '[POR CONFIRMAR]',
      imagen: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80',
      año: '2024'
    },
    {
      nombre: 'Liga Infantil del Sur',
      resultado: '[POR CONFIRMAR]',
      imagen: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&q=80',
      año: '2023'
    }
  ];

  return (
    <section id="torneos" className="py-[56px] md:py-[96px] bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <h2 className="text-[28px] md:text-[40px] font-condensed font-bold text-[#082B63] text-center mb-4">
          Torneos y Competencias
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Participamos activamente en torneos locales y regionales para que nuestros alumnos ganen experiencia competitiva
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {torneos.map((torneo, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative h-48 bg-gray-100">
                <img
                  src={torneo.imagen}
                  alt={torneo.nombre}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-[#082B63] text-white text-xs px-3 py-1 rounded-full">
                  {torneo.año}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-condensed font-semibold text-[#082B63] mb-2">
                  {torneo.nombre}
                </h3>
                <p className="text-[#064EAE] text-sm font-medium">{torneo.resultado}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h3 className="text-xl font-condensed font-semibold text-[#082B63] mb-4 text-center">
            Nuestra Filosofía Competitiva
          </h3>
          <p className="text-gray-600 text-center max-w-3xl mx-auto leading-relaxed">
            Creemos que la competencia sana es fundamental para el desarrollo de nuestros alumnos. Participar en torneos les enseña valores como el respeto, el trabajo en equipo, la disciplina y el fair play. Cada competencia es una oportunidad de aprendizaje y crecimiento, tanto dentro como fuera del campo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Torneos;
