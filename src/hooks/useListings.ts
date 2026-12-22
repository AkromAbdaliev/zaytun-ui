import { useEffect, useState } from 'react'
import { fetchListings, loadLocalListings, saveLocalListing, type Listing, type NewListing } from '../data/listings'

type ListingState =
  | { status: 'loading' | 'error' }
  | { status: 'ready'; listings: Listing[] }

export function useListings() {
  const [state, setState] = useState<ListingState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetchListings(signal)
      .then(listings => {
        if (!signal.aborted) setState({ status: 'ready', listings: [...loadLocalListings(), ...listings] })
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
    const listing = saveLocalListing(input)
    setState(current => current.status === 'ready'
      ? { status: 'ready', listings: [listing, ...current.listings] }
      : current
    )
    return listing.id
  }

  return { state, retry, createListing }
}
