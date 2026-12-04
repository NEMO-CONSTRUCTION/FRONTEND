import { createContext, useContext, useEffect, useState } from 'react'
import { request, getToken, setToken } from '../../services/api'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => !!getToken())

  useEffect(() => {
    if (getToken()) {
      request('/auth/me')
        .then(setUser)
        .catch(() => setToken(null))
        .finally(() => setLoading(false))
    }
    const onLogout = () => setUser(null)
    window.addEventListener('nemo:logout', onLogout)
    return () => window.removeEventListener('nemo:logout', onLogout)
  }, [])

  const login = async (email, password) => {
    const { token, user } = await request('/auth/login', { method: 'POST', body: { email, password }, auth: false })
    setToken(token)
    setUser(user)
  }
  const logout = () => {
    setToken(null)
    setUser(null)
  }

  return <AuthCtx.Provider value={{ user, loading, login, logout }}>{children}</AuthCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthCtx)
