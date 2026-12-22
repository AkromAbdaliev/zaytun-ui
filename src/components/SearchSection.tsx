import { Search } from 'lucide-react'
import LocationModal from './LocationModal'

interface SearchSectionProps {
  districts: string[]
  query: string
  onQueryChange: (query: string) => void
  district: string
  onDistrictChange: (district: string) => void
}

export default function SearchSection({
  query, onQueryChange, districts, district, onDistrictChange,
}: SearchSectionProps) {
  return (
    <section className="md:rounded-2xl md:bg-accent md:p-8">

      <h1 className="sr-only font-bold text-heading md:not-sr-only md:text-4xl">
        Find something great.
      </h1>

      <p className="mt-2 hidden text-primary md:block">
        Discover new and pre-loved items around you.
      </p>

      <form
        role="search"
        onSubmit={event => {
          event.preventDefault()
          const heading = document.getElementById('listings-heading')
          if (!heading) return

          const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          heading.focus({ preventScroll: true })
          heading.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
          if (!reducedMotion) {
            heading.closest('section')?.animate(
              [{ opacity: 0.6, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
              { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
            )
          }
        }}
        className="flex items-center gap-2 rounded-xl bg-surface p-2 focus-within:ring-2 focus-within:ring-primary md:mt-6 md:gap-3"
      >

        <Search className="ml-2 hidden text-muted md:block" size={22} />

        <input
          type="search"
          value={query}
          onChange={event => onQueryChange(event.target.value)}
          aria-label="Search listings"
          placeholder="Search items..."
          className="min-w-0 flex-1 p-2 outline-none"
        />

        <button
          type="submit"
          aria-label="Search"
          className="cursor-pointer rounded-lg bg-primary p-3 font-medium text-white motion-safe:transition hover:bg-primary/90 motion-safe:active:scale-95 md:px-6"
        >
          <Search className="md:hidden" size={20} />
          <span className="hidden md:inline">Search</span>
        </button>

      </form>

      <LocationModal districts={districts} district={district} onDistrictChange={onDistrictChange} />
    </section>
  )
}
