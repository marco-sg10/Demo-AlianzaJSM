// Archivo de compatibilidad para imports legacy
// Re-exporta desde academia.ts para mantener compatibilidad
import { categorias, buscarCategoriaPorAnio, grupos, type Categoria, type Grupo, type Turno } from './academia'
export { categorias, buscarCategoriaPorAnio, grupos, type Categoria, type Grupo, type Turno }

// Re-exportar gruposHorario para compatibilidad legacy
export const gruposHorario = grupos
