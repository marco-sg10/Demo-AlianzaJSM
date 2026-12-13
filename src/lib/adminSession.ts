const ADMIN_SESSION_KEY = 'admin_session'

export interface AdminSession {
  email: string
  timestamp: number
}

export const credencialesDemo = {
  email: 'admin@alianza.com',
  password: 'admin123',
}

export function iniciarSesionAdmin(email: string, password: string): boolean {
  if (email === credencialesDemo.email && password === credencialesDemo.password) {
    const session: AdminSession = {
      email,
      timestamp: Date.now(),
    }
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
    return true
  }
  return false
}

export function cerrarSesionAdmin(): void {
  localStorage.removeItem(ADMIN_SESSION_KEY)
}

export function sesionAdminActiva(): boolean {
  const sessionStr = localStorage.getItem(ADMIN_SESSION_KEY)
  if (!sessionStr) return false
  
  try {
    const session: AdminSession = JSON.parse(sessionStr)
    // Session expires after 24 hours
    const isExpired = Date.now() - session.timestamp > 24 * 60 * 60 * 1000
    if (isExpired) {
      cerrarSesionAdmin()
      return false
    }
    return true
  } catch {
    return false
  }
}

export function obtenerSesionAdmin(): AdminSession | null {
  const sessionStr = localStorage.getItem(ADMIN_SESSION_KEY)
  if (!sessionStr) return null
  
  try {
    return JSON.parse(sessionStr)
  } catch {
    return null
  }
}
