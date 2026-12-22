import { useState, type ReactNode } from 'react'
import { AuthContext, type DemoUser } from './AuthContext'

const sessionKey = 'zaytun.demoSession'

function loadSession(): DemoUser | null {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(sessionKey) ?? 'null')
    if (!value || typeof value !== 'object' || !('email' in value) ||
        typeof value.email !== 'string' || !value.email.trim()) return null

    const username = 'username' in value ? value.username : undefined
    if (username !== undefined && typeof username !== 'string') return null
    return { email: value.email, username }
  } catch {
    return null
  }
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(loadSession)

  function updateSession(next: DemoUser | null) {
    setUser(next)
    try {
      if (next) {
        sessionStorage.setItem(sessionKey, JSON.stringify({ email: next.email, username: next.username }))
      } else {
        sessionStorage.removeItem(sessionKey)
      }
    } catch {
      // Keep the demo usable in memory if browser storage is blocked.
    }
  }

  return (
    <AuthContext value={{ user, startDemoSession: updateSession, endDemoSession: () => updateSession(null) }}>
      {children}
    </AuthContext>
  )
}
