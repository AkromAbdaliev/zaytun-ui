import { ChevronDown, MapPin, Search } from 'lucide-react'

export default function SearchSection() {
  return (
    <section className="rounded-2xl bg-accent p-8">

      <h1 className="text-4xl font-bold text-heading">
        Find something great.
      </h1>

      <p className="mt-2 text-primary">
        Discover new and pre-loved items around you.
      </p>

      <form className="mt-6 flex items-center gap-3 rounded-xl bg-surface p-2">

        <Search className="ml-2 text-muted" size={22} />

        <input
          type="search"
          aria-label="Search listings"
          placeholder="What are you looking for?"
          className="min-w-0 flex-1 p-2 outline-none"
        />

        <button
          type="submit"
          aria-label="Search"
          className="cursor-pointer rounded-lg bg-primary px-6 py-3 font-medium text-white"
        >
          Search
        </button>

      </form>

      <button
        type="button"
        className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-primary"
      >
        <MapPin size={18} />
        Tashkent, Uzbekistan
        <ChevronDown size={16} />
      </button>

    </section>
  )
}
