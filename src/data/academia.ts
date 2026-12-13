// Fuente única de datos para la Academia Oficial Alianza Lima SJM
// TODAS las secciones deben leer de aquí para evitar duplicación de datos

export const TEMPORADA = 2027

export interface Turno {
  n: number
  hora: string
  categorias: string[]
}

export interface Grupo {
  id: string
  dias: string
  corto: string
  turnos: Turno[]
  // Propiedades legacy para compatibilidad
  titulo?: string
  categorias?: Categoria[] // Opcional, se asigna después de derivar categorías
}

export interface Categoria {
  id: string
  nombre: string
  anioMin: number
  anioMax: number
  horario: string
  dias: string
  turno: string
  edad?: string // Se deriva automáticamente
}

// Grupos de horarios (fuente de verdad)
export const grupos: Grupo[] = [
  {
    id: 'lmv',
    dias: 'Lunes · Miércoles · Viernes',
    corto: 'Lun-Mié-Vie',
    titulo: 'Lunes · Miércoles · Viernes', // Compatibilidad legacy
    turnos: [
      { n: 1, hora: '3:30 pm - 5:00 pm', categorias: ['2009', '2007-2008'] },
      { n: 2, hora: '4:30 pm - 6:00 pm', categorias: ['2010', '2011'] },
      { n: 3, hora: '5:30 pm - 7:00 pm', categorias: ['2014', '2012-2013'] }
    ]
  },
  {
    id: 'mjs',
    dias: 'Martes · Jueves · Sábado',
    corto: 'Mar-Jue-Sáb',
    titulo: 'Martes · Jueves · Sábado', // Compatibilidad legacy
    turnos: [
      { n: 1, hora: '4:30 pm - 6:00 pm', categorias: ['2020-2021', '2018'] },
      { n: 2, hora: '5:30 pm - 7:00 pm', categorias: ['2022-2023', '2019'] },
      { n: 3, hora: '5:30 pm - 7:00 pm', categorias: ['2017', '2016'] }
    ]
  }
]

// Derivar lista plana de categorías desde grupos
export const categorias: Categoria[] = grupos.flatMap(grupo =>
  grupo.turnos.flatMap(turno =>
    turno.categorias.map(catId => {
      const [min, max] = catId.includes('-') ? catId.split('-').map(Number) : [Number(catId), Number(catId)]
      return {
        id: catId,
        nombre: catId,
        anioMin: min,
        anioMax: max,
        horario: turno.hora,
        dias: grupo.dias,
        turno: `${nOrdinal(turno.n)} turno`,
        edad: calcularEdad(min, max)
      }
    })
  )
)

// Agregar categorías derivadas a cada grupo para compatibilidad legacy
grupos.forEach(grupo => {
  grupo.categorias = categorias.filter(cat => cat.dias === grupo.dias)
})

// Derivar contador de categorías
export const totalCategorias = categorias.length

// Derivar rango de edades (año actual de temporada - año de nacimiento)
const edades = categorias.flatMap(cat => {
  const edadMin = TEMPORADA - cat.anioMax
  const edadMax = TEMPORADA - cat.anioMin
  return [edadMin, edadMax]
})
export const rangoEdades = `${Math.min(...edades)} a ${Math.max(...edades)} años`

// Helper para calcular edad de una categoría
function calcularEdad(anioMin: number, anioMax: number): string {
  const edadMin = TEMPORADA - anioMax
  const edadMax = TEMPORADA - anioMin
  if (edadMin === edadMax) return `${edadMin} años`
  return `${edadMin} y ${edadMax} años en ${TEMPORADA}`
}

// Helper para números ordinales
function nOrdinal(n: number): string {
  if (n === 1) return '1.er'
  if (n === 2) return '2.º'
  if (n === 3) return '3.er'
  return `${n}.º`
}

// Datos de matrícula
export const matricula = {
  costo: 380,
  incluye: [
    'Primer mes de entrenamiento',
    'Uniforme completo (camiseta, short, medias)',
    'Chaleco de entrenamiento',
    'Bolsa de entrenamiento',
    'Carnet de ingreso',
    'Ficha de datos',
    'Guía de alimentación',
    'Guía de evaluación'
  ],
  evaluacionMedica: [
    'Electrocardiograma',
    'Chequeo general',
    'Examen de hemoglobina'
  ],
  mensualidad: 180,
  notaMensualidad: 'Desde el 2.º mes',
  trabajaTodoElAnio: true,
  requisitos: [
    'Copia de DNI',
    '2 fotos tamaño carnet'
  ],
  notaUniforme: 'Nota: el uniforme mostrado es imagen referencial'
}

// Diferenciales
export const diferenciales = [
  'Entrenadores con licencia FIFA y avalados por la FPF',
  'Campos en excelente estado (grass sintético)',
  'Evaluación médica incluida',
  'Trabajamos todo el año'
]

// Teléfonos y WhatsApp
export const telefonos = [
  { mostrar: '946 171 857', marcar: '51946171857' },
  { mostrar: '960 612 592', marcar: '51960612592' },
  { mostrar: '977 650 737', marcar: '51977650737' }
]

// WhatsApp principal (para botón flotante)
export const whatsappPrincipal = telefonos[0].marcar

// Datos de sede
export const sede = {
  nombre: 'Campo La 10',
  direccion: 'Vargas Machuca 211',
  distrito: 'San Juan de Miraflores',
  referencia: 'Al lado del Instituto Gilda',
  mapaLink: 'https://www.google.com/maps/search/?api=1&query=Vargas+Machuca+211+San+Juan+de+Miraflores',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Vargas+Machuca+211+San+Juan+de+Miraflores', // Compatibilidad legacy
  whatsapp: whatsappPrincipal, // Compatibilidad legacy
  telefonos: telefonos, // Compatibilidad legacy (array de objetos con mostrar/marcar)
  telefonosConFormato: telefonos, // Compatibilidad legacy (array de objetos con mostrar/marcar)
  // Propiedades legacy para matrícula
  matricula: matricula.costo,
  mensualidad: matricula.mensualidad,
  // Propiedades legacy para horarios
  horarioGeneral: 'De 2:30 pm a 7:00 pm',
  dias: 'Lunes a sábado',
  // Propiedades legacy para CTA
  ctaPrincipal: 'Inscríbete',
  redes: {
    facebook: 'https://facebook.com/TODO-CLIENTE',
    instagram: 'https://instagram.com/TODO-CLIENTE',
    tiktok: 'https://tiktok.com/TODO-CLIENTE',
    youtube: 'https://youtube.com/TODO-CLIENTE',
  }
}

// Identidad
export const identidad = {
  nombre: 'Academia Oficial Alianza Lima SJM',
  etiquetas: ['Sede oficial – San Juan de Miraflores', 'Entrenamiento de menores'],
  temporada: `Verano ${TEMPORADA}`,
  lema: 'Se juega con el corazón. Se crece con el club.'
}

// Helper para buscar categoría por año de nacimiento
export const buscarCategoriaPorAnio = (anio: number): Categoria | null =>
  categorias.find((cat) => anio >= cat.anioMin && anio <= cat.anioMax) ?? null

// Helper para formatear precio
export const formatPrecio = (precio: number): string => `S/ ${precio.toFixed(2)}`
