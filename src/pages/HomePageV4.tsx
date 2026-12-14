import NavbarV4 from '../components/NavbarV4'
import HeroV4 from '../components/HeroV4'
import IdentidadV4 from '../components/IdentidadV4'
import CategoriasV4 from '../components/CategoriasV4'
import RutaV4 from '../components/RutaV4'
import ExperienciaV4 from '../components/ExperienciaV4'
import MatriculaV4 from '../components/MatriculaV4'
import SedeV4 from '../components/SedeV4'
import ContactoV4 from '../components/ContactoV4'
import FAQV4 from '../components/FAQV4'
import FooterV4 from '../components/FooterV4'
import SceneNav from '../components/SceneNav'
import { BuscadorProvider } from '../context/BuscadorContext'
import { useScrollReveal } from '../hooks/useScrollReveal'

const HomePageV4 = () => {
  useScrollReveal()
  
  const scenes = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'identidad', label: 'Identidad' },
    { id: 'categorias', label: 'Programas' },
    { id: 'ruta', label: 'Ruta' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'matricula', label: 'Matrícula' },
    { id: 'sede', label: 'Sede' },
    { id: 'contacto', label: 'Contacto' },
    { id: 'faq-footer', label: 'FAQ' },
  ]

  return (
    <BuscadorProvider>
      <NavbarV4 />
      <main>
        <HeroV4 />
        <IdentidadV4 />
        <CategoriasV4 />
        <RutaV4 />
        <ExperienciaV4 />
        <MatriculaV4 />
        <SedeV4 />
        <ContactoV4 />
        <section id="faq-footer" className="scene no-snap flex flex-col" style={{ height: 'calc(100svh - 80px)', minHeight: '640px' }}>
          <FAQV4 />
          <FooterV4 />
        </section>
      </main>
      <SceneNav scenes={scenes} />
    </BuscadorProvider>
  )
}

export default HomePageV4
