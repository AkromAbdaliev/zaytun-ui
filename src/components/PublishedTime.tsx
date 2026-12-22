const timeZone = 'Asia/Tashkent'
const dateFormat = new Intl.DateTimeFormat('en-GB', { timeZone, dateStyle: 'long' })
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone, timeStyle: 'short' })
const chatFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
})

interface PublishedTimeProps {
  publishedAt: string
  variant?: 'listing' | 'chat'
  className?: string
}

export default function PublishedTime({ publishedAt, variant = 'listing', className }: PublishedTimeProps) {
  const published = new Date(publishedAt)
  const date = dateFormat.format(published)
  const isToday = date === dateFormat.format()
  const olderLabel = variant === 'chat' ? chatFormat.format(published) : date

  return (
    <time dateTime={publishedAt} className={className}>
      {isToday ? `Today at ${timeFormat.format(published)}` : olderLabel}
    </time>
  )
}
