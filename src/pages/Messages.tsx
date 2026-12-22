import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronRight, MessageCircle, Send } from 'lucide-react'
import { Link, useParams } from 'react-router'
import type { Listing } from '../data/listings'
import { loadMessages, saveMessages, type Message } from '../data/messages'
import { formatPrice } from '../price'

const timestamp = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tashkent', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
})

interface ChatProps {
  listing: Listing
  messages: Message[]
  onSend: (text: string) => void
}

function Chat({ listing, messages, onSend }: ChatProps) {
  const [draft, setDraft] = useState('')
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages.length])

  return (
    <section aria-label={`Conversation about ${listing.title}`} className="flex min-h-0 min-w-0 flex-col">
      <div className="flex items-center gap-2 border-b border-gray-200 p-3 md:p-4">
        <Link to="/messages" aria-label="Back to messages" className="grid size-11 shrink-0 place-items-center rounded-full text-primary hover:bg-accent md:hidden">
          <ArrowLeft size={20} />
        </Link>
        <Link to={`/listing/${listing.id}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg hover:text-primary">
          <img src={listing.imageUrl} alt="" className="size-12 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-semibold">{listing.title}</h2>
            <p className="text-sm text-muted">{formatPrice(listing.price)} UZS</p>
          </div>
          <ChevronRight size={18} />
        </Link>
      </div>

      <div ref={log} role="log" aria-label="Chat history" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-background p-3 md:p-5">
        {messages.length === 0 && (
          <p className="mt-6 text-center text-sm text-muted">Start with a question about this item.</p>
        )}
        {messages.map(({ sender, sentAt, text }, index) => (
          <div key={index} className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 ${sender === 'me'
            ? 'ml-auto rounded-br-sm bg-primary text-white'
            : 'rounded-bl-sm border border-gray-200 bg-surface'}`}>
            <p className="text-sm wrap-anywhere md:text-base">
              <span className="sr-only">{sender === 'me' ? 'You' : 'Seller'}: </span>
              {text}
            </p>
            <time dateTime={sentAt} className="mt-1 block text-right text-xs opacity-80">
              {timestamp.format(new Date(sentAt))}
            </time>
          </div>
        ))}
      </div>

      <form
        className="flex items-center gap-2 border-t border-gray-200 p-3 md:p-4"
        onSubmit={event => {
          event.preventDefault()
          if (!draft.trim()) return
          onSend(draft.trim())
          setDraft('')
        }}
      >
        <input
          aria-label="Message"
          placeholder="Write a message…"
          value={draft}
          onChange={event => setDraft(event.target.value)}
          className="min-h-12 min-w-0 flex-1 rounded-xl bg-background px-4 ring-1 ring-primary/20 focus:outline-primary"
        />
        <button type="submit" aria-label="Send message" disabled={!draft.trim()}
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-primary text-white motion-safe:transition enabled:hover:bg-primary/90 motion-safe:enabled:active:scale-95 disabled:cursor-default disabled:opacity-50">
          <Send size={20} />
        </button>
      </form>
    </section>
  )
}

export default function Messages({ listings }: { listings: Listing[] }) {
  const { id } = useParams()
  const [messages, setMessages] = useState(loadMessages)
  const [storageFailed, setStorageFailed] = useState(false)
  const active = listings.find(listing => String(listing.id) === id)
  const latest = new Map<number, Message>()
  for (const message of messages) latest.set(message.listingId, message)
  const threads = listings
    .filter(listing => latest.has(listing.id) || listing === active)
    .sort((a, b) => Date.parse(latest.get(b.id)?.sentAt ?? b.publishedAt) - Date.parse(latest.get(a.id)?.sentAt ?? a.publishedAt))

  function send(text: string) {
    if (!active) return
    const next: Message[] = [...messages, { listingId: active.id, text, sender: 'me', sentAt: new Date().toISOString() }]
    setMessages(next)
    try {
      saveMessages(next)
      setStorageFailed(false)
    } catch {
      setStorageFailed(true)
    }
  }

  return (
    <section aria-labelledby="messages-title">
      <h1 id="messages-title" className="text-2xl font-bold md:text-3xl">Messages</h1>
      <p className="mt-1 text-sm text-muted">Demo chats stay in this browser. Messages aren’t sent to sellers.</p>
      {storageFailed && <p role="alert" className="mt-2 text-sm text-red-700">Storage unavailable. New messages will disappear when you leave this page.</p>}

      <div className="mt-4 grid h-[max(20rem,calc(100dvh-16rem-env(safe-area-inset-bottom)))] grid-cols-1 grid-rows-1 overflow-hidden rounded-2xl border border-gray-200 bg-surface md:h-[max(24rem,calc(100dvh-16rem))] md:grid-cols-[minmax(16rem,32%)_1fr]">
        <nav aria-label="Conversations" className={`overflow-y-auto p-2 md:block md:border-r md:border-gray-200 ${id ? 'hidden' : ''}`}>
          {threads.map(listing => {
            const last = latest.get(listing.id)
            return (
              <Link
                key={listing.id}
                to={`/messages/${listing.id}`}
                aria-current={listing === active ? 'page' : undefined}
                className="flex items-center gap-3 rounded-xl p-3 motion-safe:transition-colors hover:bg-background aria-current:bg-accent"
              >
                <img src={listing.imageUrl} alt="" className="size-14 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-medium">{listing.title}</p>
                  <p className="mt-1 truncate text-sm text-muted">{last?.sender === 'me' && 'You · '}{last?.text ?? 'New conversation'}</p>
                </div>
              </Link>
            )
          })}
          {threads.length === 0 && <p className="p-4 text-sm text-muted">No conversations yet.</p>}
          <Link to="/" className="mt-2 block rounded-xl p-3 text-center text-sm font-medium text-primary hover:bg-accent">Browse listings</Link>
        </nav>
        {active ? (
          <Chat key={active.id} listing={active} messages={messages.filter(message => message.listingId === active.id)} onSend={send} />
        ) : (
          <div className={`flex-col items-center justify-center gap-3 p-5 text-center md:flex ${id ? 'flex' : 'hidden'}`}>
            <MessageCircle size={36} className="text-primary" />
            <h2 className="text-xl font-semibold">{id ? 'Conversation unavailable' : 'Choose a conversation'}</h2>
            {id ? <Link to="/messages" className="text-primary underline">Back to messages</Link>
              : <p className="text-muted">Open a chat or select Message seller on a listing.</p>}
          </div>
        )}
      </div>
    </section>
  )
}
