import { Link, Navigate } from 'react-router-dom'
import { categorias } from '../data/academia'
import { cerrarSesionAdmin, sesionAdminActiva } from '../lib/adminSession'
import { Plus, Edit, Trash2, ArrowLeft, LogOut, ExternalLink, Clock, Calendar, Users, LayoutDashboard, DollarSign } from 'lucide-react'

const AdminCategorias = () => {
  if (!sesionAdminActiva()) {
    return <Navigate to="/admin" replace />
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
              <h1 className="font-condensed text-3xl font-bold text-[#082B63]">Categorías</h1>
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
        {/* Stats */}
        <div className="mb-8 rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-600">Gestiona las categorías de la academia</p>
              <p className="font-condensed text-3xl font-bold text-[#082B63]">{categorias.length} categorías activas</p>
            </div>
            <button className="flex items-center gap-2 rounded-xl bg-[#064EAE] px-6 py-3 text-sm font-semibold text-white hover:bg-[#082B63] transition-colors shadow-lg">
              <Plus size={18} />
              Nueva Categoría
            </button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categorias.map((categoria) => (
            <div key={categoria.id} className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-condensed text-xl font-bold text-[#082B63]">{categoria.nombre}</h3>
                  <p className="text-sm text-gray-500">Años {categoria.anioMin} - {categoria.anioMax}</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-xl p-2 text-gray-500 hover:bg-[#F5F7FA] hover:text-[#064EAE] transition-colors">
                    <Edit size={18} />
                  </button>
                  <button className="rounded-xl p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-[#F5F7FA] p-3">
                  <Clock size={18} className="text-[#064EAE]" />
                  <div>
                    <p className="text-xs text-gray-500">Horario</p>
                    <p className="font-medium text-gray-900">{categoria.horario}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-[#F5F7FA] p-3">
                  <Calendar size={18} className="text-[#064EAE]" />
                  <div>
                    <p className="text-xs text-gray-500">Días</p>
                    <p className="font-medium text-gray-900">{categoria.dias}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-[#F5F7FA] p-3">
                  <Users size={18} className="text-[#064EAE]" />
                  <div>
                    <p className="text-xs text-gray-500">Turno</p>
                    <p className="font-medium text-gray-900">{categoria.turno}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default AdminCategorias
