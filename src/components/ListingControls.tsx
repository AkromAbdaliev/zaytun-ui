import { useRef, useState } from 'react'
import { ArrowUpDown, Check, SlidersHorizontal, X } from 'lucide-react'

export interface PriceRange {
  min?: number
  max?: number
}

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'low', label: 'Price: low to high' },
  { value: 'high', label: 'Price: high to low' },
  { value: 'newest', label: 'Newest first' },
] as const

export type SortOrder = typeof sortOptions[number]['value']

interface ListingControlsProps {
  sort: SortOrder
  onSortChange: (order: SortOrder) => void
  price: PriceRange
  onPriceChange: (price: PriceRange) => void
}

function formatPrice(value?: number) {
  return value?.toLocaleString('en-US') ?? ''
}

function parsePrice(text: string) {
  const value = text.trim().replaceAll(' ', '')
  if (!value) return undefined
  if (!/^(\d+|\d{1,3}(,\d{3})+)$/.test(value)) return NaN
  const amount = Number(value.replaceAll(',', ''))
  return Number.isSafeInteger(amount) ? amount : NaN
}

const control = 'flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-primary/20 bg-surface px-4 text-sm font-medium text-primary hover:border-primary focus-visible:outline-primary motion-safe:transition motion-safe:active:scale-95'

function PriceForm({ price, onPriceChange }: Pick<ListingControlsProps, 'price' | 'onPriceChange'>) {
  const [draft, setDraft] = useState({ min: formatPrice(price.min), max: formatPrice(price.max) })
  const min = parsePrice(draft.min)
  const max = parsePrice(draft.max)
  const error = Number.isNaN(min) || Number.isNaN(max)
    ? 'Enter whole, non-negative prices in UZS.'
    : min !== undefined && max !== undefined && min > max
      ? 'Minimum price cannot exceed maximum price.'
      : ''

  return (
    <form onSubmit={event => {
      event.preventDefault()
      if (!error) onPriceChange({ min, max })
    }}>
      <div className="grid gap-4 sm:grid-cols-2">
        {(['min', 'max'] as const).map(field => (
          <label key={field} className="min-w-0 text-sm font-medium">
            {field === 'min' ? 'Minimum' : 'Maximum'} (UZS)
            <input
              inputMode="numeric"
              placeholder={field === 'min' ? '0' : 'No limit'}
              value={draft[field]}
              onChange={event => setDraft({ ...draft, [field]: event.target.value })}
              onFocus={event => {
                const amount = parsePrice(event.target.value)
                if (amount !== undefined && !Number.isNaN(amount)) setDraft({ ...draft, [field]: String(amount) })
              }}
              onBlur={event => {
                const amount = parsePrice(event.target.value)
                if (!Number.isNaN(amount)) setDraft({ ...draft, [field]: formatPrice(amount) })
              }}
              className="mt-2 w-full rounded-xl bg-background px-3 py-3 text-base ring-1 ring-primary/20 focus:outline-primary"
            />
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      <div className="mt-6 flex gap-3">
        <button type="button" className={control} onClick={() => onPriceChange({})}>Reset</button>
        <button type="submit" disabled={!!error}
          className="min-h-11 flex-1 cursor-pointer rounded-xl bg-primary font-medium text-white motion-safe:transition hover:bg-primary/90 active:opacity-80 disabled:cursor-not-allowed disabled:opacity-50">
          Apply
        </button>
      </div>
    </form>
  )
}

export default function ListingControls({ price, onPriceChange, sort, onSortChange }: ListingControlsProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState<'price' | 'sort'>('price')
  const [formKey, setFormKey] = useState(0)

  function openPanel(next: 'price' | 'sort') {
    // Reset cancelled edits on the next opening, keeping the contents visible during the exit animation.
    if (next === 'price') setFormKey(key => key + 1)
    setPanel(next)
    dialog.current?.showModal()
  }

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        aria-haspopup="dialog"
        className={control}
        onClick={() => openPanel('price')}
      >
        <SlidersHorizontal size={17} />
        Filters
      </button>

      <button
        type="button"
        aria-haspopup="dialog"
        className={control}
        onClick={() => openPanel('sort')}
      >
        <ArrowUpDown size={17} />
        {sort === 'default' ? 'Sort' : sortOptions.find(option => option.value === sort)?.label}
      </button>

      {(price.min !== undefined || price.max !== undefined) && (
        <button
          type="button"
          onClick={() => onPriceChange({})}
          className="flex min-h-11 max-w-full items-center gap-2 wrap-anywhere rounded-xl bg-accent px-3 text-sm text-heading cursor-pointer motion-safe:transition hover:bg-primary/20"
        >
          {price.min === undefined ? 'Up to ' : price.max === undefined ? 'From ' : ''}
          {[formatPrice(price.min), formatPrice(price.max)].filter(Boolean).join(' – ')} UZS
          <X size={16} />
          <span className="sr-only">Remove price filter</span>
        </button>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="filters-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="market-dialog fixed inset-0 mx-auto mt-[max(1rem,env(safe-area-inset-top))] max-h-[calc(100dvh-3rem)] w-[calc(100%-1.5rem)] max-w-[520px] overscroll-contain rounded-2xl bg-surface text-heading shadow-xl backdrop:bg-heading/40 md:m-auto"
      >
        <div className="p-4 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="filters-title" className="text-xl font-semibold">{panel === 'sort' ? 'Sort listings' : 'Price range'}</h2>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}
              className="grid size-11 cursor-pointer place-items-center rounded-full bg-background text-muted hover:bg-accent">
              <X size={20} />
            </button>
          </div>
          {panel === 'price' && (
            <PriceForm
              key={formKey}
              price={price}
              onPriceChange={range => {
                onPriceChange(range)
                dialog.current?.close()
              }}
            />
          )}
          {panel === 'sort' && sortOptions.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={sort === value}
              onClick={() => {
                onSortChange(value)
                dialog.current?.close()
              }}
              className="flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl px-4 text-left motion-safe:transition motion-safe:active:scale-[0.98] hover:bg-background aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-primary"
            >
              {label}
              {sort === value && <Check size={18} />}
            </button>
          ))}
        </div>
      </dialog>
    </div>
  )
}
