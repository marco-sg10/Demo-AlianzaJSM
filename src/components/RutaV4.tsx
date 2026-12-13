import Eyebrow from './Eyebrow'
import SectionTitle from './SectionTitle'
import SectionContainer from './SectionContainer'

const RutaV4 = () => {
  const etapas = [
    {
      numero: '01',
      titulo: 'APRENDE',
      descripcion: 'Base técnica, hábitos y gusto por entrenar.',
      altura: 58
    },
    {
      numero: '02',
      titulo: 'COMPITE',
      descripcion: 'Partidos y torneos para medir el progreso.',
      altura: 72
    },
    {
      numero: '03',
      titulo: 'DESTACA',
      descripcion: 'Seguimiento de los perfiles que sobresalen.', // CONFIRMAR: promesa sin verificar con cliente
      altura: 86
    },
    {
      numero: '04',
      titulo: 'AVANZA',
      descripcion: 'Oportunidades dentro del club.', // CONFIRMAR: promesa sin verificar con cliente
      altura: 100,
      esMeta: true
    }
  ]

  return (
    <section 
      id="ruta" 
      className="scene relative bg-[#0A1230]"
      data-label="Ruta"
      aria-label="Ruta formativa"
    >
      {/* Fondo SVG cancha de fútbol */}
      <svg 
        className="absolute inset-0 pointer-events-none opacity-[0.07]" 
        style={{ zIndex: 0, maskImage: 'linear-gradient(90deg, transparent, #000 40%)' }}
        viewBox="0 0 1440 900"
        fill="none"
      >
        {/* Línea de medio campo vertical */}
        <line x1="720" y1="0" x2="720" y2="900" stroke="#8FB0FF" strokeWidth="1.5" />
        {/* Círculo central */}
        <circle cx="720" cy="450" r="210" stroke="#8FB0FF" strokeWidth="1.5" />
        {/* Arco de área */}
        <path d="M 720 300 Q 720 350 720 400" stroke="#8FB0FF" strokeWidth="1.5" />
      </svg>

      <SectionContainer className="py-12 lg:py-12 relative" style={{ zIndex: 1 }}>
        <div className="flex flex-col" style={{ minHeight: 'calc(100svh - 80px)', marginBlock: 'auto', gap: '40px' }}>
          {/* Bloque A - Cabecera */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-[56px] items-end">
            {/* Izquierda */}
            <div>
              <Eyebrow>
                RUTA FORMATIVA
              </Eyebrow>
              <SectionTitle className="mt-4">
                <span className="block whitespace-nowrap">UN CAMINO QUE EMPIEZA</span>
                <span className="block text-[#8FB0FF] whitespace-nowrap">EN EL CAMPO LA 10</span>
              </SectionTitle>
            </div>

            {/* Derecha */}
            <p className="font-sans text-[18px] font-normal leading-[1.65] text-[rgba(255,255,255,0.78)] max-w-[46ch]">
              Cuatro etapas pensadas para que cada niño avance a su ritmo.
              {/* // CONFIRMAR: "y, si tiene condiciones, llegue a ser visto por el club" - verificar con cliente */}
            </p>
          </div>

          {/* Bloque B - Escalera de progreso */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-end relative" style={{ minHeight: '360px' }}>
            {/* Línea vertical conectora (solo móvil) */}
            <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-[rgba(143,176,255,0.35)] lg:hidden" />
            
            {etapas.map((etapa, index) => (
              <div
                key={index}
                className={`stat-card rounded-[20px] p-7 flex flex-col relative group hover:-translate-y-1.5 transition-transform duration-300 ruta-stair-animate ruta-card-${index + 1}`}
                style={{ 
                  animationDelay: `${index * 120}ms`
                }}
              >
                {/* Número con contorno */}
                <span 
                  className={`font-display font-extrabold leading-[0.85] tracking-tight ${
                    etapa.esMeta 
                      ? 'text-[#8FB0FF]' 
                      : 'text-transparent'
                  } lg:text-[96px] text-[56px]`}
                  style={{
                    WebkitTextStroke: etapa.esMeta ? 'none' : '1.5px rgba(143,176,255,0.6)'
                  }}
                >
                  {etapa.numero}
                </span>

                {/* Nodo */}
                <div className="absolute top-7 right-7 w-[10px] h-[10px] rounded-full bg-[#8FB0FF] shadow-[0_0_12px_rgba(143,176,255,0.25)] lg:block hidden" />
                
                {/* Nodo móvil (izquierda) */}
                <div className="absolute top-7 left-7 w-[10px] h-[10px] rounded-full bg-[#8FB0FF] shadow-[0_0_12px_rgba(143,176,255,0.25)] lg:hidden" />

                {/* Línea conectora horizontal (solo desktop) */}
                {index < 3 && (
                  <div 
                    className="absolute top-[31px] right-[-10px] w-[20px] h-[1px] bg-[rgba(143,176,255,0.35)] hidden lg:block"
                    style={{ right: '-10px' }}
                  />
                )}

                {/* Contenido abajo */}
                <div className="mt-auto">
                  <h3 className="font-display font-bold uppercase tracking-[0.02em] text-white lg:text-[32px] text-[28px]">
                    {etapa.titulo}
                  </h3>
                  <p className="font-sans leading-[1.55] text-[rgba(255,255,255,0.78)] mt-2 lg:text-[16px] text-[14px]">
                    {etapa.descripcion}
                  </p>
                </div>

                {/* Etiqueta META para la tarjeta 04 */}
                {etapa.esMeta && (
                  <div className="absolute top-7 left-7 bg-[rgba(255,255,255,0.14)] px-3 py-1 rounded-[99px] lg:block hidden">
                    <span className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase text-white">
                      META
                    </span>
                  </div>
                )}

                {/* Etiqueta META móvil (derecha) */}
                {etapa.esMeta && (
                  <div className="absolute top-7 right-7 bg-[rgba(255,255,255,0.14)] px-3 py-1 rounded-[99px] lg:hidden">
                    <span className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase text-white">
                      META
                    </span>
                  </div>
                )}

                {/* Fondo especial para tarjeta 04 */}
                {etapa.esMeta && (
                  <div 
                    className="absolute inset-0 rounded-[20px] -z-10"
                    style={{
                      background: 'linear-gradient(160deg, #1E4FD8 0%, #12204F 70%) padding-box'
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Bloque C - Barra inferior */}
          <div className="border-t border-[rgba(143,176,255,0.18)] pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="font-sans text-[16px] text-[rgba(255,255,255,0.78)]">
              Cada categoría entrena en el Campo La 10, de lunes a sábado.
            </p>
            <a 
              href="#categorias"
              className="inline-flex items-center justify-center gap-[10px] h-[56px] px-[28px] rounded-[12px] whitespace-nowrap bg-transparent text-white font-semibold border-[1.5px] border-[rgba(255,255,255,0.55)] hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px]"
            >
              Ver categorías y horarios →
            </a>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}

export default RutaV4
