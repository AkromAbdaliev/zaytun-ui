import { useEffect, useState } from 'react'
import { fetchListings, type Listing } from '../data/listings'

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

  return { state, retry }
}
