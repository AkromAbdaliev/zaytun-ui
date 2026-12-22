export interface Message {
  listingId: number
  text: string
  sentAt: string
  sender: 'me' | 'seller'
}

const examples: Message[] = [
  { listingId: 2, sender: 'me', text: 'Does the MacBook come with its charger?', sentAt: '2026-12-18T09:25:00+05:00' },
  { listingId: 2, sender: 'seller', text: 'Yes, the original charger is included.', sentAt: '2026-12-18T09:31:00+05:00' },
  { listingId: 1, sender: 'me', text: 'Hi! Is the iPhone still available?', sentAt: '2026-12-19T14:20:00+05:00' },
  { listingId: 1, sender: 'seller', text: 'Yes, it is. You can see it in Chilonzor.', sentAt: '2026-12-19T14:26:00+05:00' },
]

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
    const stored: unknown = JSON.parse(localStorage.getItem(`zaytun.messages.${userId ?? 'guest'}`) ?? 'null')
    if (Array.isArray(stored) && stored.every(isMessage)) return stored
  } catch {
    // The demo conversations still work when browser storage is unavailable.
  }
  return examples
}

export function saveMessages(messages: Message[], userId?: number) {
  localStorage.setItem(`zaytun.messages.${userId ?? 'guest'}`, JSON.stringify(messages))
}
