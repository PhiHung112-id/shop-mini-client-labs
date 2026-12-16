import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import type { User } from '../types/auth'
import { AuthContext } from './auth-context'
import * as Auth from '../services/authService'
import { TOKEN_KEY } from '../services/api'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  useEffect(() => {
    let active = true
    if (localStorage.getItem(TOKEN_KEY)) {
      Auth.getMe().then(u => { if (active) setUser(u) })
        .catch(() => { if (active) localStorage.removeItem(TOKEN_KEY) })
        .finally(() => { if (active) setLoading(false) })
    } else {
      Promise.resolve().then(() => { if (active) setLoading(false) })
    }
    return () => { active = false }
  }, [])
  useEffect(() => {
    function expired() {
      setUser(null)
      navigate('/login', { replace: true, state: { from: window.location.pathname } })
    }
    window.addEventListener('shopmini-logout', expired)
    return () => { window.removeEventListener('shopmini-logout', expired) }
  }, [navigate])

  function save(token: string, u: User) {
    localStorage.setItem(TOKEN_KEY, token)
    setUser(u)
    return u
  }
  return <AuthContext value={{
    user, loading,
    login: async (email, password) => {
      const res = await Auth.login(email, password)
      return save(res.token, res.user)
    },
    register: async (fullName, email, password) => {
      const res = await Auth.register(fullName, email, password)
      return save(res.token, res.user)
    },
    logout: () => { localStorage.removeItem(TOKEN_KEY); setUser(null) }
  }}>{children}</AuthContext>
}
