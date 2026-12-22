import { Bell, Heart, MessageCircle, Plus, User } from 'lucide-react'

import type { Page } from './MobileNav'

export default function Header({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <header className="border-b border-gray-200 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4">

        <button type="button" onClick={() => onNavigate('Home')} className="text-2xl font-bold text-primary md:text-3xl">
          Zaytun
        </button>

        <button
          type="button"
          aria-label="Notifications"
          onClick={() => onNavigate('Notifications')}
          className="grid size-11 place-items-center rounded-full hover:bg-accent md:hidden"
        >
          <Bell size={22} />
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          <button aria-label="Favourites" onClick={() => onNavigate('Saved')}>
            <Heart size={22} />
          </button>

          <button aria-label="Messages" onClick={() => onNavigate('Chat')}>
            <MessageCircle size={22} />
          </button>

          <button aria-label="Profile" onClick={() => onNavigate('Profile')}>
            <User size={22} />
          </button>

          <button
            aria-label="Sell an item" onClick={() => onNavigate('Sell')}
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
