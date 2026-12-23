import type { Favourites } from '../hooks/useFavourites'
import { ArrowLeft, Heart, MapPin, MessageCircle, Pencil } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../context/AuthContext'
import DeleteListingDialog from '../components/DeleteListingDialog'
import PublishedTime from '../components/PublishedTime'
import type { Listing } from '../data/listings'

interface ListingDetailsProps {
  listings: Listing[]
  favourites: Favourites
  onDelete: (id: number) => Promise<void>
}

export default function ListingDetails({
  listings, favourites, onDelete,
}: ListingDetailsProps) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { id } = useParams()
  const listing = listings.find(item => String(item.id) === id)

  if (!listing) {
    return (
      <section className="py-8 text-center">
        <h1 className="text-2xl font-semibold">Listing not found</h1>
        <Link to="/" className="mt-4 inline-block text-primary underline">Browse listings</Link>
      </section>
    )
  }

  const isOwner = listing.ownerId === user?.id
  const saved = favourites.ids.has(listing.id)

  return (
    <article>
      <Link to="/" className="mb-4 inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline">
        <ArrowLeft size={18} />
        All listings
      </Link>
      <div className="grid overflow-hidden rounded-2xl border border-gray-200 bg-surface md:grid-cols-2">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="aspect-4/3 w-full object-contain bg-background"
        />
        <div className="flex min-w-0 flex-col items-start gap-4 p-5 md:p-8">
          <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">
            {listing.category}
          </span>
          <h1 className="text-2xl font-bold wrap-anywhere md:text-4xl">{listing.title}</h1>
          <p className="text-xl font-semibold md:text-2xl">{listing.price.toLocaleString('en-US')} UZS</p>
          <div className="space-y-2 text-sm text-muted">
            <p className="flex items-center gap-1"><MapPin size={16} /> {listing.location && listing.location + ', '}Tashkent</p>
            <PublishedTime publishedAt={listing.publishedAt} />
          </div>
          {listing.description && (
            <p className="whitespace-pre-wrap wrap-anywhere">{listing.description}</p>
          )}
          <button
            type="button"
            aria-pressed={saved}
            disabled={favourites.disabled(listing.id)}
            onClick={() => favourites.toggle(listing.id)}
            className="mt-auto flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 font-medium text-white motion-safe:transition hover:bg-primary/90 motion-safe:active:scale-[0.98] aria-pressed:bg-accent aria-pressed:text-primary"
          >
            <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
            {saved ? 'Saved' : 'Save listing'}
          </button>
          {!isOwner && (
            <Link
              to={`/messages/${listing.id}/${listing.ownerId}`}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-primary/30 font-medium text-primary motion-safe:transition hover:bg-accent motion-safe:active:scale-[0.98]"
            >
              <MessageCircle size={18} /> Message seller
            </Link>
          )}
          {user && isOwner && (
            <>
              <Link
                to={`/listing/${listing.id}/edit`}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-primary/30 font-medium text-primary motion-safe:transition hover:bg-accent motion-safe:active:scale-[0.98]"
              >
                <Pencil size={18} />
                Edit listing
              </Link>
              <DeleteListingDialog
                listing={listing}
                onDelete={async id => {
                  await onDelete(id)
                  navigate('/', { replace: true })
                }}
              />
            </>
          )}
        </div>
      </div>
    </article>
  )
}
