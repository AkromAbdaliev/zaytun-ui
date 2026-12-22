import { useState } from 'react'
import { listings } from '../data/listings'
import ListingCard from './ListingCard'

const initialCount = 4

interface ListingGridProps {
  savedOnly: boolean
  favourites: number[]
  onToggleFavourite: (id: number) => void
}

export default function ListingGrid({ savedOnly, favourites, onToggleFavourite }: ListingGridProps) {
  const [visibleCount, setVisibleCount] = useState(initialCount)
  const showingAll = visibleCount >= listings.length
  const visibleListings = savedOnly
    ? listings.filter(listing => favourites.includes(listing.id))
    : listings.slice(0, visibleCount)

  return (
    <section aria-labelledby="listings-heading" className="mt-6 md:mt-8">
      {savedOnly ? (
        <h1 id="listings-heading" className="mb-4 text-2xl font-semibold">Saved listings</h1>
      ) : (
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 id="listings-heading" className="text-xl font-semibold md:text-2xl">
            Discover<span className="hidden md:inline"> listings</span>
          </h2>
          <button
            type="button"
            className="cursor-pointer py-2 text-sm font-medium text-primary hover:underline md:text-base"
            onClick={() => setVisibleCount(showingAll ? initialCount : listings.length)}
          >
            {showingAll ? 'Show less' : 'View all'}
          </button>
        </div>
      )}

      {visibleListings.length === 0 && (
        <p className="text-muted">Tap the heart on a listing to save it here.</p>
      )}

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {visibleListings.map(({ id, ...listing }) => (
          <ListingCard
            key={id}
            {...listing}
            isFavourite={favourites.includes(id)}
            onToggleFavourite={() => onToggleFavourite(id)}
          />
        ))}
      </div>

      {!savedOnly && listings.length > initialCount && (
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
