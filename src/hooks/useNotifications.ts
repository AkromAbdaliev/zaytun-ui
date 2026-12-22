import { useEffect, useState } from 'react'
import type { Listing } from '../data/listings'
import { loadMessages } from '../data/messages'

const readKey = 'zaytun.readNotifications'

function loadReadIds(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(readKey) ?? '[]')
    return Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function useNotifications(listings: Listing[], localListings: Listing[]) {
  const [readIds, setReadIds] = useState(loadReadIds)
  const [replies] = useState(() => loadMessages().filter(message => message.sender === 'seller'))

  const items = localListings.map(listing => ({
    id: `listing:${listing.id}`,
    title: listing.title,
    text: 'Your listing was created in this browser.',
    date: listing.publishedAt,
    to: `/listing/${listing.id}`,
    isMessage: false,
  }))

  for (const reply of replies) {
    const listing = listings.find(item => item.id === reply.listingId)
    if (!listing) continue
    items.push({
      id: `message:${reply.listingId}:${reply.sentAt}`,
      title: listing.title,
      text: reply.text,
      date: reply.sentAt,
      to: `/messages/${listing.id}`,
      isMessage: true,
    })
  }

  const notifications = items
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .map(item => ({ ...item, unread: !readIds.includes(item.id) }))
  const unreadCount = notifications.filter(item => item.unread).length

  useEffect(() => {
    try {
      localStorage.setItem(readKey, JSON.stringify(readIds))
    } catch {
      // Read status still works in memory when storage is blocked.
    }
  }, [readIds])

  function markRead(id: string) {
    setReadIds(previous => previous.includes(id) ? previous : [...previous, id])
  }

  function markAllRead() {
    setReadIds(notifications.map(item => item.id))
  }

  return { notifications, unreadCount, markRead, markAllRead }
}
