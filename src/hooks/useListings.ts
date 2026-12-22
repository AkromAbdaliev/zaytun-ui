import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'
import {
  deleteLocalListing, fetchListings, loadLocalListings, saveLocalListing, updateLocalListing,
  type Listing, type NewListing,
} from '../data/listings'

type ListingState =
  | { status: 'loading' | 'error' }
  | { status: 'ready'; listings: Listing[] }

export function useListings() {
  const { user } = useAuth()
  const localKey = `zaytun.listings.${user?.id ?? 'guest'}`
  const [localListings, setLocalListings] = useState(() => loadLocalListings(localKey))
  const [state, setState] = useState<ListingState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetchListings(signal)
      .then(listings => {
        if (!signal.aborted) setState({ status: 'ready', listings })
      })
      .catch(() => {
        if (!signal.aborted) setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt(count => count + 1)
  }

  function createListing(input: NewListing) {
    const listing = saveLocalListing(localKey, input)
    setLocalListings(current => [listing, ...current])
    return listing.id
  }

  function updateListing(id: number, input: NewListing) {
    const updated = updateLocalListing(localKey, id, input)
    setLocalListings(current => current.map(item => item.id === id ? updated : item))
    return id
  }

  function deleteListing(id: number) {
    const remaining = deleteLocalListing(localKey, id)
    setLocalListings(remaining)
  }

  const combined: ListingState = state.status === 'ready'
    ? { status: 'ready', listings: [...localListings, ...state.listings] }
    : state

  return { state: combined, localListings, retry, createListing, updateListing, deleteListing }
}
