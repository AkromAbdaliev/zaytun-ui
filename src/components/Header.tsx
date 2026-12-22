import { Bell, Heart, MessageCircle, Plus } from 'lucide-react'
import { Link } from 'react-router'
import ProfileIcon from './ProfileIcon'

export default function Header({ unreadCount }: { unreadCount: number }) {
  return (
    <header className="border-b border-gray-200 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4">

        <Link to="/" className="text-2xl font-bold text-primary md:text-3xl">
          Zaytun
        </Link>

        <Link
          aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'}
          to="/notifications"
          className="relative ml-auto grid size-11 place-items-center rounded-full motion-safe:transition-colors hover:bg-accent md:mr-3"
        >
          <Bell size={22} />
          {unreadCount > 0 && (
            <span aria-hidden="true" className="absolute top-0 right-0 min-w-5 rounded-full bg-primary px-1 text-center text-xs leading-5 font-semibold text-white ring-2 ring-surface">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link aria-label="Favourites" to="/saved">
            <Heart size={22} />
          </Link>

          <Link aria-label="Messages" to="/messages">
            <MessageCircle size={22} />
          </Link>

          <Link aria-label="Profile" to="/profile">
            <ProfileIcon size={22} />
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
