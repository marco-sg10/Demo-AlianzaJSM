// Hook de analítica para rastrear eventos
// TODO-CLIENTE: Integrar con Google Analytics u otra plataforma

export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // En producción, esto enviaría datos a Google Analytics, Mixpanel, etc.
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, properties)
  }
  
  // Para desarrollo, log en consola
  console.log('[Analytics]', eventName, properties)
}

export const trackCTAClick = (ctaName: string, location: string) => {
  trackEvent('cta_click', {
    cta_name: ctaName,
    location,
  })
}

export const trackWhatsAppClick = (location: string) => {
  trackEvent('whatsapp_click', {
    location,
  })
}

export const trackCategorySearch = (birthYear: string) => {
  trackEvent('category_search', {
    birth_year: birthYear,
  })
}

export const trackFormSubmit = (formName: string) => {
  trackEvent('form_submit', {
    form_name: formName,
  })
}
