import { useState } from 'react'
import { Bike, BookOpen, Car, House, LayoutGrid, Shirt, Smartphone, Sofa } from 'lucide-react'

const categories = [
  { name: 'Electronics', shortName: 'Tech', icon: Smartphone },
  { name: 'Vehicles', shortName: 'Cars', icon: Car },
  { name: 'Property', shortName: 'Homes', icon: House },
  { name: 'Fashion', icon: Shirt },
  { name: 'Furniture', icon: Sofa },
  { name: 'Sports', icon: Bike },
  { name: 'Books', icon: BookOpen },
]

const tile = 'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl bg-surface py-4 text-xs font-medium transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary md:py-6 md:text-base'

export default function CategoryGrid() {
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section aria-labelledby="category-heading" className="mt-6 md:mt-8">
      <h2 id="category-heading" className="sr-only md:not-sr-only md:mb-4 md:text-2xl md:font-semibold">
        Browse categories
      </h2>

      <div className="grid grid-cols-4 gap-2 md:gap-4">
        {categories.map(({ name, shortName, icon: Icon }) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === name}
            onClick={() => setSelected(selected === name ? null : name)}
            className={`${tile} aria-pressed:bg-accent aria-pressed:ring-2 aria-pressed:ring-primary ${!shortName && !expanded ? 'max-md:hidden' : ''}`}
          >
            <Icon className="size-5 text-primary md:size-7" />
            <span className="md:hidden">{shortName ?? name}</span>
            <span className="hidden md:inline">{name}</span>
          </button>
        ))}

        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className={`${tile} md:hidden`}
        >
          <LayoutGrid className="size-5 text-primary" />
          {expanded ? 'Less' : 'More'}
        </button>
        <button
          type="button"
          onClick={() => setSelected(null)}
          className={`${tile} max-md:hidden`}
        >
          <LayoutGrid className="size-7 text-primary" />
          View all
        </button>
      </div>
    </section>
  )
}
