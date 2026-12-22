import { Bell, Heart, MessageCircle, Plus, User } from 'lucide-react'
import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4">

        <Link to="/" className="text-2xl font-bold text-primary md:text-3xl">
          Zaytun
        </Link>

        <Link
          aria-label="Notifications"
          to="/notifications"
          className="grid size-11 place-items-center rounded-full hover:bg-accent md:hidden"
        >
          <Bell size={22} />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link aria-label="Favourites" to="/saved">
            <Heart size={22} />
          </Link>

          <Link aria-label="Messages" to="/messages">
            <MessageCircle size={22} />
          </Link>

          <Link aria-label="Profile" to="/profile">
            <User size={22} />
          </Link>

          <Link
            aria-label="Sell an item" to="/sell"
            className="flex items-center gap-2 rounded-lg bg-primary p-2.5 font-medium text-white md:px-4"
          >
            <Plus size={20} />
            <span className="hidden md:inline">Sell an item</span>
          </Link>
        </nav>

      </div>
    </header>
  )
}
