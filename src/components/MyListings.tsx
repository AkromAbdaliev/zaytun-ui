import { PackageOpen, Pencil, Plus } from 'lucide-react'
import { Link } from 'react-router'
import type { Listing } from '../data/listings'
import DeleteListingDialog from './DeleteListingDialog'
import ListingCard from './ListingCard'

interface MyListingsProps {
  listings: Listing[]
  favourites: number[]
  onToggleFavourite: (id: number) => void
  onDelete: (id: number) => void
}

export default function MyListings({ listings, favourites, onToggleFavourite, onDelete }: MyListingsProps) {
  return (
    <section aria-labelledby="my-listings-heading" className="mt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="my-listings-heading" className="text-xl font-semibold md:text-2xl">
          My listings ({listings.length})
        </h2>
        <Link to="/sell" className="flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 motion-safe:transition motion-safe:active:scale-95">
          <Plus size={18} /> Sell an item
        </Link>
      </div>
      {listings.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-surface px-4 py-10 text-center">
          <PackageOpen size={36} className="mx-auto mb-3 text-primary" />
          <p className="font-semibold">No listings yet</p>
          <p className="mt-1 text-sm text-muted">Items you list in this browser will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map(listing => (
            <ListingCard
              key={listing.id}
              {...listing}
              isFavourite={favourites.includes(listing.id)}
              onToggleFavourite={() => onToggleFavourite(listing.id)}
            >
              <div className="grid grid-cols-2 gap-1">
                <Link
                  to={`/listing/${listing.id}/edit`}
                  aria-label={`Edit listing: ${listing.title}`}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl font-medium text-primary hover:bg-accent motion-safe:transition motion-safe:active:scale-95"
                >
                  <Pencil size={16} /> Edit
                </Link>
                <DeleteListingDialog listing={listing} onDelete={onDelete} />
              </div>
            </ListingCard>
          ))}
        </div>
      )}
    </section>
  )
}
