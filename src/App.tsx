import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePageV4 from './pages/HomePageV4'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminAlumnos from './pages/AdminAlumnos'
import AdminNuevoAlumno from './pages/AdminNuevoAlumno'
import AdminCategorias from './pages/AdminCategorias'
import AdminPagos from './pages/AdminPagos'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePageV4 />} />
        {/* Comentar HomePage temporalmente para probar V4 */}
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/alumnos" element={<AdminAlumnos />} />
        <Route path="/admin/alumnos/nuevo" element={<AdminNuevoAlumno />} />
        <Route path="/admin/categorias" element={<AdminCategorias />} />
        <Route path="/admin/pagos" element={<AdminPagos />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
