import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const menuItems = [
  { name: 'Nosotros', href: '/#nosotros' },
  { name: 'Categorías', href: '/#categorias' },
  { name: 'Matrícula', href: '/#matricula-verano' },
  { name: 'Uniformes', href: '/#uniformes' },
  { name: 'Noticias', href: '/#noticias' },
  { name: 'Cómo llegar', href: '/#como-llegar' },
  { name: 'Contacto', href: '/#contacto' },
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const solid = scrolled || menuOpen

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  }

  const mobileMenuVariants = {
    closed: { opacity: 0, height: 0 },
    open: { opacity: 1, height: 'auto' },
  }

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={navVariants}
      transition={{ duration: 0.4 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-white/95 shadow-lg backdrop-blur-md' : 'bg-gradient-to-b from-[#082B63]/80 to-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex h-[80px] items-center justify-between gap-6 md:h-[90px]">
          {/* Logo */}
          <motion.a
            href="/#inicio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-5"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-lg">
              <img src="/escudo-alianza.svg" alt="" className="h-11 w-auto" width={44} height={56} />
            </span>
            <span className={`hidden font-condensed text-2xl font-bold sm:block md:text-3xl ${solid ? 'text-[#082B63]' : 'text-white'}`}>
              Academia Alianza SJM
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 xl:flex">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -2 }}
                className={`relative px-4 py-2 text-sm font-medium transition-colors hover:text-[#064EAE] ${solid ? 'text-gray-700' : 'text-white'}`}
              >
                {item.name}
                <motion.span
                  className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#064EAE]"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 xl:flex">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Link
                to="/admin"
                className={`relative shrink-0 rounded-xl px-5 py-3 text-sm font-medium transition-colors hover:bg-gray-100 ${solid ? 'text-gray-600' : 'text-white/90'}`}
              >
                Admin
              </Link>
            </motion.div>
            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              href="/#matricula-verano"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group relative shrink-0 overflow-hidden rounded-2xl bg-[#064EAE] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#082B63] hover:shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-2">
                Inscríbete
                <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#064EAE] to-[#082B63]"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.95 }}
            className={`relative flex h-12 w-12 items-center justify-center rounded-xl xl:hidden ${solid ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'}`}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="border-t border-gray-100 bg-white/95 backdrop-blur-md xl:hidden"
          >
            <nav className="flex flex-col space-y-1 px-6 py-6">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ x: 5 }}
                  className="group flex items-center justify-between py-4 font-medium text-gray-700 transition-colors hover:text-[#064EAE]"
                >
                  {item.name}
                  <ChevronRight size={18} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-4 border-t border-gray-100"
              >
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 font-medium text-gray-500 transition-colors hover:text-[#064EAE]"
                >
                  Admin
                  <ChevronRight size={18} className="opacity-0 transition-opacity hover:opacity-100" />
                </Link>
              </motion.div>
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                href="/#matricula-verano"
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 rounded-2xl bg-[#064EAE] px-8 py-4 text-center font-semibold text-white shadow-lg transition-all hover:bg-[#082B63]"
              >
                Inscríbete
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
