import { categorias } from './academia'

export interface Alumno {
  id: number
  nombres: string
  apellidos: string
  categoriaId: string
  documento: string
  apoderado: string
  celular: string
  inicio: string
  vence: string
  estado: 'activo' | 'inactivo' | 'pendiente'
  pagos: Pago[]
}

export interface Pago {
  id: number
  monto: number
  fecha: string // ISO date
  hora: string // HH:mm
  descripcion: string
}

export const alumnosDemo: Alumno[] = [
  { id: 1, nombres: 'Mateo', apellidos: 'Quispe Ramos', categoriaId: '2014', documento: '81234567', apoderado: 'Rosa Ramos', celular: '987 112 334', inicio: '2026-03-02', vence: '2027-01-02', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-03-02', hora: '10:30', descripcion: 'Matrícula' }] },
  { id: 2, nombres: 'Diego', apellidos: 'Huamán Soto', categoriaId: '2012-2013', documento: '80991234', apoderado: 'Luis Huamán', celular: '984 220 118', inicio: '2026-01-15', vence: '2026-12-15', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-01-15', hora: '09:00', descripcion: 'Matrícula' }] },
  { id: 3, nombres: 'Alonso', apellidos: 'Cárdenas Vega', categoriaId: '2010', documento: '78441002', apoderado: 'Patricia Vega', celular: '976 441 902', inicio: '2025-08-01', vence: '2026-12-01', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2025-08-01', hora: '14:00', descripcion: 'Matrícula' }] },
  { id: 4, nombres: 'Thiago', apellidos: 'Mendoza Palomino', categoriaId: '2018', documento: '83440021', apoderado: 'Jorge Mendoza', celular: '965 330 221', inicio: '2026-02-10', vence: '2026-12-10', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-02-10', hora: '11:15', descripcion: 'Matrícula' }] },
  { id: 5, nombres: 'Gael', apellidos: 'Flores Ccama', categoriaId: '2020-2021', documento: '85100233', apoderado: 'María Ccama', celular: '991 778 540', inicio: '2026-04-06', vence: '2027-01-06', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-04-06', hora: '16:30', descripcion: 'Matrícula' }] },
  { id: 6, nombres: 'Adrián', apellidos: 'Paredes León', categoriaId: '2009', documento: '76882110', apoderado: 'Carmen León', celular: '956 210 884', inicio: '2026-03-20', vence: '2026-12-20', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-03-20', hora: '08:45', descripcion: 'Matrícula' }] },
  { id: 7, nombres: 'Ian', apellidos: 'Rojas Castillo', categoriaId: '2011', documento: '79003451', apoderado: 'Pedro Rojas', celular: '943 665 120', inicio: '2025-11-03', vence: '2026-11-03', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2025-11-03', hora: '10:00', descripcion: 'Matrícula' }] },
  { id: 8, nombres: 'Sebastián', apellidos: 'Vargas Núñez', categoriaId: '2016', documento: '82330098', apoderado: 'Lucía Núñez', celular: '988 014 773', inicio: '2026-06-01', vence: '2026-12-12', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-06-01', hora: '15:00', descripcion: 'Matrícula' }] },
  { id: 9, nombres: 'Nicolás', apellidos: 'Salas Gutiérrez', categoriaId: '2017', documento: '82991044', apoderado: 'Héctor Salas', celular: '970 552 309', inicio: '2026-05-18', vence: '2027-02-18', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-05-18', hora: '12:30', descripcion: 'Matrícula' }] },
  { id: 10, nombres: 'Emilio', apellidos: 'Chávez Ríos', categoriaId: '2022-2023', documento: '87221009', apoderado: 'Ana Ríos', celular: '962 881 445', inicio: '2026-07-09', vence: '2026-12-09', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-07-09', hora: '09:30', descripcion: 'Matrícula' }] },
  { id: 11, nombres: 'Joaquín', apellidos: 'Delgado Farfán', categoriaId: '2007-2008', documento: '74118820', apoderado: 'Gloria Farfán', celular: '955 019 662', inicio: '2025-04-14', vence: '2026-12-14', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2025-04-14', hora: '11:00', descripcion: 'Matrícula' }] },
  { id: 12, nombres: 'Bruno', apellidos: 'Aguilar Torres', categoriaId: '2019', documento: '84007651', apoderado: 'Raúl Aguilar', celular: '981 334 908', inicio: '2026-08-22', vence: '2027-01-22', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-08-22', hora: '14:15', descripcion: 'Matrícula' }] },
  { id: 13, nombres: 'Leonardo', apellidos: 'Pinto Meza', categoriaId: '2014', documento: '81556002', apoderado: 'Silvia Meza', celular: '993 441 217', inicio: '2026-01-08', vence: '2026-12-08', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-01-08', hora: '10:45', descripcion: 'Matrícula' }] },
  { id: 14, nombres: 'André', apellidos: 'Navarro Quispe', categoriaId: '2018', documento: '83667041', apoderado: 'Eva Quispe', celular: '974 228 650', inicio: '2026-09-01', vence: '2027-03-01', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-09-01', hora: '13:00', descripcion: 'Matrícula' }] },
  { id: 15, nombres: 'Mathías', apellidos: 'Cuba Herrera', categoriaId: '2012-2013', documento: '80123990', apoderado: 'Daniel Cuba', celular: '966 702 118', inicio: '2026-02-27', vence: '2026-12-27', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-02-27', hora: '16:00', descripcion: 'Matrícula' }] },
  { id: 16, nombres: 'Benjamín', apellidos: 'Loayza Campos', categoriaId: '2020-2021', documento: '85881276', apoderado: 'Teresa Campos', celular: '959 663 401', inicio: '2026-10-05', vence: '2026-12-16', estado: 'activo', pagos: [{ id: 1, monto: 150, fecha: '2026-10-05', hora: '09:15', descripcion: 'Matrícula' }] },
]

export const nombreCategoria = (id: string) => {
  const cat = categorias.find((cat) => cat.id === id)
  return cat?.nombre ?? cat?.id ?? id
}

export type EstadoMatricula = 'vigente' | 'por-vencer' | 'vencida'

export const estadoMatricula = (vence: string, hoy = new Date()): EstadoMatricula => {
  const fin = new Date(`${vence}T12:00:00`)
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
  const diff = Math.round((fin.getTime() - inicioHoy.getTime()) / 86_400_000)
  if (diff < 0) return 'vencida'
  if (diff <= 7) return 'por-vencer'
  return 'vigente'
}

export const etiquetaEstado: Record<EstadoMatricula, string> = {
  vigente: 'Vigente',
  'por-vencer': 'Por vencer',
  vencida: 'Vencida',
}

export const formatearFecha = (iso: string) => {
  const [year, month, day] = iso.split('-')
  return `${day}/${month}/${year}`
}
