// Archivo de compatibilidad para imports legacy
// Re-exporta desde academia.ts para mantener compatibilidad
export { sede, formatPrecio, whatsappPrincipal } from './academia'

// Helper legacy para mensajes de WhatsApp
import { whatsappPrincipal as wp } from './academia'
export const mensajeWhatsapp = (mensaje: string) => {
  return `https://wa.me/${wp}?text=${encodeURIComponent(mensaje)}`
}
