import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { cerrarSesionAdmin, sesionAdminActiva } from '../lib/adminSession'
import { alumnosDemo, type Alumno } from '../data/alumnos'
import { categorias } from '../data/academia'
import { ArrowLeft, Save, X, LayoutDashboard, Users, Calendar, DollarSign, ExternalLink, LogOut } from 'lucide-react'

const AdminNuevoAlumno = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    categoriaId: '',
    documento: '',
    apoderado: '',
    celular: '',
    inicio: '',
    vence: '',
    monto: '',
    descripcion: 'Matrícula',
  })

  if (!sesionAdminActiva()) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    const nuevoAlumno: Alumno = {
      id: alumnosDemo.length + 1,
      nombres: formData.nombres,
      apellidos: formData.apellidos,
      categoriaId: formData.categoriaId,
      documento: formData.documento,
      apoderado: formData.apoderado,
      celular: formData.celular,
      inicio: formData.inicio,
      vence: formData.vence,
      estado: 'activo',
      pagos: [{
        id: 1,
        monto: parseFloat(formData.monto),
        fecha: formData.inicio,
        hora: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
        descripcion: formData.descripcion,
      }],
    }

    alumnosDemo.push(nuevoAlumno)
    navigate('/admin/alumnos')
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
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
              <h1 className="font-condensed text-3xl font-bold text-[#082B63]">Nueva Inscripción</h1>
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
        <div className="mx-auto max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Información del Alumno */}
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-lg">
              <h2 className="font-condensed text-2xl font-bold text-[#082B63] mb-6">Información del Alumno</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="nombres" className="mb-2 block text-sm font-semibold text-gray-700">Nombres</label>
                  <input
                    id="nombres"
                    type="text"
                    value={formData.nombres}
                    onChange={(e) => handleChange('nombres', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="apellidos" className="mb-2 block text-sm font-semibold text-gray-700">Apellidos</label>
                  <input
                    id="apellidos"
                    type="text"
                    value={formData.apellidos}
                    onChange={(e) => handleChange('apellidos', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="documento" className="mb-2 block text-sm font-semibold text-gray-700">Documento</label>
                  <input
                    id="documento"
                    type="text"
                    value={formData.documento}
                    onChange={(e) => handleChange('documento', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="categoria" className="mb-2 block text-sm font-semibold text-gray-700">Categoría</label>
                  <select
                    id="categoria"
                    value={formData.categoriaId}
                    onChange={(e) => handleChange('categoriaId', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  >
                    <option value="">Seleccionar categoría</option>
                    {categorias.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Información del Apoderado */}
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-lg">
              <h2 className="font-condensed text-2xl font-bold text-[#082B63] mb-6">Información del Apoderado</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="apoderado" className="mb-2 block text-sm font-semibold text-gray-700">Nombre del Apoderado</label>
                  <input
                    id="apoderado"
                    type="text"
                    value={formData.apoderado}
                    onChange={(e) => handleChange('apoderado', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="celular" className="mb-2 block text-sm font-semibold text-gray-700">Celular</label>
                  <input
                    id="celular"
                    type="text"
                    value={formData.celular}
                    onChange={(e) => handleChange('celular', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Fechas y Pago */}
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-lg">
              <h2 className="font-condensed text-2xl font-bold text-[#082B63] mb-6">Fechas y Pago</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="inicio" className="mb-2 block text-sm font-semibold text-gray-700">Fecha de Inicio</label>
                  <input
                    id="inicio"
                    type="date"
                    value={formData.inicio}
                    onChange={(e) => handleChange('inicio', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="vence" className="mb-2 block text-sm font-semibold text-gray-700">Fecha de Vencimiento</label>
                  <input
                    id="vence"
                    type="date"
                    value={formData.vence}
                    onChange={(e) => handleChange('vence', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="monto" className="mb-2 block text-sm font-semibold text-gray-700">Monto de Pago (S/)</label>
                  <input
                    id="monto"
                    type="number"
                    step="0.01"
                    value={formData.monto}
                    onChange={(e) => handleChange('monto', e.target.value)}
                    required
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="descripcion" className="mb-2 block text-sm font-semibold text-gray-700">Descripción del Pago</label>
                  <input
                    id="descripcion"
                    type="text"
                    value={formData.descripcion}
                    onChange={(e) => handleChange('descripcion', e.target.value)}
                    className="min-h-12 w-full rounded-xl border-2 border-gray-200 px-4 outline-none focus:border-[#064EAE] focus:ring-2 focus:ring-[#064EAE]/20 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <Link
                to="/admin/alumnos"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-8 font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
                Cancelar
              </Link>
              <button
                type="submit"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#064EAE] px-8 font-semibold text-white hover:bg-[#082B63] transition-colors shadow-lg"
              >
                <Save size={20} />
                Guardar Inscripción
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default AdminNuevoAlumno
