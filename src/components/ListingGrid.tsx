import { useState } from 'react'
import { listings } from '../data/listings'
import ListingCard from './ListingCard'

const initialCount = 4

export default function ListingGrid() {
  const [visibleCount, setVisibleCount] = useState(initialCount)
  const [favourites, setFavourites] = useState<number[]>([])
  const showingAll = visibleCount >= listings.length

  function toggleFavourite(id: number) {
    setFavourites(ids => ids.includes(id)
      ? ids.filter(itemId => itemId !== id)
      : [...ids, id]
    )
  }

  return (
    <section aria-labelledby="listings-heading" className="mt-6 md:mt-8">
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

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {listings.slice(0, visibleCount).map(({ id, ...listing }) => (
          <ListingCard
            key={id}
            {...listing}
            isFavourite={favourites.includes(id)}
            onToggleFavourite={() => toggleFavourite(id)}
          />
        ))}
      </div>

      {listings.length > initialCount && (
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
