import { Heart, House, MessageCircle, Plus, User } from 'lucide-react'

const items = [
  { label: 'Home', icon: House },
  { label: 'Saved', icon: Heart },
  { label: 'Sell', icon: Plus },
  { label: 'Chat', icon: MessageCircle },
  { label: 'Profile', icon: User },
] as const

export type Page = typeof items[number]['label'] | 'Notifications'

interface MobileNavProps {
  activePage: Page
  onNavigate: (page: Page) => void
}

export default function MobileNav({ activePage, onNavigate }: MobileNavProps) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-gray-200 bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          aria-current={activePage === label ? 'page' : undefined}
          onClick={() => onNavigate(label)}
          className="flex h-16 cursor-pointer flex-col items-center justify-center gap-1 text-xs text-muted aria-current:bg-accent aria-current:font-semibold aria-current:text-primary"
        >
          <span className={`grid size-7 place-items-center ${label === 'Sell' ? 'rounded-full bg-primary text-white' : ''}`}>
            <Icon size={21} />
          </span>
          {label}
        </button>
      ))}
    </nav>
  )
}
