import { useState } from 'react'
import { Link } from 'react-router'
import type { Listing } from '../data/listings'
import ListingCard from './ListingCard'
import ListingControls, { type PriceRange, type SortOrder } from './ListingControls'

const initialCount = 4

interface ListingGridProps {
  listings: Listing[]
  sort: SortOrder
  onSortChange: (sort: SortOrder) => void
  price: PriceRange
  onPriceChange: (price: PriceRange) => void
  district: string
  category: string | null
  searchTerm: string
  savedOnly: boolean
  favourites: number[]
  onToggleFavourite: (id: number) => void
}

export default function ListingGrid({
  listings, price, onPriceChange, sort, onSortChange,
  district, category, searchTerm, savedOnly, favourites, onToggleFavourite,
}: ListingGridProps) {
  const [visibleCount, setVisibleCount] = useState(initialCount)
  const matches = savedOnly
    ? listings.filter(listing => favourites.includes(listing.id))
    : listings.filter(listing =>
        (price.min === undefined || listing.price >= price.min) &&
        (price.max === undefined || listing.price <= price.max) &&
        (!district || listing.location === district) &&
        (category === null || listing.category === category) &&
        listing.title.toLowerCase().includes(searchTerm)
      )

  // filter() returns a fresh array, so sorting it keeps the original listing order intact.
  if (!savedOnly) {
    if (sort === 'low') matches.sort((a, b) => a.price - b.price)
    if (sort === 'high') matches.sort((a, b) => b.price - a.price)
    if (sort === 'newest') matches.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  }

  const visibleListings = savedOnly ? matches : matches.slice(0, visibleCount)
  const canPaginate = !savedOnly && matches.length > initialCount
  const showingAll = visibleCount >= matches.length

  return (
    <section aria-labelledby="listings-heading" className="mt-6 md:mt-8">
      {savedOnly ? (
        <h1 id="listings-heading" className="mb-4 text-2xl font-semibold">Saved listings</h1>
      ) : (
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 id="listings-heading" tabIndex={-1} aria-live="polite" className="scroll-mt-52 text-xl font-semibold md:scroll-mt-4 md:text-2xl">
            {category || district || searchTerm || price.min !== undefined || price.max !== undefined ? `${category ?? 'Results'} (${matches.length})` : (
              <>Discover<span className="hidden md:inline"> listings</span></>
            )}
          </h2>
          {canPaginate && (
            <button
              type="button"
              className="cursor-pointer py-2 text-sm font-medium text-primary hover:underline md:text-base"
              onClick={() => setVisibleCount(showingAll ? initialCount : matches.length)}
            >
              {showingAll ? 'Show less' : 'View all'}
            </button>
          )}
        </div>
      )}

      {!savedOnly && (
        <ListingControls
          sort={sort}
          onSortChange={order => {
            setVisibleCount(initialCount)
            onSortChange(order)
          }}
          price={price}
          onPriceChange={range => {
            setVisibleCount(initialCount)
            onPriceChange(range)
          }}
        />
      )}

      {visibleListings.length === 0 && (
        <p className="text-muted">
          {savedOnly ? 'Tap the heart on a listing to save it here.' : listings.length === 0 ? (
            <>No listings yet. <Link to="/sell" className="font-medium text-primary underline">Sell the first item</Link></>
          ) : 'No listings found. Try changing your filters or search.'}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {visibleListings.map(listing => (
          <ListingCard
            key={listing.id}
            {...listing}
            isFavourite={favourites.includes(listing.id)}
            onToggleFavourite={() => onToggleFavourite(listing.id)}
          />
        ))}
      </div>

      {canPaginate && (
        <button
          type="button"
          className="mx-auto mt-6 block cursor-pointer rounded-lg border border-primary px-5 py-3 font-medium text-primary hover:bg-accent"
          onClick={() => setVisibleCount(count => showingAll ? initialCount : count + 2)}
        >
          {showingAll ? 'Show fewer listings' : 'Load more listings'}
        </button>
      )}
    </section>
  )
}
