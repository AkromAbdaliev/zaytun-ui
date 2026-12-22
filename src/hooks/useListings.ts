import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../data/api'
import type { Category } from '../data/categories'
import { fetchListings, saveListing, placeholder, type Listing, type NewListing } from '../data/listings'

type ListingState =
  | { status: 'loading' | 'error' }
  | { status: 'ready'; listings: Listing[]; categories: Category[] }

export function useListings() {
  const { user } = useAuth()
  const [state, setState] = useState<ListingState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const signedIn = !!user

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    fetchListings(signal, signedIn)
      .then(data => {
        if (!signal.aborted) setState({ status: 'ready', ...data })
      })
      .catch(() => {
        if (!signal.aborted) setState({ status: 'error' })
      })
    return () => controller.abort()
  }, [attempt, signedIn])

  function retry() {
    setState({ status: 'loading' })
    setAttempt(count => count + 1)
  }

  function changeListings(change: (listings: Listing[]) => Listing[]) {
    setState(current => current.status === 'ready'
      ? { ...current, listings: change(current.listings) }
      : current)
  }

  async function save(input: NewListing, id?: number) {
    if (state.status !== 'ready') throw new Error('Listings unavailable')
    const saved = await saveListing(input, state.categories, id)
    changeListings(items => id ? items.map(item => item.id === id ? saved : item) : [saved, ...items])
    return saved.id
  }

  async function savePhoto(id: number, photo: Blob | null) {
    const path = '/listing/' + id + '/image'
    await api(path, photo ? { method: 'PUT', body: photo } : { method: 'DELETE' })
    const imageUrl = photo ? '/api' + path + '?v=' + Date.now() : placeholder
    changeListings(items => items.map(item => item.id === id ? { ...item, imageUrl } : item))
  }

  async function deleteListing(id: number) {
    await api('/listing/' + id, { method: 'DELETE' })
    changeListings(items => items.filter(item => item.id !== id))
  }

  const mine = state.status === 'ready' ? state.listings.filter(item => item.ownerId === user?.id) : []
  return { state, mine, retry, save, savePhoto, deleteListing }
}
