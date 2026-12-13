import { Link, Navigate } from 'react-router-dom'
import { alumnosDemo, estadoMatricula, etiquetaEstado, formatearFecha } from '../data/alumnos'
import { cerrarSesionAdmin, sesionAdminActiva } from '../lib/adminSession'
import { DollarSign, CheckCircle, Clock, AlertTriangle, ArrowLeft, LogOut, ExternalLink, LayoutDashboard, Users, Calendar } from 'lucide-react'

const AdminPagos = () => {
  if (!sesionAdminActiva()) {
    return <Navigate to="/admin" replace />
  }

  const alumnosConEstado = alumnosDemo.map(alumno => ({
    ...alumno,
    estado: estadoMatricula(alumno.vence)
  }))

  const pagosPendientes = alumnosConEstado.filter(a => a.estado === 'por-vencer' || a.estado === 'vencida')
  const pagosVigentes = alumnosConEstado.filter(a => a.estado === 'vigente')

  const claseEstado = {
    vigente: 'bg-green-50 text-green-800 border-green-200',
    'por-vencer': 'bg-amber-50 text-amber-800 border-amber-200',
    vencida: 'bg-red-50 text-red-800 border-red-200',
  }

  const iconoEstado = {
    vigente: CheckCircle,
    'por-vencer': Clock,
    vencida: AlertTriangle,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E8EEF5]">
      {/* Header */}
      <header className="border-b bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-6 py-5 md:px-12">
          <div className="flex items-center gap-5">
            <Link
              to="/admin/dashboard"
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft size={28} className="text-gray-600" />
            </Link>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#064EAE]">Admin · demo</p>
              <h1 className="font-condensed text-3xl font-bold text-[#082B63]">Pagos</h1>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <LayoutDashboard size={18} />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link to="/admin/alumnos" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <Users size={18} />
              <span className="hidden sm:inline">Alumnos</span>
            </Link>
            <Link to="/admin/categorias" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <Calendar size={18} />
              <span className="hidden sm:inline">Categorías</span>
            </Link>
            <div className="h-8 w-px bg-gray-200" />
            <Link to="/" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <ExternalLink size={18} />
              <span className="hidden sm:inline">Ver sitio</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                cerrarSesionAdmin()
                window.location.assign('/admin')
              }}
              className="flex items-center gap-2 rounded-xl border-2 border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-6 py-8 md:px-12 md:py-12">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100">
                <CheckCircle className="text-green-600" size={28} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Pagados</p>
                <p className="font-condensed text-4xl font-bold text-[#082B63]">{pagosVigentes.length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100">
                <Clock className="text-amber-600" size={28} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Por Vencer</p>
                <p className="font-condensed text-4xl font-bold text-[#082B63]">{pagosPendientes.filter(a => a.estado === 'por-vencer').length}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-100">
                <AlertTriangle className="text-red-600" size={28} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Vencidos</p>
                <p className="font-condensed text-4xl font-bold text-[#082B63]">{pagosPendientes.filter(a => a.estado === 'vencida').length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pagos Pendientes */}
        <div className="mb-8">
          <h2 className="mb-4 font-condensed text-2xl font-bold text-[#082B63]">Pagos Pendientes</h2>
          {pagosPendientes.length === 0 ? (
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-8 text-center text-gray-600 shadow-lg">
              No hay pagos pendientes
            </div>
          ) : (
            <div className="space-y-4">
              {pagosPendientes.map((alumno) => {
                const Icon = iconoEstado[alumno.estado]
                return (
                  <div key={alumno.id} className="rounded-2xl border-2 border-gray-100 bg-white p-5 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 ${claseEstado[alumno.estado]}`}>
                          <Icon size={24} />
                        </div>
                        <div>
                          <p className="font-condensed text-lg font-bold text-gray-900">{alumno.nombres} {alumno.apellidos}</p>
                          <p className="text-sm text-gray-500">Vence: {formatearFecha(alumno.vence)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full border-2 px-4 py-2 text-sm font-semibold ${claseEstado[alumno.estado]}`}>
                          {etiquetaEstado[alumno.estado]}
                        </span>
                        <button className="flex items-center gap-2 rounded-xl bg-[#064EAE] px-5 py-3 text-sm font-semibold text-white hover:bg-[#082B63] transition-colors shadow-md">
                          <DollarSign size={18} />
                          Registrar Pago
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Historial de Pagos */}
        <div>
          <h2 className="mb-4 font-condensed text-2xl font-bold text-[#082B63]">Historial de Pagos</h2>
          <div className="overflow-hidden rounded-2xl border-2 border-gray-100 bg-white shadow-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#082B63] text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Alumno</th>
                  <th className="px-6 py-4 font-semibold">Último Pago</th>
                  <th className="px-6 py-4 font-semibold">Vence</th>
                  <th className="px-6 py-4 font-semibold">Estado</th>
                  <th className="px-6 py-4 font-semibold">Acción</th>
                </tr>
              </thead>
              <tbody>
                {alumnosConEstado.slice(0, 10).map((alumno) => (
                  <tr key={alumno.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900">{alumno.nombres} {alumno.apellidos}</p>
                      <p className="text-xs text-gray-500">DNI {alumno.documento}</p>
                    </td>
                    <td className="px-6 py-4">
                      {alumno.pagos.length > 0 ? (
                        <div>
                          <p className="font-semibold text-gray-900">S/ {alumno.pagos[0].monto.toFixed(2)}</p>
                          <p className="text-xs text-gray-500">{alumno.pagos[0].fecha} · {alumno.pagos[0].hora}</p>
                        </div>
                      ) : (
                        <p className="text-gray-400">Sin pagos</p>
                      )}
                    </td>
                    <td className="px-6 py-4">{formatearFecha(alumno.vence)}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full border-2 px-3 py-1 text-xs font-semibold ${claseEstado[alumno.estado]}`}>
                        {etiquetaEstado[alumno.estado]}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-sm font-semibold text-[#064EAE] hover:text-[#082B63] transition-colors">
                        Ver detalles
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminPagos
