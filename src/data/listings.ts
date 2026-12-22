import { api } from './api'
import { fetchCategories, type Category } from './categories'

export interface NewListing {
  category_id: number
  title: string
  description: string | null
  price: number
  district: string
}

interface ListingResponse extends Omit<NewListing, 'district'> {
  id: number
  user_id: number
  district: string | null
  created_at: string
  image_url: string | null
  is_active: boolean
}

export const placeholder = '/listings/placeholder.svg'

function listingFromResponse(item: ListingResponse, categories: Category[]) {
  return {
    id: item.id,
    ownerId: item.user_id,
    active: item.is_active,
    publishedAt: item.created_at,
    category: categories.find(category => category.id === item.category_id)?.name ?? 'Other',
    categoryId: item.category_id,
    title: item.title,
    description: item.description ?? '',
    price: item.price,
    location: item.district ?? '',
    imageUrl: item.image_url ? '/api' + item.image_url : placeholder,
  }
}

export type Listing = ReturnType<typeof listingFromResponse>

export async function fetchListings(signal: AbortSignal, signedIn: boolean) {
  async function rows(path: string): Promise<ListingResponse[]> {
    const response = await api(path, { signal })
    return response.json()
  }

  const [categories, active, mine] = await Promise.all([
    fetchCategories(signal),
    rows('/listing'),
    signedIn ? rows('/listing/mine') : [],
  ])
  const unique = new Map([...active, ...mine].map(row => [row.id, row]))
  const listings = Array.from(unique.values(), row => listingFromResponse(row, categories))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  return { categories, listings }
}

export async function saveListing(input: NewListing, categories: Category[], id?: number) {
  const response = await api(id ? '/listing/' + id : '/listing', {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return listingFromResponse(await response.json(), categories)
}
