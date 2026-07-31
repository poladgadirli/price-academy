import { useContext } from 'react'
import { AuthContext } from './authContextObject'

const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth yalnız AuthProvider daxilində istifadə edilə bilər.')
  }

  return context
}

export default useAuth
