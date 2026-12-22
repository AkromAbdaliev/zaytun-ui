import { useState } from 'react'
import { Heart, MapPin } from 'lucide-react'

interface ListingCardProps {
  title: string
  price: number
  location: string
  imageUrl: string
}

export default function ListingCard({ title, price, location, imageUrl }: ListingCardProps) {
  const [isFavourite, setIsFavourite] = useState(false)

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-surface">
      <img src={imageUrl} alt={title} className="aspect-[8/5] w-full object-cover" />

      <div className="p-4 md:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-medium md:text-lg">{title}</h3>
          <button
            type="button"
            aria-label={`Favourite ${title}`}
            aria-pressed={isFavourite}
            onClick={() => setIsFavourite(!isFavourite)}
            className="-m-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Heart size={20} fill={isFavourite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <p className="mt-2 text-lg font-semibold md:text-xl">
          {price.toLocaleString('en-US')} UZS
        </p>
        <p className="mt-2 flex items-center gap-1 text-sm text-muted">
          <MapPin size={16} />
          {location}
        </p>
      </div>
    </article>
  )
}
