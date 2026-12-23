import { Bell, Heart, MessageCircle, Plus } from 'lucide-react'
import { Link } from 'react-router'
import ProfileIcon from './ProfileIcon'
import UnreadBadge from './UnreadBadge'

export default function Header({ unreadCount, unreadMessages }: { unreadCount: number; unreadMessages: number }) {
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
          <span className="relative">
            <Bell size={22} />
            <UnreadBadge count={unreadCount} />
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link aria-label="Favourites" to="/saved">
            <Heart size={22} />
          </Link>

          <Link className="relative" to="/messages"
            aria-label={unreadMessages ? `Messages, ${unreadMessages} unread` : 'Messages'}>
            <MessageCircle size={22} />
            <UnreadBadge count={unreadMessages} />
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
