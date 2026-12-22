import { Check, ChevronDown, MapPin, Search, X } from 'lucide-react'
import { listings } from '../data/listings'

const districts = [...new Set(listings.map(listing => listing.location))].sort()

interface SearchSectionProps {
  query: string
  onQueryChange: (query: string) => void
  district: string
  onDistrictChange: (district: string) => void
}

export default function SearchSection({
  query, onQueryChange, district, onDistrictChange,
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
          heading?.focus({ preventScroll: true })
          heading?.scrollIntoView()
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
          className="cursor-pointer rounded-lg bg-primary p-3 font-medium text-white md:px-6"
        >
          <Search className="md:hidden" size={20} />
          <span className="hidden md:inline">Search</span>
        </button>

      </form>

      <button
        type="button"
        popoverTarget="district-picker"
        className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-medium text-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary md:mt-4 md:bg-surface/70"
      >
        <MapPin size={18} />
        {district || 'All Tashkent districts'}
        <ChevronDown size={16} />
      </button>

      <div
        id="district-picker"
        popover="auto"
        role="group"
        aria-label="Filter listings by Tashkent district"
        className="district-picker overflow-y-auto overscroll-contain rounded-2xl border border-primary/15 bg-surface p-2 text-heading shadow-xl"
      >
        <div className="sticky top-0 flex items-center justify-between bg-surface pl-3">
          <h2 className="font-semibold">Tashkent districts</h2>
          <button
            type="button"
            aria-label="Close districts"
            popoverTarget="district-picker"
            popoverTargetAction="hide"
            className="grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:bg-background"
          >
            <X size={18} />
          </button>
        </div>
        {['', ...districts].map(name => (
          <button
            key={name}
            type="button"
            popoverTarget="district-picker"
            popoverTargetAction="hide"
            aria-pressed={district === name}
            onClick={() => onDistrictChange(name)}
            className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl px-3 text-sm hover:bg-background focus-visible:-outline-offset-2 focus-visible:outline-primary aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-primary"
          >
            {name || 'All Tashkent districts'}
            {district === name && <Check size={18} />}
          </button>
        ))}
      </div>
    </section>
  )
}
