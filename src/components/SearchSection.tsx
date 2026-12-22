import { ChevronDown, MapPin, Search } from 'lucide-react'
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

      <label className="relative mt-2 flex w-fit items-center gap-2 text-sm text-primary md:mt-4">
        <MapPin size={18} />
        <select
          aria-label="Filter listings by Tashkent district"
          value={district}
          onChange={event => onDistrictChange(event.target.value)}
          className="min-h-10 cursor-pointer appearance-none rounded bg-transparent pr-6 focus-visible:outline-2 focus-visible:outline-primary md:min-h-0"
        >
          <option value="">All Tashkent districts</option>
          {districts.map(name => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-0" size={16} />
      </label>

    </section>
  )
}
