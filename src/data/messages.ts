import { api } from './api'

export interface Message {
  id: number
  sender_id: number
  receiver_id: number
  listing_id: number
  content: string
  created_at: string
  is_read: boolean
}

export interface Conversation extends Message {
  other_user_id: number
  username: string | null
  unread_count: number
}

export function participantName(thread: Conversation) {
  return thread.username?.trim() || `User #${thread.other_user_id}`
}

export function conversationPath(thread: Conversation) {
  return `/messages/${thread.listing_id}/${thread.other_user_id}`
}

export async function getThread(listingId: number, peer: number, signal: AbortSignal): Promise<Message[]> {
  const response = await api(`/messages/thread/${listingId}/${peer}`, { signal })
  return response.json()
}

export function markThreadRead(listingId: number, peer: number, through: number) {
  return api(`/messages/thread/${listingId}/${peer}/read?through_id=${through}`, { method: 'PATCH' })
}

export async function sendMessage(listingId: number, peer: number, content: string): Promise<Message> {
  const response = await api('/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ listing_id: listingId, receiver_id: peer, content }),
  })
  return response.json()
}
