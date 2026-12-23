export default function UnreadBadge({ count }: { count: number }) {
  if (!count) return null
  return (
    <span aria-hidden="true" className="absolute -top-1 -right-2 min-w-5 rounded-full bg-primary px-1 text-center text-xs leading-5 font-semibold text-white ring-2 ring-surface">
      {count > 99 ? '99+' : count}
    </span>
  )
}
