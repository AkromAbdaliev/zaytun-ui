import { useState, type ReactNode } from 'react'
import { AuthContext, type DemoUser } from './AuthContext'

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null)

  return (
    <AuthContext value={{ user, startDemoSession: setUser, endDemoSession: () => setUser(null) }}>
      {children}
    </AuthContext>
  )
}
