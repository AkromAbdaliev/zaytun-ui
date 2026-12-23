import { useAuth } from '../context/AuthContext'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ChevronRight, MessageCircle, Send } from 'lucide-react'
import { Link, useParams } from 'react-router'
import PublishedTime from '../components/PublishedTime'
import type { Listing } from '../data/listings'
import { ApiError } from '../data/api'
import type { Conversations } from '../hooks/useConversations'
import {
  conversationPath, getThread, markThreadRead, participantName, sendMessage,
  type Conversation, type Message,
} from '../data/messages'
import { formatPrice } from '../price'

interface ChatProps {
  listing: Listing
  peer: number
  thread?: Conversation
  refresh: () => void
}

function Chat({ listing, peer, thread, refresh }: ChatProps) {
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<Message[]>()
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const log = useRef<HTMLDivElement>(null)
  const name = thread ? participantName(thread) : 'Seller'

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function load() {
      try {
        const history = await getThread(listing.id, peer, signal)
        if (signal.aborted) return
        setMessages(history)
        setFailed(false)
        const unread = history.findLast(message => message.sender_id === peer && !message.is_read)
        if (unread && !document.hidden) {
          await markThreadRead(listing.id, peer, unread.id)
          if (!signal.aborted) refresh()
        }
      } catch {
        if (!signal.aborted) setFailed(true)
      }
    }
    function resume() {
      if (!document.hidden) setAttempt(count => count + 1)
    }
    void load()
    document.addEventListener('visibilitychange', resume)
    return () => {
      controller.abort()
      document.removeEventListener('visibilitychange', resume)
    }
  }, [listing.id, peer, thread?.id, refresh, attempt])

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages?.length])

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim() || sending) return
    setSending(true)
    setSendError('')
    try {
      const sent = await sendMessage(listing.id, peer, draft.trim())
      setMessages(previous => previous?.some(message => message.id === sent.id)
        ? previous : [...(previous ?? []), sent])
      setDraft('')
      refresh()
    } catch (error) {
      setSendError(error instanceof ApiError ? error.message : 'Couldn’t send your message. Try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section aria-label={`Conversation with ${name} about ${listing.title}`} className="flex min-h-0 min-w-0 flex-col">
      <div className="flex items-center gap-2 border-b border-gray-200 p-3 md:p-4">
        <Link to="/messages" aria-label="Back to messages" className="grid size-11 shrink-0 place-items-center rounded-full text-primary hover:bg-accent md:hidden">
          <ArrowLeft size={20} />
        </Link>
        <Link to={`/listing/${listing.id}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg hover:text-primary">
          <img src={listing.imageUrl} alt="" className="size-12 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-semibold">{listing.title}</h2>
            <p className="truncate text-sm text-muted">{name} · {formatPrice(listing.price)} UZS</p>
          </div>
          <ChevronRight size={18} />
        </Link>
      </div>

      <div ref={log} role="log" aria-label="Chat history" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-background p-3 md:p-5">
        {!messages && !failed && <p role="status">Loading messages…</p>}
        {messages?.length === 0 && (
          <p className="mt-6 text-center text-sm text-muted">Start with a question about this item.</p>
        )}
        {messages?.map(({ id, sender_id, created_at, content }) => (
          <div key={id} className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 ${sender_id !== peer
            ? 'ml-auto rounded-br-sm bg-primary text-white'
            : 'rounded-bl-sm border border-gray-200 bg-surface'}`}>
            <p className="text-sm wrap-anywhere md:text-base">
              <span className="sr-only">{sender_id !== peer ? 'You' : name}: </span>
              {content}
            </p>
            <PublishedTime publishedAt={created_at} variant="chat" className="mt-1 block text-right text-xs opacity-80" />
          </div>
        ))}
      </div>

      {failed && <p role="alert" className="px-4 text-sm text-red-700">
        Couldn’t sync this conversation. <button onClick={() => setAttempt(n => n + 1)} className="underline">Try again</button>
      </p>}
      {sendError && <p role="alert" className="px-4 text-sm text-red-700">{sendError}</p>}
      <form className="flex items-center gap-2 border-t border-gray-200 p-3 md:p-4" onSubmit={send}>
        <input
          aria-label="Message"
          placeholder="Write a message…"
          maxLength={2000}
          readOnly={sending}
          value={draft}
          onChange={event => setDraft(event.target.value)}
          className="min-h-12 min-w-0 flex-1 rounded-xl bg-background px-4 ring-1 ring-primary/20 focus:outline-primary"
        />
        <button type="submit" aria-label="Send message" disabled={sending || !messages || !draft.trim()}
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-primary text-white motion-safe:transition enabled:hover:bg-primary/90 motion-safe:enabled:active:scale-95 disabled:cursor-default disabled:opacity-50">
          <Send size={20} />
        </button>
      </form>
    </section>
  )
}

export default function Messages({ listings, conversations }: { listings: Listing[]; conversations: Conversations }) {
  const { id, peer } = useParams()
  const { user } = useAuth()
  const { threads, loading, failed, refresh } = conversations
  const active = listings.find(item => String(item.id) === id)
  const peerId = Number(peer ?? active?.ownerId)
  const selected = threads.find(item => item.listing_id === active?.id && item.other_user_id === peerId)
  const canChat = active && peerId !== user?.id && (peerId === active.ownerId || selected)

  return (
    <section aria-labelledby="messages-title">
      <h1 id="messages-title" className="text-2xl font-bold md:text-3xl">Messages</h1>
      {failed && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          Couldn’t refresh conversations. <button onClick={refresh} className="underline">Try again</button>
        </p>
      )}
      <div className="mt-4 grid h-[max(20rem,calc(100dvh-16rem-env(safe-area-inset-bottom)))] grid-cols-1 grid-rows-1 overflow-hidden rounded-2xl border border-gray-200 bg-surface md:h-[max(24rem,calc(100dvh-16rem))] md:grid-cols-[minmax(16rem,32%)_1fr]">
        <nav aria-label="Conversations" className={`overflow-y-auto p-2 md:block md:border-r md:border-gray-200 ${id ? 'hidden' : ''}`}>
          {threads.map(thread => {
            const listing = listings.find(item => item.id === thread.listing_id)
            if (!listing) return null
            return (
              <Link
                key={conversationPath(thread)}
                to={conversationPath(thread)}
                aria-current={thread === selected ? 'page' : undefined}
                className="flex items-center gap-3 rounded-xl p-3 motion-safe:transition-colors hover:bg-background aria-current:bg-accent"
              >
                <img src={listing.imageUrl} alt="" className="size-14 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-medium">{participantName(thread)} · {listing.title}</p>
                  <p className="mt-1 truncate text-sm text-muted">{thread.sender_id === user?.id && 'You · '}{thread.content}</p>
                </div>
                {thread.unread_count > 0 && (
                  <span className="rounded-full bg-primary px-2 text-xs font-semibold leading-6 text-white">
                    {thread.unread_count}<span className="sr-only"> unread</span>
                  </span>
                )}
              </Link>
            )
          })}
          {loading && <p role="status" className="p-4 text-muted">Loading conversations…</p>}
          {!loading && !failed && threads.length === 0 && <p className="p-4 text-sm text-muted">No conversations yet.</p>}
          <Link to="/" className="mt-2 block rounded-xl p-3 text-center text-sm font-medium text-primary hover:bg-accent">Browse listings</Link>
        </nav>
        {canChat ? (
          <Chat key={`${active.id}:${peerId}`} listing={active} peer={peerId} thread={selected} refresh={refresh} />
        ) : id && loading ? (
          <p role="status" className="p-4 text-muted">Loading conversation…</p>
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
