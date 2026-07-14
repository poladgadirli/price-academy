import { useCallback, useMemo, useState } from 'react'
import { loginAdmin } from '../services/authService'
import { AuthContext } from './authContextObject'

const ADMIN_TOKEN_KEY = 'price_academy_admin_token'

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY))

  const login = useCallback(async (credentials) => {
    const accessToken = await loginAdmin(credentials)

    localStorage.setItem(ADMIN_TOKEN_KEY, accessToken)
    setToken(accessToken)

    return accessToken
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_KEY)
    setToken(null)
  }, [])

  const value = useMemo(() => ({
    token,
    isAuthenticated: Boolean(token),
    login,
    logout,
  }), [login, logout, token])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
