import NavbarNew from '../components/NavbarNew'
import HeroNew from '../components/HeroNew'
import TarjetaAcceso from '../components/_legacy/TarjetaAcceso'
import NewsTicker from '../components/_legacy/NewsTicker'
import { tarjetasAcceso } from '../config/siteConfig'

const HomePageNew = () => {
  return (
    <div className="min-h-screen bg-[#0A1230]">
      <NavbarNew />
      
      <main>
        {/* Hero Section */}
        <HeroNew />
        
        {/* NewsTicker - Marquee con escudo y texto continuo */}
        <NewsTicker />
        
        {/* Access Cards - Solapadas ligeramente con el final del hero */}
        <section className="relative z-20 -mt-16 px-6 md:px-12 lg:px-[48px]">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {tarjetasAcceso.map((tarjeta) => (
                <TarjetaAcceso key={tarjeta.id} tarjeta={tarjeta} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default HomePageNew
