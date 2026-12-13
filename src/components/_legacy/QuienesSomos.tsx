const QuienesSomos = () => {
  return (
    <section id="nosotros" className="py-[56px] md:py-[96px] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <h2 className="text-[28px] md:text-[40px] font-condensed font-bold text-[#082B63] text-center mb-4">
          Quiénes Somos
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          La Academia de Fútbol Alianza Lima SJM es un espacio dedicado a la formación deportiva integral de niños y jóvenes, transmitiendo los valores y la pasión del club más querido del Perú.
        </p>

        {/* Historia */}
        <div className="mb-16">
          <h3 className="text-2xl font-condensed font-semibold text-[#082B63] mb-4">Nuestra Historia</h3>
          <p className="text-gray-600 leading-relaxed max-w-3xl">
            La sede de San Juan de Miraflores entrena a menores en Campo La 10, Vargas Machuca 211, al lado del Instituto Gilda. La temporada de verano 2027 ya publicó horarios, matrícula y uniforme.
          </p>
        </div>

        {/* Misión, Visión, Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-[#F5F7FA] p-6 rounded-xl">
            <h3 className="text-xl font-condensed font-semibold text-[#082B63] mb-3">Misión</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Formar jóvenes talentos en el fútbol, desarrollando sus habilidades técnicas y físicas, mientras inculcamos valores de disciplina, respeto y trabajo en equipo que les sirvan en todas las áreas de su vida.
            </p>
          </div>
          
          <div className="bg-[#F5F7FA] p-6 rounded-xl">
            <h3 className="text-xl font-condensed font-semibold text-[#082B63] mb-3">Visión</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Ser la academia de fútbol referente en el sur de Lima, reconocida por la calidad de nuestra formación deportiva y por el desarrollo integral de nuestros alumnos, preparándolos para alcanzar sus metas deportivas y personales.
            </p>
          </div>
          
          <div className="bg-[#F5F7FA] p-6 rounded-xl">
            <h3 className="text-xl font-condensed font-semibold text-[#082B63] mb-3">Valores</h3>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>• Disciplina y compromiso</li>
              <li>• Respeto hacia compañeros y entrenadores</li>
              <li>• Trabajo en equipo</li>
              <li>• Perseverancia y esfuerzo</li>
              <li>• Honestidad y fair play</li>
            </ul>
          </div>
        </div>

        {/* Objetivo de formación */}
        <div className="bg-[#082B63] text-white p-8 rounded-xl">
          <h3 className="text-2xl font-condensed font-semibold mb-4 text-center">Nuestro Objetivo</h3>
          <p className="text-white/90 text-center max-w-3xl mx-auto leading-relaxed">
            Desarrollar el potencial de cada alumno a través de una metodología profesional adaptada a cada edad, enfocándonos no solo en las habilidades futbolísticas, sino también en la formación de personas íntegras con valores que les permitan destacar tanto dentro como fuera del campo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuienesSomos;
