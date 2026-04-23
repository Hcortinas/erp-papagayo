import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './hooks/useAuth'
import Sidebar from './components/Sidebar'
import Login from './modules/Login'
import Dashboard from './modules/dashboard/Dashboard'
import RRHH from './modules/rrhh/RRHH'
import Contabilidad from './modules/contabilidad/Contabilidad'
import {
  Juridica,
  Administrativa,
  Mantenimiento,
  Materiales,
  Sistemas,
  Museografia,
} from './modules/OtrosModulos'

function ProtectedLayout() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#888', fontSize: 13 }}>
        Cargando...
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto', background: '#f5f5f3' }}>
        <Routes>
          <Route path="/"               element={<Dashboard />} />
          <Route path="/rrhh"           element={<RRHH />} />
          <Route path="/contabilidad"   element={<Contabilidad />} />
          <Route path="/juridica"       element={<Juridica />} />
          <Route path="/administrativa" element={<Administrativa />} />
          <Route path="/mantenimiento"  element={<Mantenimiento />} />
          <Route path="/materiales"     element={<Materiales />} />
          <Route path="/sistemas"       element={<Sistemas />} />
          <Route path="/museografia"    element={<Museografia />} />
          <Route path="*"               element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginGuard />} />
        <Route path="/*"     element={<ProtectedLayout />} />
      </Routes>
    </AuthProvider>
  )
}

function LoginGuard() {
  const { user } = useAuth()
  if (user) return <Navigate to="/" replace />
  return <Login />
}
