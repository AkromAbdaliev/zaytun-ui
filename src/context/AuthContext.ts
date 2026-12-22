import { createContext, useContext } from 'react'

export interface DemoUser {
  email: string
  username?: string
}

interface AuthState {
  user: DemoUser | null
  startDemoSession: (user: DemoUser) => void
  endDemoSession: () => void
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth requires an AuthProvider')
  return auth
}
