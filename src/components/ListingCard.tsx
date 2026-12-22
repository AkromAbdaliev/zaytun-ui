import type { Favourites } from '../hooks/useFavourites'
import type { ReactNode } from 'react'
import { Heart, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import PublishedTime from './PublishedTime'

interface ListingCardProps {
  children?: ReactNode
  id: number
  title: string
  price: number
  location: string
  publishedAt: string
  imageUrl: string
  favourites: Favourites
}

export default function ListingCard({
  children, id, title, price, location, publishedAt, imageUrl, favourites,
}: ListingCardProps) {
  const isFavourite = favourites.ids.has(id)
  return (
    <article className="relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-surface motion-safe:transition-shadow hover:shadow-md">
      <img src={imageUrl} alt={title} className="aspect-square w-full object-cover md:aspect-8/5" />

      <div className="flex flex-1 flex-col p-2 md:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 wrap-anywhere text-sm font-medium md:text-lg">
            <Link
              to={`/listing/${id}`}
              className="after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
            >
              {title}
            </Link>
          </h3>
          <button
            type="button"
            aria-label={`Favourite ${title}`}
            aria-pressed={isFavourite}
            disabled={favourites.disabled(id)}
            onClick={() => favourites.toggle(id)}
            className="relative z-10 -m-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Heart size={20} fill={isFavourite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <p className="mt-auto pt-2 text-sm font-semibold sm:text-lg md:text-xl">
          {price.toLocaleString('en-US')} UZS
        </p>
        <p className="mt-2 flex flex-col gap-1 text-xs text-muted md:flex-row md:flex-wrap md:items-center md:gap-2 md:text-sm">
          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {location || 'Tashkent'}
          </span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <PublishedTime publishedAt={publishedAt} />
        </p>
      </div>
      {children && (
        <div className="relative border-t border-gray-200 p-2 text-sm md:p-3">
          {children}
        </div>
      )}
    </article>
  )
}
