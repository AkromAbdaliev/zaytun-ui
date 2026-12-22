import { ChevronDown, MapPin, Search } from 'lucide-react'

export default function SearchSection() {
  return (
    <section className="rounded-2xl bg-accent p-4 md:p-8">

      <h1 className="text-2xl font-bold text-heading sm:text-3xl md:text-4xl">
        Find something great.
      </h1>

      <p className="mt-2 text-sm text-primary md:text-base">
        Discover new and pre-loved items around you.
      </p>

      <form className="mt-4 flex items-center gap-2 rounded-xl bg-surface p-2 focus-within:ring-2 focus-within:ring-primary md:mt-6 md:gap-3">

        <Search className="ml-2 hidden text-muted md:block" size={22} />

        <input
          type="search"
          aria-label="Search listings"
          placeholder="What are you looking for?"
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
        className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-primary"
      >
        <MapPin size={18} />
        Tashkent, Uzbekistan
        <ChevronDown size={16} />
      </button>

    </section>
  )
}
