import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const NavbarV4 = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [isScrolled, setIsScrolled] = useState(false)

  const menuItems = [
    { label: 'Programas', href: '#categorias' },
    { label: 'Ruta', href: '#ruta' },
    { label: 'Sede', href: '#sede' },
    { label: 'Matrícula', href: '#matricula' },
    { label: 'Informes', href: '#contacto' },
  ]

  // Detectar scroll para cambiar el fondo del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // IntersectionObserver para sección activa
  useEffect(() => {
    const sections = menuItems.map(item => document.querySelector(item.href))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id')
            if (id) setActiveSection(id)
          }
        })
      },
      { threshold: 0.5 }
    )

    sections.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section)
      })
    }
  }, [])

  // Cerrar drawer al hacer clic en un link
  const handleMenuClick = () => {
    setIsDrawerOpen(false)
  }

  return (
    <>
      <header 
        className={`nav fixed inset-x-0 top-0 z-[100] h-[80px] flex items-center transition-all duration-300 ${
          isScrolled 
            ? 'bg-[rgba(7,12,36,0.92)] backdrop-blur-[12px] border-b border-[#26305A]' 
            : ''
        }`}
      >
        <div className="mx-auto max-w-[1248px] px-6 w-full flex items-center justify-between gap-6">
          {/* Izquierda: escudo en cuadro blanco + texto */}
          <a 
            href="#inicio" 
            className="brand flex items-center gap-3 whitespace-nowrap"
            aria-label="Academia Oficial Alianza Lima SJM, inicio"
          >
            <div className="w-[48px] h-[48px] bg-white rounded-[8px] flex items-center justify-center">
              <svg 
                className="w-8 h-[36px]" 
                viewBox="0 0 38 44" 
                aria-hidden="true"
                fill="none"
              >
                <path d="M2 3h34v22c0 9-8 15-17 18C10 40 2 34 2 25z" fill="#fff"/>
                <g fill="#0B3A8F">
                  <rect x="6" y="6" width="4.2" height="30"/>
                  <rect x="14" y="6" width="4.2" height="33"/>
                  <rect x="21.8" y="6" width="4.2" height="33"/>
                  <rect x="29.6" y="6" width="3.4" height="30"/>
                </g>
              </svg>
            </div>
            <span className="grid leading-none">
              <small className="font-sans text-[13px] font-semibold tracking-[0.14em] uppercase text-[#BFD3FF]">
                ACADEMIA OFICIAL
              </small>
              <b className="font-display text-[24px] font-bold leading-none mt-1 text-white">
                Alianza Lima SJM
              </b>
            </span>
          </a>

          {/* Centro: menú */}
          <nav className="menu hidden md:flex gap-7 items-center" aria-label="Principal">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-sans text-[16px] font-medium text-white hover:text-sky transition-colors duration-200 ${
                  activeSection === item.href.slice(1) ? 'text-sky' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Derecha: botón CTA */}
          <a 
            href="#matricula" 
            className="font-sans h-[44px] px-5 text-[16px] font-semibold rounded-[12px] bg-[#8FB0FF] text-navy-950 inline-flex items-center justify-center gap-2.5 border-1.5px border-transparent cursor-pointer hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px]"
          >
            Inscríbete aquí
          </a>

          {/* Burger button (mobile) */}
          <button 
            className="burger md:hidden w-[44px] h-[44px] rounded-[10px] bg-[rgba(255,255,255,0.08)] border border-border cursor-pointer flex items-center justify-center"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={22} className="stroke-current" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <nav 
        className={`drawer fixed inset-y-[76px] left-0 right-0 z-75 bg-navy-950 px-8 py-[26px] gap-1 ${
          isDrawerOpen ? 'grid' : 'hidden'
        }`}
        aria-label="Menú móvil"
      >
        {menuItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={handleMenuClick}
            className="font-display text-[2.3rem] py-2 border-b border-border uppercase"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Close button for drawer (mobile) */}
      {isDrawerOpen && (
        <button
          className="fixed top-[88px] right-8 z-80 w-[46px] h-[46px] rounded-[10px] bg-[rgba(255,255,255,0.08)] border border-border cursor-pointer flex items-center justify-center"
          onClick={() => setIsDrawerOpen(false)}
          aria-label="Cerrar menú"
        >
          <X size={22} className="stroke-current" strokeWidth={1.8} />
        </button>
      )}
    </>
  )
}

export default NavbarV4
