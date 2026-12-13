import { noticias } from '../data/noticias'

// TODO: Descomentar cuando haya noticias reales
const showNews = false

const NoticiasV4 = () => {
  if (!showNews) return null

  return (
    <section 
      id="noticias" 
      className="flow snap-start bg-navy-900 py-16 md:py-24"
      aria-label="Noticias"
    >
      <div className="mx-auto max-w-[1320px] px-8">
        <div className="eyebrow label text-sky flex items-center gap-3 flex-wrap">
          <span className="w-10 h-1 bg-[linear-gradient(90deg,var(--bright)0_50%,#fff50%100%)]" />
          Noticias
        </div>
        <h2 className="font-display font-normal text-[clamp(2.3rem,min(4.8vw,8.4vh),4.4rem)] leading-[0.95] tracking-[0.01em] text-wrap-balance uppercase mt-4">
          Lo último de la academia
        </h2>
        <div className="news grid grid-cols-1fr_1fr_1fr gap-4 mt-6">
          {noticias.map((noticia) => (
            <article key={noticia.id} className="post">
              <div className="img relative rounded-[18px] overflow-hidden border border-border aspect-[16/11] bg-navy-800">
                {/* Placeholder SVG para imagen */}
                <svg viewBox="0 0 400 275" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                  <rect width="400" height="275" fill="#0B3A8F"/>
                  <circle cx="300" cy="80" r="60" fill="#8FB4FF" opacity="0.3"/>
                  <path d="M0 210 L140 160 L260 200 L400 150 V275 H0Z" fill="#0A1230"/>
                </svg>
                <span className="lab absolute top-3 left-3 px-2.5 py-1 rounded-[99px] bg-[rgba(11,58,143,0.9)] backdrop-blur-[8px] text-[11px] font-semibold tracking-[0.1em] uppercase text-white">
                  {noticia.etiqueta}
                </span>
              </div>
              <time className="text-[rgba(255,255,255,0.74)] text-[0.88rem] mt-3 block">
                {noticia.fecha}
              </time>
              <h4 className="font-condensed text-[1.3rem] font-bold leading-[1.2] mt-1">
                {noticia.titulo}
              </h4>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NoticiasV4
