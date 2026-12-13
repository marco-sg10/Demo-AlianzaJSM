import { Link, Navigate } from 'react-router-dom'
import { alumnosDemo, estadoMatricula } from '../data/alumnos'
import { cerrarSesionAdmin, sesionAdminActiva } from '../lib/adminSession'
import { Users, DollarSign, AlertCircle, TrendingUp, LayoutDashboard, LogOut, ExternalLink, Plus } from 'lucide-react'

const AdminDashboard = () => {
  if (!sesionAdminActiva()) {
    return <Navigate to="/admin" replace />
  }

  const totalAlumnos = alumnosDemo.length
  const alumnosVigentes = alumnosDemo.filter(a => estadoMatricula(a.vence) === 'vigente').length
  const alumnosPorVencer = alumnosDemo.filter(a => estadoMatricula(a.vence) === 'por-vencer').length
  const alumnosVencidos = alumnosDemo.filter(a => estadoMatricula(a.vence) === 'vencida').length

  const stats = [
    { label: 'Total Alumnos', value: totalAlumnos, icon: Users, color: 'bg-[#064EAE]', description: 'Alumnos registrados' },
    { label: 'Vigentes', value: alumnosVigentes, icon: TrendingUp, color: 'bg-green-600', description: 'Matrículas activas' },
    { label: 'Por Vencer', value: alumnosPorVencer, icon: AlertCircle, color: 'bg-amber-500', description: 'Próximos 7 días' },
    { label: 'Vencidos', value: alumnosVencidos, icon: DollarSign, color: 'bg-red-500', description: 'Pagos pendientes' },
  ]

  const quickActions = [
    { label: 'Gestionar Alumnos', icon: Users, href: '/admin/alumnos', description: 'Ver y gestionar alumnos' },
    { label: 'Nueva Inscripción', icon: Plus, href: '/admin/alumnos/nuevo', description: 'Registrar nuevo alumno' },
    { label: 'Gestionar Categorías', icon: TrendingUp, href: '/admin/categorias', description: 'Administrar categorías' },
    { label: 'Gestionar Pagos', icon: DollarSign, href: '/admin/pagos', description: 'Ver historial de pagos' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E8EEF5]">
      {/* Header */}
      <header className="border-b bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-6 py-5 md:px-12">
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#082B63] to-[#064EAE] shadow-lg">
              <LayoutDashboard className="text-white" size={28} />
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#064EAE]">Admin · demo</p>
              <h1 className="font-condensed text-3xl font-bold text-[#082B63]">Dashboard</h1>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/admin/alumnos" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <Users size={18} />
              <span className="hidden sm:inline">Alumnos</span>
            </Link>
            <Link to="/admin/categorias" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <TrendingUp size={18} />
              <span className="hidden sm:inline">Categorías</span>
            </Link>
            <Link to="/admin/pagos" className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <DollarSign size={18} />
              <span className="hidden sm:inline">Pagos</span>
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
        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <div className={`rounded-xl p-2.5 ${stat.color} shadow-md`}>
                    <Icon className="text-white" size={20} />
                  </div>
                </div>
                <p className="font-condensed text-4xl font-bold text-[#082B63]">{stat.value}</p>
                <p className="mt-1 text-xs text-gray-500">{stat.description}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg">
              <h2 className="font-condensed text-2xl font-bold text-[#082B63] mb-2">Acciones Rápidas</h2>
              <p className="text-gray-600 mb-6">Gestión rápida de la academia</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Link
                      key={action.label}
                      to={action.href}
                      className="group flex items-center gap-4 rounded-2xl border-2 border-gray-100 bg-[#F5F7FA] p-5 hover:border-[#064EAE] hover:bg-[#064EAE]/5 transition-all"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#064EAE] text-white shadow-md group-hover:scale-110 transition-transform">
                        <Icon size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-[#064EAE] transition-colors">{action.label}</p>
                        <p className="text-sm text-gray-500">{action.description}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Attention Required */}
          <div>
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg">
              <h2 className="font-condensed text-2xl font-bold text-[#082B63] mb-2">Atención Requerida</h2>
              <p className="text-gray-600 mb-6">Alertas y pendientes</p>
              <div className="space-y-4">
                {alumnosPorVencer > 0 && (
                  <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="text-amber-600" size={24} />
                      <div>
                        <p className="font-semibold text-amber-900">{alumnosPorVencer} alumnos por vencer</p>
                        <p className="text-sm text-amber-700">Mensualidades vencen en los próximos 7 días</p>
                      </div>
                    </div>
                  </div>
                )}
                {alumnosVencidos > 0 && (
                  <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="text-red-600" size={24} />
                      <div>
                        <p className="font-semibold text-red-900">{alumnosVencidos} alumnos vencidos</p>
                        <p className="text-sm text-red-700">Mensualidades vencidas</p>
                      </div>
                    </div>
                  </div>
                )}
                {alumnosPorVencer === 0 && alumnosVencidos === 0 && (
                  <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-5">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="text-green-600" size={24} />
                      <div>
                        <p className="font-semibold text-green-900">Todo al día</p>
                        <p className="text-sm text-green-700">No hay pagos pendientes</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
