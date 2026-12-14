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

  // Cerrar drawer con Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false)
    }
    if (isDrawerOpen) {
      window.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen])

  return (
    <>
      <header 
        className={`nav fixed inset-x-0 top-0 z-[100] flex items-center transition-all duration-300 ${
          isScrolled 
            ? 'bg-[rgba(7,12,36,0.92)] backdrop-blur-[12px] border-b border-[#26305A]' 
            : ''
        }`}
        style={{ height: '80px' }}
      >
        <div className="mx-auto max-w-[1248px] px-6 w-full flex items-center justify-between gap-6">
          {/* Izquierda: escudo en cuadro blanco + texto */}
          <a 
            href="#inicio" 
            className="brand flex items-center gap-3 whitespace-nowrap"
            aria-label="Academia Oficial Alianza Lima SJM, inicio"
          >
            <div className="w-[48px] h-[48px] md:w-[48px] md:h-[48px] bg-white rounded-[8px] flex items-center justify-center" style={{ width: '40px', height: '40px' }}>
              <svg 
                className="w-8 h-[36px]" 
                style={{ width: '32px', height: '30px' }}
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
              <small className="font-sans text-[13px] font-semibold tracking-[0.14em] uppercase text-[#BFD3FF] hidden sm:block">
                ACADEMIA OFICIAL
              </small>
              <b className="font-display text-[24px] font-bold leading-none mt-1 text-white" style={{ fontSize: '18px' }}>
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
            className="font-sans inline-flex items-center justify-center h-[44px] px-[22px] text-[16px] font-semibold rounded-[12px] bg-[#8FB0FF] text-navy-950 gap-2.5 border-1.5px border-transparent cursor-pointer hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px] md:hidden"
            style={{ height: '40px', padding: '0 14px', fontSize: '14px', whiteSpace: 'nowrap', lineHeight: '40px' }}
          >
            <span className="hidden sm:inline">Inscríbete aquí</span>
            <span className="sm:hidden">Inscríbete</span>
          </a>

          <a 
            href="#matricula" 
            className="font-sans inline-flex items-center justify-center h-[44px] px-[22px] text-[16px] font-semibold rounded-[12px] bg-[#8FB0FF] text-navy-950 gap-2.5 border-1.5px border-transparent cursor-pointer hover:bg-[#A9C4FF] hover:-translate-y-0.5 transition-all duration-250 focus:outline-none focus:outline-[2px] focus:outline-[#BFD3FF] focus:outline-offset-[3px] hidden md:block"
            style={{ lineHeight: '44px' }}
          >
            Inscríbete aquí
          </a>

          {/* Burger button (mobile) */}
          <button 
            className="burger md:hidden w-[44px] h-[44px] rounded-[10px] bg-[rgba(255,255,255,0.08)] border border-border cursor-pointer flex items-center justify-center"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={isDrawerOpen}
          >
            <Menu size={22} className="stroke-current" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* Mobile drawer - fullscreen */}
      <nav 
        className={`fixed inset-0 z-[200] bg-[#070C24] transition-opacity duration-200 ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Menú móvil"
      >
        <div className="flex flex-col h-full px-6 py-20">
          <button
            className="absolute top-6 right-6 w-[44px] h-[44px] rounded-[10px] bg-[rgba(255,255,255,0.08)] border border-border cursor-pointer flex items-center justify-center"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={22} className="stroke-current" strokeWidth={1.8} />
          </button>
          
          <div className="flex-1 flex flex-col justify-center gap-2">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMenuClick}
                className="font-display text-[24px] font-bold text-white py-4 hover:text-[#8FB0FF] transition-colors"
                style={{ height: '56px', display: 'flex', alignItems: 'center' }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#matricula"
            onClick={handleMenuClick}
            className="font-sans h-[56px] px-6 text-[16px] font-semibold rounded-[12px] bg-[#8FB0FF] text-navy-950 inline-flex items-center justify-center gap-2.5 hover:bg-[#A9C4FF] transition-colors"
          >
            Inscríbete aquí
          </a>
        </div>
      </nav>
    </>
  )
}

export default NavbarV4
