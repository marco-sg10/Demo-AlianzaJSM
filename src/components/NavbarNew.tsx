import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X, Menu, ChevronDown } from 'lucide-react'
import { menuPrincipal, menuAcciones } from '../config/siteConfig'
import { mensajeWhatsapp } from '../data/sede'

const NavbarNew = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<string>('inicio')
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // IntersectionObserver para menú activo
  useEffect(() => {
    const sections = ['inicio', 'categorias', 'matricula-verano', 'experiencia', 'sede']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeDropdown && dropdownRefs.current[activeDropdown]) {
        const dropdown = dropdownRefs.current[activeDropdown]
        if (!dropdown?.contains(event.target as Node)) {
          setActiveDropdown(null)
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [activeDropdown])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setActiveDropdown(null)
      setMobileMenuOpen(false)
    }
  }

  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label)
  }

  const NavItem = ({ item, isAction = false }: { item: any; isAction?: boolean }) => {
    const hasDropdown = item.desplegable && item.desplegable.length > 0
    const isActive = activeDropdown === item.label
    const isSectionActive = !hasDropdown && item.url?.startsWith('#') && activeSection === item.url.slice(1)

    return (
      <div
        ref={(el) => { if (hasDropdown) dropdownRefs.current[item.label] = el }}
        className="relative"
        onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
        onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
      >
        {hasDropdown ? (
          <button
            onClick={() => toggleDropdown(item.label)}
            className={`flex items-center gap-[6px] px-4 py-2 text-[16px] font-medium whitespace-nowrap transition-colors ${
              isAction
                ? 'text-white hover:text-[#8FB4FF]'
                : 'text-white hover:text-[#8FB4FF]'
            }`}
            aria-expanded={isActive}
            aria-haspopup="true"
          >
            {item.label}
            <ChevronDown size={14} className={`transition-transform ${isActive ? 'rotate-180' : ''}`} />
          </button>
        ) : (
          <Link
            to={item.url || '#'}
            className={`px-4 py-2 text-[16px] font-medium whitespace-nowrap transition-colors relative ${
              isAction
                ? 'text-white hover:text-[#8FB4FF]'
                : 'text-white hover:text-[#8FB4FF]'
            } ${isSectionActive ? 'after:content-[""] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[2px] after:bg-[#8FB4FF]' : ''}`}
          >
            {item.label}
          </Link>
        )}

        {hasDropdown && isActive && (
          <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-lg bg-[#0A1230] py-2 shadow-xl">
            {item.desplegable.map((subItem: any) => (
              <Link
                key={subItem.label}
                to={subItem.url || '#'}
                className="block px-4 py-3 text-sm font-medium text-white hover:bg-[#0B3A8F] transition-colors"
                onClick={() => setActiveDropdown(null)}
              >
                {subItem.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Desktop Navbar */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-navy-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        onKeyDown={handleKeyDown}
        style={{
          '--alianza-bright': '#1456C8',
        } as React.CSSProperties}
      >
        <div className="w-full px-8">
          <div className="flex h-[72px] items-center justify-between gap-8 mx-auto max-w-[1320px]">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-4 shrink-0"
            >
              <img
                src="/escudo-alianza.svg"
                alt="Escudo Alianza Lima"
                className="h-10 w-auto"
                width={40}
                height={40}
              />
              <div className="hidden sm:block">
                <p className="font-condensed text-[24px] font-extrabold leading-tight text-white whitespace-nowrap">
                  Alianza Lima SJM
                </p>
              </div>
            </Link>

            {/* Main Menu */}
            <nav className="hidden lg:flex items-center gap-[32px]">
              {menuPrincipal.map((item) => (
                <NavItem key={item.label} item={item} />
              ))}
            </nav>


            {/* CTA Button */}
            <a
              href={mensajeWhatsapp('Hola, quiero agendar una clase de prueba')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 rounded-base border-2 border-white px-5 h-[44px] text-[15px] font-semibold text-white transition-all hover:bg-white hover:text-navy-900 whitespace-nowrap"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Clase de prueba
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white lg:hidden shrink-0"
              aria-label="Abrir menú"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Franja Alianza azul/blanco */}
        <div 
          className="absolute left-0 right-0 bottom-0 h-[6px] md:h-[6px]"
          style={{
            background: 'linear-gradient(90deg, var(--alianza-bright) 0 50%, #fff 50% 100%)',
          }}
        />

        {/* Variante comentada: bandas verticales alternadas estilo camiseta */}
        {/* 
        <div 
          className="absolute left-0 right-0 bottom-0 h-[6px] md:h-[6px]"
          style={{
            background: 'repeating-linear-gradient(90deg, var(--alianza-bright) 0 48px, #fff 48px 96px)',
          }}
        />
        */}
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#0A1230] lg:hidden"
          onKeyDown={handleKeyDown}
        >
          <div className="flex h-[72px] items-center justify-between px-6 md:px-12">
            <Link
              to="/"
              className="flex items-center gap-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              <img
                src="/escudo-alianza.svg"
                alt="Escudo Alianza Lima"
                className="h-10 w-auto"
                width={40}
                height={40}
              />
              <div>
                <p className="font-condensed text-[24px] font-extrabold leading-tight text-white">
                  Alianza Lima SJM
                </p>
              </div>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white"
              aria-label="Cerrar menú"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col px-6 py-8 md:px-12">
            {/* Main Menu */}
            <div className="mb-8 space-y-4">
              {menuPrincipal.map((item) => (
                <div key={item.label}>
                  {item.desplegable ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex w-full items-center justify-between py-3 text-sm font-bold uppercase text-white"
                        aria-expanded={activeDropdown === item.label}
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {activeDropdown === item.label && (
                        <div className="ml-4 space-y-2">
                          {item.desplegable.map((subItem: any) => (
                            <Link
                              key={subItem.label}
                              to={subItem.url || '#'}
                              className="block py-2 text-sm font-medium text-white/80 hover:text-white"
                              onClick={() => {
                                setActiveDropdown(null)
                                setMobileMenuOpen(false)
                              }}
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.url || '#'}
                      className="block py-3 text-sm font-bold uppercase text-white"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Actions Menu */}
            <div className="space-y-4 border-t border-white/10 pt-8">
              {menuAcciones.map((item) => (
                <div key={item.label}>
                  {item.desplegable ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex w-full items-center justify-between py-3 text-sm font-bold uppercase text-[#8FB4FF]"
                        aria-expanded={activeDropdown === item.label}
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {activeDropdown === item.label && (
                        <div className="ml-4 space-y-2">
                          {item.desplegable.map((subItem: any) => (
                            <Link
                              key={subItem.label}
                              to={subItem.url || '#'}
                              className="block py-2 text-sm font-medium text-white/80 hover:text-[#8FB4FF]"
                              onClick={() => {
                                setActiveDropdown(null)
                                setMobileMenuOpen(false)
                              }}
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.url || '#'}
                      className="block py-3 text-sm font-bold uppercase text-[#8FB4FF]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  )
}

export default NavbarNew
