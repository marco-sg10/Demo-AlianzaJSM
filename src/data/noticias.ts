export interface Noticia {
  id: string
  titulo: string
  resumen: string
  imagen: string
  fecha: string
  etiqueta: string
}

export const noticias: Noticia[] = [
  {
    id: 'matricula-2027',
    titulo: 'Matrícula y uniforme temporada 2027',
    resumen: 'La matrícula es S/ 380 e incluye el primer mes, el uniforme completo y la evaluación médica. Desde el segundo mes la mensualidad es S/ 180.',
    imagen: '/noticias/matricula-2027.jpg',
    fecha: '10 dic 2026',
    etiqueta: 'Matrícula',
  },
  {
    id: 'horario-lmv',
    titulo: 'Horarios de lunes, miércoles y viernes',
    resumen: 'Categorías 2007 a 2014. Tres turnos entre las 3:30 pm y las 7:00 pm en la sede de San Juan de Miraflores.',
    imagen: '/noticias/horario-lmv.jpg',
    fecha: '10 dic 2026',
    etiqueta: 'Horarios',
  },
  {
    id: 'horario-mjs',
    titulo: 'Horarios de martes, jueves y sábado',
    resumen: 'Categorías 2016 a 2023. Tres turnos entre las 4:30 pm y las 7:00 pm.',
    imagen: '/noticias/horario-mjs.jpg',
    fecha: '10 dic 2026',
    etiqueta: 'Horarios',
  },
]
