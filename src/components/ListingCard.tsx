import { Heart, MapPin } from 'lucide-react'

interface ListingCardProps {
  title: string
  price: number
  location: string
  imageUrl: string
  isFavourite: boolean
  onToggleFavourite: () => void
}

export default function ListingCard({
  title, price, location, imageUrl, isFavourite, onToggleFavourite,
}: ListingCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-surface">
      <img src={imageUrl} alt={title} className="aspect-square w-full object-cover md:aspect-8/5" />

      <div className="p-2 md:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 wrap-anywhere text-sm font-medium md:text-lg">{title}</h3>
          <button
            type="button"
            aria-label={`Favourite ${title}`}
            aria-pressed={isFavourite}
            onClick={onToggleFavourite}
            className="-m-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Heart size={20} fill={isFavourite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <p className="mt-2 text-sm font-semibold sm:text-lg md:text-xl">
          {price.toLocaleString('en-US')} UZS
        </p>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted md:text-sm">
          <MapPin size={16} />
          {location}
        </p>
      </div>
    </article>
  )
}
