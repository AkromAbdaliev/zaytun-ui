import { useEffect, useState } from 'react'
import CategoryGrid from './components/CategoryGrid'
import Footer from './components/Footer'
import Header from './components/Header'
import type { PriceRange, SortOrder } from './components/ListingControls'
import ListingGrid from './components/ListingGrid'
import ListingStatus from './components/ListingStatus'
import MobileNav, { type Page } from './components/MobileNav'
import SearchSection from './components/SearchSection'
import type { Category } from './data/categories'
import { useListings } from './hooks/useListings'

const messages = {
  Sell: 'Creating listings is not available yet.',
  Chat: 'You have no messages yet.',
  Profile: 'Profile settings are not available yet.',
  Notifications: 'You have no notifications yet.',
}

const favouritesKey = 'zaytun.favourites'

function loadFavourites(): number[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(favouritesKey) ?? '[]')
    if (!Array.isArray(ids)) return []
    return ids.filter((id: unknown): id is number => Number.isSafeInteger(id))
  } catch {
    return []
  }
}

function App() {
  const { state, retry } = useListings()
  const districts = state.status === 'ready'
    ? [...new Set(state.listings.map(listing => listing.location))].sort()
    : []
  const [page, setPage] = useState<Page>('Home')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | null>(null)
  const [district, setDistrict] = useState('')
  const [price, setPrice] = useState<PriceRange>({})
  const [sort, setSort] = useState<SortOrder>('default')
  const searchTerm = query.trim().toLowerCase()
  const [favourites, setFavourites] = useState(loadFavourites)

  useEffect(() => {
    try {
      localStorage.setItem(favouritesKey, JSON.stringify(favourites))
    } catch {
      // Keep favourites in React state if browser storage is blocked or full.
    }
  }, [favourites])

  function navigate(nextPage: Page) {
    setPage(nextPage)
    window.scrollTo(0, 0)
  }

  function toggleFavourite(id: number) {
    setFavourites(ids => ids.includes(id)
      ? ids.filter(itemId => itemId !== id)
      : [...ids, id]
    )
  }

  return (
    <div className="pb-[calc(4rem+1px+env(safe-area-inset-bottom))] md:pb-0">
      <div className="max-md:sticky max-md:top-0 max-md:z-30 max-md:bg-background">
        <Header onNavigate={navigate} />
        {page === 'Home' && (
          <div className="mx-auto max-w-7xl px-4 pt-4 md:px-6 md:pt-8">
            <SearchSection
              districts={districts}
              query={query}
              onQueryChange={setQuery}
              district={district}
              onDistrictChange={setDistrict}
            />
          </div>
        )}
      </div>
      <main className={`mx-auto flow-root min-h-[65dvh] max-w-7xl px-4 pb-4 md:px-6 md:pb-8 ${page === "Home" ? "" : "pt-4 md:pt-8"}`}>
        {page === 'Home' && <CategoryGrid selected={category} onSelect={setCategory} />}
        {page === 'Home' || page === 'Saved' ? (
          state.status === 'ready' ? (
            <ListingGrid
              listings={state.listings}
              key={`${category}:${district}:${searchTerm}`}
              district={district}
              sort={sort}
              onSortChange={setSort}
              price={price}
              onPriceChange={setPrice}
              category={category}
              searchTerm={searchTerm}
              savedOnly={page === 'Saved'}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
            />
          ) : (
            <ListingStatus status={state.status} savedOnly={page === 'Saved'} onRetry={retry} />
          )
        ) : (
          <section className="py-8 text-center">
            <h1 className="text-2xl font-semibold">{page}</h1>
            <p className="mt-2 text-muted">{messages[page]}</p>
            <button className="mt-4 cursor-pointer text-primary underline" onClick={() => navigate('Home')}>
              Back to home
            </button>
          </section>
        )}
      </main>
      <Footer />
      <MobileNav activePage={page} onNavigate={navigate} />
    </div>
  )
}

export default App
