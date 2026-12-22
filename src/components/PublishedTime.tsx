const timeZone = 'Asia/Tashkent'
const dateFormat = new Intl.DateTimeFormat('en-GB', { timeZone, dateStyle: 'long' })
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone, timeStyle: 'short' })

function formatPublishedAt(publishedAt: string) {
  const published = new Date(publishedAt)
  const date = dateFormat.format(published)
  return date === dateFormat.format() ? `Today at ${timeFormat.format(published)}` : date
}

export default function PublishedTime({ publishedAt }: { publishedAt: string }) {
  return <time dateTime={publishedAt}>{formatPublishedAt(publishedAt)}</time>
}
