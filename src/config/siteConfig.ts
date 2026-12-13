// Configuración centralizada de la Academia Alianza Lima
// Editar este archivo para cambiar sedes, enlaces y textos

export interface Sede {
  id: string
  nombre: string
  url: string
  esPrincipal?: boolean
}

export interface TarjetaAcceso {
  id: string
  titulo: string
  imagen: string
  alt: string
  url: string
}

export interface MenuItem {
  label: string
  url?: string
  desplegable?: MenuItem[]
}

// Sedes de la academia
export const sedes: Sede[] = [
  {
    id: 'san-juan-de-miraflores',
    nombre: 'San Juan de Miraflores',
    url: '/sede/san-juan-de-miraflores',
    esPrincipal: true,
  },
  // Agregar más sedes aquí:
  // { id: 'otra-sede', nombre: 'Otra Sede', url: '/sede/otra-sede' },
]

// Tarjetas de acceso (Conoce la academia)
export const tarjetasAcceso: TarjetaAcceso[] = [
  {
    id: 'nosotros',
    titulo: 'Nuestra identidad',
    imagen: '/futbol_alianza.jpg', // 4:3, ~640x480
    alt: 'Nuestra identidad',
    url: '#nuestra-esencia',
  },
  {
    id: 'categorias',
    titulo: 'Categorías y horarios',
    imagen: '/conoce_academia.jpg', // 4:3, ~640x480
    alt: 'Categorías y horarios',
    url: '#categorias',
  },
  {
    id: 'sede',
    titulo: 'Nuestra sede',
    imagen: '/campus.jpg', // 4:3, ~640x480
    alt: 'Nuestra sede',
    url: '#sede',
  },
]

// Menú principal - 5 links con anclas
export const menuPrincipal: MenuItem[] = [
  {
    label: 'INICIO',
    url: '#inicio',
  },
  {
    label: 'NOSOTROS',
    url: '#nuestra-esencia',
  },
  {
    label: 'CATEGORÍAS',
    url: '#categorias',
  },
  {
    label: 'MATRÍCULA',
    url: '#matricula-verano',
  },
  {
    label: 'SEDE',
    url: '#sede',
  },
]

// Menú de acciones - Eliminado (solo CTA en navbar)
export const menuAcciones: MenuItem[] = []

// Textos del hero
export const heroConfig = {
  tituloPrincipal: 'ACADEMIA ALIANZA LIMA',
  tituloSecundario: 'SEDE SAN JUAN DE MIRAFLORES',
  imagenHero: '/hero-sede.jpg', // ~1920x1080, WebP/AVIF
  altHero: 'Jugadores de la Academia Alianza Lima con camiseta oficial',
}

// Información de la academia
export const academiaInfo = {
  nombre: 'Academia Alianza Lima',
  sedePrincipal: 'San Juan de Miraflores',
  telefono: '+51 1 234 5678',
  email: 'academia@alianzalima.com.pe',
}
