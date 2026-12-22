import { useEffect, useState } from 'react'
import { createPath, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { api, ApiError } from '../data/api'

interface Favourite {
  id: number
  listing_id: number
}

export function useFavourites() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const signedIn = !!user
  const [rows, setRows] = useState<Favourite[] | null>(signedIn ? null : [])
  const [pending, setPending] = useState<number[]>([])
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!signedIn) return
    const controller = new AbortController()
    const { signal } = controller
    api('/favourite', { signal })
      .then(response => response.json())
      .then((saved: Favourite[]) => {
        if (!signal.aborted) setRows(saved)
      })
      .catch(() => {
        if (!signal.aborted) setError('Couldn’t load your favourites.')
      })
    return () => controller.abort()
  }, [signedIn, attempt])

  function retry() {
    setRows(null)
    setError('')
    setAttempt(count => count + 1)
  }

  function forget(id: number) {
    setRows(current => current?.filter(row => row.listing_id !== id) ?? null)
  }

  async function toggle(id: number) {
    if (!user) {
      navigate('/login', { state: { returnTo: createPath(location) } })
      return
    }
    if (!rows || pending.includes(id)) return
    const existing = rows.find(row => row.listing_id === id)
    setPending(ids => [...ids, id])
    setError('')
    try {
      if (existing) {
        await api('/favourite/' + existing.id, { method: 'DELETE' })
        forget(id)
      } else {
        const response = await api('/favourite?listing_id=' + id, { method: 'POST' })
        const saved: Favourite = await response.json()
        setRows(current => current && [...current, saved])
      }
    } catch (err) {
      if (err instanceof ApiError && (err.status === 409 || (existing && err.status === 404))) {
        retry()
      } else {
        setError('Couldn’t update your favourites. Please try again.')
      }
    } finally {
      setPending(ids => ids.filter(item => item !== id))
    }
  }

  return {
    ids: new Set(rows?.map(row => row.listing_id)),
    loading: rows === null,
    disabled: (id: number) => !rows || pending.includes(id),
    error, retry, toggle, forget,
  }
}

export type Favourites = ReturnType<typeof useFavourites>
