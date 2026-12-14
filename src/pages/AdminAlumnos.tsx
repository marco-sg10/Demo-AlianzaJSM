import { useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { categorias } from '../data/academia'
import {
  alumnosDemo,
  estadoMatricula,
  etiquetaEstado,
  formatearFecha,
  nombreCategoria,
} from '../data/alumnos'
import type { EstadoMatricula } from '../data/alumnos'
import { cerrarSesionAdmin, sesionAdminActiva } from '../lib/adminSession'
import { Plus, Search, ArrowLeft, LogOut, ExternalLink, Check, X, Clock, DollarSign, Users, LayoutDashboard, Calendar } from 'lucide-react'

const filtrosEstado: { id: 'todos' | EstadoMatricula; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'vigente', label: 'Vigentes' },
  { id: 'por-vencer', label: 'Por vencer' },
  { id: 'vencida', label: 'Vencidas' },
]

const claseEstado: Record<EstadoMatricula, string> = {
  vigente: 'bg-green-50 text-green-800 border-green-200',
  'por-vencer': 'bg-amber-50 text-amber-800 border-amber-200',
  vencida: 'bg-red-50 text-red-800 border-red-200',
}

const AdminAlumnos = () => {
  const [busqueda, setBusqueda] = useState('')
  const [categoriaId, setCategoriaId] = useState('todas')
  const [estado, setEstado] = useState<'todos' | EstadoMatricula>('todos')

  const filas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    return alumnosDemo
      .map((alumno) => ({ ...alumno, estadoMatricula: estadoMatricula(alumno.vence) }))
      .filter((alumno) => {
        const nombre = `${alumno.nombres} ${alumno.apellidos} ${alumno.apoderado} ${alumno.documento}`.toLowerCase()
        const coincideTexto = texto === '' || nombre.includes(texto)
        const coincideCategoria = categoriaId === 'todas' || alumno.categoriaId === categoriaId
        const coincideEstado = estado === 'todos' || alumno.estadoMatricula === estado
        return coincideTexto && coincideCategoria && coincideEstado
      })
  }, [busqueda, categoriaId, estado])

  const conteos = useMemo(() => {
    const base = alumnosDemo.map((alumno) => estadoMatricula(alumno.vence))
    return {
      total: base.length,
      vigente: base.filter((item) => item === 'vigente').length,
      porVencer: base.filter((item) => item === 'por-vencer').length,
      vencida: base.filter((item) => item === 'vencida').length,
    }
  }, [])

  const cambiarEstado = (id: number, nuevoEstado: 'activo' | 'inactivo' | 'pendiente') => {
    const alumno = alumnosDemo.find(a => a.id === id)
    if (alumno) {
      alumno.estado = nuevoEstado
    }
  }

  if (!sesionAdminActiva()) {
    return <Navigate to="/admin" replace />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E8EEF5]">
      {/* Header */}
      <header className="border-b bg-white/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6 md:py-5">
          <div className="flex items-center gap-3 md:gap-5">
            <Link
              to="/admin/dashboard"
              className="flex h-10 w-10 md:h-14 md:w-14 items-center justify-center rounded-xl md:rounded-2xl bg-gray-100 hover:bg-gray-200 transition-colors shrink-0"
            >
              <ArrowLeft size={20} className="md:hidden text-gray-600" />
              <ArrowLeft size={28} className="hidden md:block text-gray-600" />
            </Link>
            <div className="min-w-0">
              <p className="mb-0.5 text-[10px] md:text-xs font-semibold uppercase tracking-widest text-[#064EAE]">Admin · demo</p>
              <h1 className="font-condensed text-xl md:text-3xl font-bold text-[#082B63] truncate">Alumnos Inscritos</h1>
            </div>
          </div>
          <nav className="flex items-center gap-2 md:gap-4 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
            <Link to="/admin/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2 md:px-5 md:py-3 text-xs md:text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors shrink-0">
              <LayoutDashboard size={16} className="md:hidden" />
              <LayoutDashboard size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link to="/admin/categorias" className="flex items-center gap-2 rounded-xl px-3 py-2 md:px-5 md:py-3 text-xs md:text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors shrink-0">
              <Calendar size={16} className="md:hidden" />
              <Calendar size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Categorías</span>
            </Link>
            <Link to="/admin/pagos" className="flex items-center gap-2 rounded-xl px-3 py-2 md:px-5 md:py-3 text-xs md:text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors shrink-0">
              <DollarSign size={16} className="md:hidden" />
              <DollarSign size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Pagos</span>
            </Link>
            <div className="h-6 w-px bg-gray-200 shrink-0 hidden md:block" />
            <Link to="/admin/alumnos/nuevo" className="flex items-center gap-2 rounded-xl bg-[#064EAE] px-3 py-2 md:px-5 md:py-3 text-xs md:text-sm font-semibold text-white hover:bg-[#082B63] transition-colors shadow-md shrink-0">
              <Plus size={16} className="md:hidden" />
              <Plus size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Nuevo Alumno</span>
            </Link>
            <Link to="/" className="flex items-center gap-2 rounded-xl px-3 py-2 md:px-5 md:py-3 text-xs md:text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors shrink-0">
              <ExternalLink size={16} className="md:hidden" />
              <ExternalLink size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Ver sitio</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                cerrarSesionAdmin()
                window.location.assign('/admin')
              }}
              className="flex items-center gap-2 rounded-xl border-2 border-gray-200 px-3 py-2 md:px-5 md:py-3 text-xs md:text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
            >
              <LogOut size={16} className="md:hidden" />
              <LogOut size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 md:px-6 md:py-8 lg:px-12 lg:py-12">
        {/* Stats */}
        <div className="mb-6 md:mb-8 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl md:rounded-2xl border-2 border-gray-100 bg-white p-4 md:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Alumnos</p>
                <p className="font-condensed text-2xl md:text-4xl font-bold text-[#082B63]">{conteos.total}</p>
              </div>
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg md:rounded-xl bg-[#064EAE] text-white shadow-md">
                <Users size={20} className="md:hidden" />
                <Users size={24} className="hidden md:block" />
              </div>
            </div>
          </div>
          <div className="rounded-xl md:rounded-2xl border-2 border-gray-100 bg-white p-4 md:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Vigentes</p>
                <p className="font-condensed text-2xl md:text-4xl font-bold text-[#082B63]">{conteos.vigente}</p>
              </div>
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg md:rounded-xl bg-green-600 text-white shadow-md">
                <Check size={20} className="md:hidden" />
                <Check size={24} className="hidden md:block" />
              </div>
            </div>
          </div>
          <div className="rounded-xl md:rounded-2xl border-2 border-gray-100 bg-white p-4 md:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Por vencer</p>
                <p className="font-condensed text-2xl md:text-4xl font-bold text-[#082B63]">{conteos.porVencer}</p>
              </div>
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg md:rounded-xl bg-amber-500 text-white shadow-md">
                <Clock size={20} className="md:hidden" />
                <Clock size={24} className="hidden md:block" />
              </div>
            </div>
          </div>
          <div className="rounded-xl md:rounded-2xl border-2 border-gray-100 bg-white p-4 md:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-gray-600">Vencidas</p>
                <p className="font-condensed text-2xl md:text-4xl font-bold text-[#082B63]">{conteos.vencida}</p>
              </div>
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg md:rounded-xl bg-red-500 text-white shadow-md">
                <X size={20} className="md:hidden" />
                <X size={24} className="hidden md:block" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 rounded-xl md:rounded-2xl border-2 border-gray-100 bg-white p-4 md:p-6 shadow-lg">
          <div className="mb-4">
            <label htmlFor="buscar" className="mb-2 block text-xs md:text-sm font-semibold text-gray-700">Buscar alumno, apoderado o DNI</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 md:hidden" />
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hidden md:block" />
              <input
                id="buscar"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder="Ej: Quispe"
                className="min-h-11 md:min-h-12 w-full rounded-xl border-2 border-gray-200 pl-10 md:pl-12 pr-3 md:pr-4 text-sm outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
              />
            </div>
          </div>

          <div className="mb-4">
            <p className="mb-2 text-xs md:text-sm font-semibold text-gray-700">Categoría</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategoriaId('todas')}
                className={`rounded-lg md:rounded-xl px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium transition-all ${
                  categoriaId === 'todas'
                    ? 'bg-[#064EAE] text-white shadow-md'
                    : 'bg-[#F5F7FA] text-gray-700 hover:bg-gray-200'
                }`}
              >
                Todas
              </button>
              {categorias.map((categoria) => (
                <button
                  key={categoria.id}
                  type="button"
                  onClick={() => setCategoriaId(categoria.id)}
                  className={`rounded-lg md:rounded-xl px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium transition-all ${
                    categoriaId === categoria.id
                      ? 'bg-[#064EAE] text-white shadow-md'
                      : 'bg-[#F5F7FA] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {categoria.nombre}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs md:text-sm font-semibold text-gray-700">Estado</p>
            <div className="flex flex-wrap gap-2">
              {filtrosEstado.map((filtro) => (
                <button
                  key={filtro.id}
                  type="button"
                  onClick={() => setEstado(filtro.id)}
                  className={`rounded-lg md:rounded-xl px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium transition-all ${
                    estado === filtro.id
                      ? 'bg-[#082B63] text-white shadow-md'
                      : 'bg-[#F5F7FA] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filtro.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mb-4 text-sm text-gray-500">{filas.length} resultado{filas.length === 1 ? '' : 's'}</p>

        {filas.length === 0 && (
          <div className="rounded-2xl border-2 border-gray-100 bg-white p-8 text-center text-gray-600 shadow-lg">
            Ningún alumno coincide con esos filtros.
          </div>
        )}

        {/* Table */}
        <div className="hidden overflow-hidden rounded-2xl border-2 border-gray-100 bg-white shadow-lg lg:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#082B63] text-white">
              <tr>
                <th className="px-6 py-4 font-semibold">Alumno</th>
                <th className="px-6 py-4 font-semibold">Categoría</th>
                <th className="px-6 py-4 font-semibold">Estado</th>
                <th className="px-6 py-4 font-semibold">Inicio</th>
                <th className="px-6 py-4 font-semibold">Vence</th>
                <th className="px-6 py-4 font-semibold">Último Pago</th>
                <th className="px-6 py-4 font-semibold">Apoderado</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((alumno) => (
                <tr key={alumno.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{alumno.nombres} {alumno.apellidos}</p>
                    <p className="text-xs text-gray-500">DNI {alumno.documento}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{nombreCategoria(alumno.categoriaId)}</td>
                  <td className="px-6 py-4">
                    <select
                      value={alumno.estado}
                      onChange={(e) => cambiarEstado(alumno.id, e.target.value as 'activo' | 'inactivo' | 'pendiente')}
                      className="rounded-lg border-2 border-gray-200 px-3 py-1 text-sm font-medium outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20"
                    >
                      <option value="activo">Activo</option>
                      <option value="inactivo">Inactivo</option>
                      <option value="pendiente">Pendiente</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{formatearFecha(alumno.inicio)}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full border-2 px-3 py-1 text-xs font-semibold ${claseEstado[alumno.estadoMatricula]}`}>
                      {formatearFecha(alumno.vence)}
                    </span>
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
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{alumno.apoderado}</p>
                    <p className="text-xs text-gray-500">{alumno.celular}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:space-y-4 lg:hidden">
          {filas.map((alumno) => (
            <article key={alumno.id} className="rounded-xl md:rounded-2xl border-2 border-gray-100 bg-white p-4 md:p-5 shadow-lg overflow-hidden">
              <div className="mb-3 md:mb-4 flex items-start justify-between gap-2 md:gap-3">
                <div className="flex-1 min-w-0">
                  <h2 className="font-condensed text-lg md:text-xl font-bold text-[#082B63] truncate">{alumno.nombres} {alumno.apellidos}</h2>
                  <p className="text-xs md:text-sm text-gray-500 truncate">Categoría {nombreCategoria(alumno.categoriaId)} · DNI {alumno.documento}</p>
                </div>
                <span className={`rounded-full border-2 px-2 md:px-3 py-0.5 md:py-1 text-[10px] md:text-xs font-semibold shrink-0 ${claseEstado[alumno.estadoMatricula]}`}>
                  {etiquetaEstado[alumno.estadoMatricula]}
                </span>
              </div>
              
              <div className="mb-3 md:mb-4">
                <label className="mb-1 block text-xs font-semibold text-gray-600">Estado del alumno</label>
                <select
                  value={alumno.estado}
                  onChange={(e) => cambiarEstado(alumno.id, e.target.value as 'activo' | 'inactivo' | 'pendiente')}
                  className="w-full rounded-lg md:rounded-xl border-2 border-gray-200 px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm font-medium outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20"
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                  <option value="pendiente">Pendiente</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-4 mb-3 md:mb-4">
                <div>
                  <p className="text-[10px] md:text-xs text-gray-500">Inicio</p>
                  <p className="font-medium text-gray-900 text-xs md:text-sm">{formatearFecha(alumno.inicio)}</p>
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-gray-500">Vence</p>
                  <p className="font-medium text-gray-900 text-xs md:text-sm">{formatearFecha(alumno.vence)}</p>
                </div>
              </div>

              {alumno.pagos.length > 0 && (
                <div className="mb-3 md:mb-4 rounded-lg md:rounded-xl bg-[#F5F7FA] p-2 md:p-3">
                  <div className="flex items-center gap-1 md:gap-2 mb-1">
                    <DollarSign size={14} className="text-[#064EAE] md:hidden" />
                    <DollarSign size={16} className="text-[#064EAE] hidden md:block" />
                    <p className="text-[10px] md:text-xs font-semibold text-gray-600">Último pago</p>
                  </div>
                  <p className="font-condensed text-xl md:text-2xl font-bold text-[#082B63]">S/ {alumno.pagos[0].monto.toFixed(2)}</p>
                  <p className="text-[10px] md:text-xs text-gray-500">{alumno.pagos[0].fecha} · {alumno.pagos[0].hora}</p>
                </div>
              )}

              <div className="rounded-lg md:rounded-xl bg-gray-50 p-2 md:p-3">
                <p className="font-medium text-gray-900 text-xs md:text-sm truncate">{alumno.apoderado}</p>
                <p className="text-xs md:text-sm text-gray-600">{alumno.celular}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

export default AdminAlumnos
