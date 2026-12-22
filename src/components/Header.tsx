import { Heart, MessageCircle, Plus, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <a href="/" className="text-3xl font-bold text-primary">
          Zaytun
        </a>

        <nav className="flex items-center gap-6">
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
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-medium text-white"
          >
            <Plus size={20} />
            Sell an item
          </button>
        </nav>

      </div>
    </header>
  )
}
