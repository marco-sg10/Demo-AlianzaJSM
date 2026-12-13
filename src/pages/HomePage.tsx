import NavbarNew from '../components/NavbarNew'
import HeroNew from '../components/HeroNew'
import TarjetaAcceso from '../components/_legacy/TarjetaAcceso'
import ComoEmpezar from '../components/ComoEmpezar'
import Sede from '../components/Sede'
import NewsTicker from '../components/_legacy/NewsTicker'
import IdentidadYRutaFormativa from '../components/IdentidadYRutaFormativa'
import EncuentraCategoria from '../components/EncuentraCategoria'
import Experiencia from '../components/Experiencia'
import MatriculaVerano from '../components/MatriculaVerano'
import Noticias from '../components/Noticias'
import PreguntasFrecuentes from '../components/PreguntasFrecuentes'
import CTAContacto from '../components/CTAContacto'
import WhatsAppFloat from '../components/WhatsAppFloat'
import Footer from '../components/Footer'
import { tarjetasAcceso } from '../config/siteConfig'

const HomePage = () => {
  return (
    <>
      <NavbarNew />
      <main>
        {/* Nueva sección superior: Hero + Tarjetas */}
        <HeroNew />
        <section className="relative z-20 bg-[#0A1230] px-8 py-16 md:py-24">
          <div className="mx-auto max-w-[1320px]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tarjetasAcceso.map((tarjeta) => (
                <TarjetaAcceso key={tarjeta.id} tarjeta={tarjeta} />
              ))}
            </div>
          </div>
        </section>

        {/* Cómo empezar */}
        <ComoEmpezar />

        {/* Sede con mapa */}
        <Sede />

        {/* NewsTicker en fondo blanco */}
        <div className="bg-white">
          <NewsTicker />
        </div>

        {/* Contenido original mantenido */}
        <IdentidadYRutaFormativa />
        <EncuentraCategoria />
        <Experiencia />
        <MatriculaVerano />
        <Noticias />
        <PreguntasFrecuentes />
        <CTAContacto />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default HomePage
