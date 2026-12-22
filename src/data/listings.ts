import { categories, type Category } from './categories'

export interface Listing {
  id: number
  publishedAt: string
  category: Category
  title: string
  description?: string
  price: number
  location: string
  imageUrl: string
}

function isListing(value: unknown): value is Listing {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<Listing>
  return Number.isSafeInteger(item.id)
    && typeof item.title === 'string'
    && (item.description === undefined || typeof item.description === 'string')
    && typeof item.price === 'number' && Number.isFinite(item.price)
    && typeof item.location === 'string'
    && typeof item.imageUrl === 'string'
    && typeof item.publishedAt === 'string' && !Number.isNaN(Date.parse(item.publishedAt))
    && categories.some(category => category.name === item.category)
}

export async function fetchListings(signal: AbortSignal): Promise<Listing[]> {
  const response = await fetch('/listings.json', { signal })
  if (!response.ok) throw new Error('Could not load listings')

  const data: unknown = await response.json()
  if (!Array.isArray(data) || !data.every(isListing)) {
    throw new Error('Invalid listing data')
  }
  return data
}

export type NewListing = Omit<Listing, 'id' | 'publishedAt'>

export function loadLocalListings(localKey: string): Listing[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(localKey) ?? '[]')
    return Array.isArray(data) ? data.filter(isListing) : []
  } catch {
    return []
  }
}

export function saveLocalListing(localKey: string, input: NewListing): Listing {
  const previous = loadLocalListings(localKey)
  const id = Math.max(Date.now(), ...previous.map(item => item.id + 1))
  const listing = { ...input, id, publishedAt: new Date().toISOString() }
  localStorage.setItem(localKey, JSON.stringify([listing, ...previous]))
  return listing
}

export function updateLocalListing(localKey: string, id: number, input: NewListing): Listing {
  const previous = loadLocalListings(localKey)
  const original = previous.find(item => item.id === id)
  if (!original) throw new Error('Local listing no longer available')

  const updated = { ...input, id, publishedAt: original.publishedAt }
  const listings = previous.map(item => item.id === id ? updated : item)
  localStorage.setItem(localKey, JSON.stringify(listings))
  return updated
}

export function deleteLocalListing(localKey: string, id: number): Listing[] {
  const previous = loadLocalListings(localKey)
  const remaining = previous.filter(item => item.id !== id)
  if (remaining.length === previous.length) throw new Error('Local listing no longer available')

  localStorage.setItem(localKey, JSON.stringify(remaining))
  return remaining
}
