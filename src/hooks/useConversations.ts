import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { api } from '../data/api'
import type { Conversation } from '../data/messages'

export function useConversations() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const polling = pathname.startsWith('/messages')
  const notifications = pathname === '/notifications'
  const [threads, setThreads] = useState<Conversation[]>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const refresh = useCallback(() => setAttempt(count => count + 1), [])

  useEffect(() => {
    if (!user) return
    const controller = new AbortController()
    const { signal } = controller
    let timer: number

    async function load() {
      if (document.hidden) return
      try {
        const response = await api('/messages/conversations', { signal })
        const data: Conversation[] = await response.json()
        if (!signal.aborted) {
          setThreads(data)
          setFailed(false)
        }
      } catch {
        if (!signal.aborted) setFailed(true)
      } finally {
        if (polling && !signal.aborted) timer = window.setTimeout(load, 5000)
      }
    }

    void load()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      controller.abort()
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [user, polling, notifications, attempt, refresh])

  return { threads: threads ?? [], loading: !threads && !failed, failed, refresh }
}

export type Conversations = ReturnType<typeof useConversations>
