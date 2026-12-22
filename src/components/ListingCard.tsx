import { Heart, MapPin } from 'lucide-react'

const timeZone = 'Asia/Tashkent'
const dateFormat = new Intl.DateTimeFormat('en-GB', { timeZone, dateStyle: 'long' })
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone, timeStyle: 'short' })

function formatPublishedAt(publishedAt: string) {
  const published = new Date(publishedAt)
  const date = dateFormat.format(published)
  return date === dateFormat.format() ? `Today at ${timeFormat.format(published)}` : date
}

interface ListingCardProps {
  title: string
  price: number
  location: string
  publishedAt: string
  imageUrl: string
  isFavourite: boolean
  onToggleFavourite: () => void
}

export default function ListingCard({
  title, price, location, publishedAt, imageUrl, isFavourite, onToggleFavourite,
}: ListingCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-surface">
      <img src={imageUrl} alt={title} className="aspect-square w-full object-cover md:aspect-8/5" />

      <div className="flex flex-1 flex-col p-2 md:p-5">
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
        <p className="mt-auto pt-2 text-sm font-semibold sm:text-lg md:text-xl">
          {price.toLocaleString('en-US')} UZS
        </p>
        <p className="mt-2 flex flex-col gap-1 text-xs text-muted md:flex-row md:flex-wrap md:items-center md:gap-2 md:text-sm">
          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {location}
          </span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <time dateTime={publishedAt}>{formatPublishedAt(publishedAt)}</time>
        </p>
      </div>
    </article>
  )
}
