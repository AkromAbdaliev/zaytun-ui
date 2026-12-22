export interface Message {
  listingId: number
  text: string
  sentAt: string
  sender: 'me' | 'seller'
}

function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== 'object') return false
  const message = value as Partial<Message>
  return Number.isSafeInteger(message.listingId)
    && typeof message.text === 'string'
    && typeof message.sentAt === 'string' && !Number.isNaN(Date.parse(message.sentAt))
    && (message.sender === 'me' || message.sender === 'seller')
}

export function loadMessages(userId?: number): Message[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(`zaytun.api.messages.${userId ?? 'guest'}`) ?? 'null')
    if (Array.isArray(stored) && stored.every(isMessage)) return stored
  } catch {
    // The demo conversations still work when browser storage is unavailable.
  }
  return []
}

export function saveMessages(messages: Message[], userId?: number) {
  localStorage.setItem(`zaytun.api.messages.${userId ?? 'guest'}`, JSON.stringify(messages))
}
