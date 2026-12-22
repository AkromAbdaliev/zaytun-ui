import { createContext, useContext } from 'react'

export interface User {
  id: number
  email: string
  username: string | null
  district: string | null
}

interface Credentials {
  email: string
  password: string
  username?: string
  phone?: string
}

interface AuthState {
  user: User | null
  authenticate: (mode: 'login' | 'register', credentials: Credentials) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (username: string, district: string | null) => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth requires an AuthProvider')
  return auth
}
