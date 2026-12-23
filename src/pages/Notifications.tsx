import { useState } from 'react'
import { Bell, CheckCheck, ChevronRight, MessageCircle, PackageCheck } from 'lucide-react'
import { Link } from 'react-router'
import PublishedTime from '../components/PublishedTime'
import type { useNotifications } from '../hooks/useNotifications'

type NotificationsProps = ReturnType<typeof useNotifications>

export default function Notifications({ notifications, unreadCount, markRead, markAllRead, marking, readFailed, conversations }: NotificationsProps) {
  const [unreadOnly, setUnreadOnly] = useState(false)
  const visible = unreadOnly ? notifications.filter(item => item.unread) : notifications

  return (
    <section className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-2xl font-bold md:text-3xl">Notifications</h1>
        <button
          type="button"
          disabled={!unreadCount || marking}
          onClick={markAllRead}
          className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-primary motion-safe:transition enabled:hover:underline disabled:cursor-default disabled:opacity-50"
        >
          <CheckCheck size={18} /> Mark all as read
        </button>
      </div>
      <p className="mt-1 text-sm text-muted">Updates about your listings and conversations.</p>
      {readFailed && <p role="alert" className="text-red-700">Couldn’t mark all notifications as read. Try again.</p>}
      {conversations.failed && <p role="alert" className="text-red-700">
        Couldn’t load messages. <button className="underline" onClick={conversations.refresh}>Try again</button>
      </p>}

      <div className="my-5 flex gap-2">
        {['All', 'Unread'].map(label => (
          <button
            key={label}
            type="button"
            aria-pressed={unreadOnly === (label === 'Unread')}
            onClick={() => setUnreadOnly(label === 'Unread')}
            className="min-h-11 cursor-pointer rounded-full border border-primary/20 bg-surface px-5 text-sm font-medium text-primary motion-safe:transition hover:border-primary aria-pressed:bg-primary aria-pressed:text-white motion-safe:active:scale-95"
          >
            {label === 'Unread' ? `Unread (${unreadCount})` : label}
          </button>
        ))}
      </div>

      {conversations.loading && !visible.length ? (
        <p role="status">Loading notifications…</p>
      ) : visible.length === 0 ? (
        <div role="status" className="rounded-2xl border border-gray-200 bg-surface px-4 py-12 text-center">
          <Bell className="mx-auto mb-3 text-primary" size={32} />
          <p className="font-medium">{unreadOnly ? 'You’re all caught up.' : 'No notifications yet.'}</p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-surface">
          {visible.map(item => {
            const Icon = item.isMessage ? MessageCircle : PackageCheck
            return (
              <li key={item.id}>
                <Link
                  to={item.to}
                  onClick={() => { if (!item.isMessage) markRead(item.id) }}
                  className="flex items-center gap-3 p-4 motion-safe:transition-colors hover:bg-background focus-visible:-outline-offset-2 focus-visible:outline-primary md:gap-4 md:p-5"
                >
                  <span className={`grid size-11 shrink-0 place-items-center rounded-full ${item.unread ? 'bg-accent text-primary' : 'bg-background text-muted'}`}>
                    <Icon size={21} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`truncate ${item.unread ? 'font-semibold' : 'font-medium'}`}>{item.title}</span>
                      {item.unread && <span className="size-2 shrink-0 rounded-full bg-primary"><span className="sr-only">Unread</span></span>}
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm wrap-anywhere">{item.text}</p>
                    <PublishedTime publishedAt={item.date} variant="chat" className="mt-1 block text-xs text-muted" />
                  </div>
                  <ChevronRight size={18} className="shrink-0 text-muted" />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
