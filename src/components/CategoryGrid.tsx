import { useState } from 'react'
import { LayoutGrid } from 'lucide-react'
import { categories, type Category } from '../data/categories'

interface CategoryGridProps {
  selected: Category | null
  onSelect: (category: Category | null) => void
}

const tile = 'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl bg-surface py-4 text-xs font-medium transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary md:py-6 md:text-base'

export default function CategoryGrid({ selected, onSelect }: CategoryGridProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <section aria-labelledby="category-heading" className="mt-6 md:mt-8">
      <h2 id="category-heading" className="sr-only md:not-sr-only md:mb-4 md:text-2xl md:font-semibold">
        Browse categories
      </h2>

      <div className="grid grid-cols-4 gap-2 md:gap-4">
        {categories.map(category => {
          const { name, icon: Icon } = category
          const shortName = 'shortName' in category ? category.shortName : null
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected === name}
              onClick={() => onSelect(selected === name ? null : name)}
              className={`${tile} aria-pressed:bg-accent aria-pressed:ring-2 aria-pressed:ring-primary ${!shortName && !expanded ? 'max-md:hidden' : ''}`}
            >
              <Icon className="size-5 text-primary md:size-7" />
              <span className="md:hidden">{shortName ?? name}</span>
              <span className="hidden md:inline">{name}</span>
            </button>
          )
        })}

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
          onClick={() => onSelect(null)}
          className={`${tile} max-md:hidden`}
        >
          <LayoutGrid className="size-7 text-primary" />
          View all
        </button>
      </div>
      {selected && (
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="mt-2 min-h-11 cursor-pointer text-sm font-medium text-primary underline md:hidden"
        >
          Clear category ({selected})
        </button>
      )}
    </section>
  )
}
