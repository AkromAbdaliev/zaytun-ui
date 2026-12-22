import { useEffect, useState, type ReactNode } from 'react'
import { api, ApiError } from '../data/api'
import { AuthContext, type User } from './AuthContext'

const headers = { 'Content-Type': 'application/json' }

async function getUser(signal?: AbortSignal): Promise<User> {
  const response = await api('/auth/me', { signal })
  return response.json()
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    getUser(signal).then(current => {
      if (!signal.aborted) setUser(current)
    }).catch(error => {
      if (signal.aborted) return
      if (error instanceof ApiError && error.status === 401) setUser(null)
      else setFailed(true)
    })
    return () => controller.abort()
  }, [])

  if (failed) return (
    <main className="p-8 text-center">
      <p role="alert">Couldn’t check your session.</p>
      <button className="mt-3 min-h-11 cursor-pointer text-primary underline"
        onClick={() => window.location.reload()}>Try again</button>
    </main>
  )
  if (user === undefined) return <p role="status" className="p-8 text-center">Checking your session…</p>

  return (
    <AuthContext.Provider key={user?.id ?? 'guest'} value={{
      user,
      async authenticate(mode, credentials) {
        await api('/auth/' + mode, { method: 'POST', headers, body: JSON.stringify(credentials) })
        setUser(await getUser())
      },
      async logout() {
        await api('/auth/logout', { method: 'POST' })
        setUser(null)
      },
      async updateProfile(username, district) {
        const response = await api('/auth/me', {
          method: 'PATCH', headers, body: JSON.stringify({ username, district }),
        })
        setUser(await response.json())
      },
    }}>
      {children}
    </AuthContext.Provider>
  )
}
