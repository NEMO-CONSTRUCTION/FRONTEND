import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ConfirmProvider } from './components/ConfirmDialog'
import AdminLayout from './components/AdminLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Enquiries from './pages/Enquiries'
import Account from './pages/Account'
import SiteSettings from './pages/SiteSettings'
import ResourcePage from './components/ResourcePage'
import resources from './resources'
import './admin.css'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="na-center"><span className="na-spinner" /></div>
  return user ? children : <Navigate to="/admin/login" replace />
}

export default function AdminApp() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Admin | Nemo Construction'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => {
      document.title = prevTitle
      meta.remove()
    }
  }, [])

  return (
    <AuthProvider>
      <div className="nemo-admin">
        <ConfirmProvider>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route element={<Protected><AdminLayout /></Protected>}>
            <Route index element={<Dashboard />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="account" element={<Account />} />
            <Route path="site-settings" element={<SiteSettings />} />
            {Object.entries(resources).map(([key, cfg]) => (
              <Route key={key} path={key} element={<ResourcePage key={key} resource={key} config={cfg} />} />
            ))}
          </Route>
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
        </ConfirmProvider>
      </div>
    </AuthProvider>
  )
}
