import { Heart, House, MessageCircle, Plus } from 'lucide-react'
import { NavLink } from 'react-router'
import ProfileIcon from './ProfileIcon'
import UnreadBadge from './UnreadBadge'

const items = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Saved', to: '/saved', icon: Heart },
  { label: 'Sell', to: '/sell', icon: Plus },
  { label: 'Chat', to: '/messages', icon: MessageCircle },
  { label: 'Profile', to: '/profile', icon: ProfileIcon },
] as const

export default function MobileNav({ unreadMessages }: { unreadMessages: number }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-gray-200 bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={label}
          to={to}
          aria-label={to === '/messages' && unreadMessages ? `Chat, ${unreadMessages} unread` : label}
          className="flex h-16 cursor-pointer flex-col items-center justify-center gap-1 text-xs text-muted aria-current:bg-accent aria-current:font-semibold aria-current:text-primary"
        >
          <span className={`relative grid size-7 place-items-center ${label === 'Sell' ? 'rounded-full bg-primary text-white' : ''}`}>
            <Icon size={21} />
            {to === '/messages' && <UnreadBadge count={unreadMessages} />}
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
