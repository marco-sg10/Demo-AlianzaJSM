import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { credencialesDemo, iniciarSesionAdmin, sesionAdminActiva } from '../lib/adminSession'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState(false)

  if (sesionAdminActiva()) {
    return <Navigate to="/admin/alumnos" replace />
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (iniciarSesionAdmin(usuario, clave)) {
      navigate('/admin/alumnos')
      return
    }
    setError(true)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4 py-10">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-md md:p-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#064EAE]">Demo para el cliente</p>
        <h1 className="mb-2 font-condensed text-3xl font-bold text-[#082B63]">Administración</h1>
        <p className="mb-6 text-sm text-gray-600">
          Entra para ver la lista de alumnos, el inicio de matrícula y el vencimiento, filtrados por categoría.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="usuario" className="mb-1 block text-sm font-medium text-gray-700">Usuario</label>
            <input
              id="usuario"
              value={usuario}
              onChange={(event) => setUsuario(event.target.value)}
              autoComplete="username"
              className="min-h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:ring-2 focus:ring-[#064EAE]"
            />
          </div>
          <div>
            <label htmlFor="clave" className="mb-1 block text-sm font-medium text-gray-700">Clave</label>
            <input
              id="clave"
              type="password"
              value={clave}
              onChange={(event) => setClave(event.target.value)}
              autoComplete="current-password"
              className="min-h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:ring-2 focus:ring-[#064EAE]"
            />
          </div>
          {error && <p className="text-sm text-red-700">Usuario o clave incorrectos.</p>}
          <button type="submit" className="min-h-12 w-full rounded-lg bg-[#064EAE] font-semibold text-white hover:bg-[#082B63]">
            Entrar
          </button>
        </form>
        <p className="mt-6 rounded-lg bg-[#F5F7FA] p-4 text-sm text-gray-600">
          Acceso de la demo: usuario <strong>{credencialesDemo.email}</strong>, clave <strong>{credencialesDemo.password}</strong>.
        </p>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-[#064EAE]">
          Volver al sitio
        </Link>
      </div>
    </div>
  )
}

export default AdminLogin
