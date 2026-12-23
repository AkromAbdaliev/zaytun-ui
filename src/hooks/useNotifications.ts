import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'
import type { Listing } from '../data/listings'
import { conversationPath, markThreadRead, participantName } from '../data/messages'
import type { Conversations } from './useConversations'

function loadReadIds(readKey: string): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(readKey) ?? '[]')
    return Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function useNotifications(listings: Listing[], mine: Listing[], conversations: Conversations) {
  const { user } = useAuth()
  const readKey = `zaytun.api.readNotifications.${user?.id ?? 'guest'}`
  const [readIds, setReadIds] = useState(() => loadReadIds(readKey))
  const [readFailed, setReadFailed] = useState(false)
  const [marking, setMarking] = useState(false)

  const items = mine.map(listing => ({
    id: `listing:${listing.id}`,
    title: listing.title,
    text: 'Your listing was published.',
    date: listing.publishedAt,
    to: `/listing/${listing.id}`,
    isMessage: false,
    unread: !readIds.includes(`listing:${listing.id}`),
  }))

  for (const thread of conversations.threads) {
    if (thread.sender_id === user?.id && !thread.unread_count) continue
    const listing = listings.find(item => item.id === thread.listing_id)
    if (!listing) continue
    items.push({
      id: `message:${thread.id}`,
      title: `${participantName(thread)} · ${listing.title}`,
      text: thread.sender_id === user?.id ? 'New messages' : thread.content,
      date: thread.created_at,
      to: conversationPath(thread),
      isMessage: true,
      unread: thread.unread_count > 0,
    })
  }

  const notifications = items.sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  const unreadCount = notifications.filter(item => item.unread).length

  useEffect(() => {
    try {
      localStorage.setItem(readKey, JSON.stringify(readIds))
    } catch {
      // Read status still works in memory when storage is blocked.
    }
  }, [readIds, readKey])

  function markRead(id: string) {
    setReadIds(previous => previous.includes(id) ? previous : [...previous, id])
  }

  async function markAllRead() {
    setMarking(true)
    setReadFailed(false)
    try {
      await Promise.all(conversations.threads.filter(t => t.unread_count).map(t =>
        markThreadRead(t.listing_id, t.other_user_id, t.id)
      ))
      setReadIds(items.filter(item => !item.isMessage).map(item => item.id))
    } catch {
      setReadFailed(true)
    } finally {
      conversations.refresh()
      setMarking(false)
    }
  }

  return { notifications, unreadCount, markRead, markAllRead, marking, readFailed, conversations }
}
