import { Heart, MessageCircle, Plus, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4">

        <a href="/" className="text-2xl font-bold text-primary md:text-3xl">
          Zaytun
        </a>

        <nav className="flex items-center gap-3 md:gap-6">
          <button aria-label="Favourites">
            <Heart size={22} />
          </button>

          <button aria-label="Messages">
            <MessageCircle size={22} />
          </button>

          <button aria-label="Profile">
            <User size={22} />
          </button>

          <button
            aria-label="Sell an item"
            className="flex items-center gap-2 rounded-lg bg-primary p-2.5 font-medium text-white md:px-4"
          >
            <Plus size={20} />
            <span className="hidden md:inline">Sell an item</span>
          </button>
        </nav>

      </div>
    </header>
  )
}
