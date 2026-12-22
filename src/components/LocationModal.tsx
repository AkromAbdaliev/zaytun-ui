import { useRef, useState } from 'react'
import { Check, ChevronDown, MapPin, Search, X } from 'lucide-react'
import { listings } from '../data/listings'

const districts = [...new Set(listings.map(listing => listing.location))].sort()
const allDistricts = 'All Tashkent districts'

function normalize(value: string) {
  return value.toLowerCase().trim().replace(/['‘’ʻʼ]/g, '')
}

interface LocationModalProps {
  district: string
  onDistrictChange: (district: string) => void
}

export default function LocationModal({ district, onDistrictChange }: LocationModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const term = normalize(query)
  const options = ['', ...districts].filter(name => normalize(name || allDistricts).includes(term))

  function selectDistrict(name: string) {
    onDistrictChange(name)
    dialog.current?.close()
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setQuery('')
          dialog.current?.showModal()
        }}
        className="motion-safe:transition motion-safe:active:scale-[0.97] mt-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-medium text-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary md:mt-4 md:bg-surface/70"
      >
        <MapPin size={18} />
        {district || allDistricts}
        <ChevronDown size={16} />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="location-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="location-dialog fixed inset-0 mx-auto mt-[max(1rem,env(safe-area-inset-top))] w-[calc(100%-1.5rem)] max-w-[520px] overflow-hidden rounded-2xl bg-surface text-heading shadow-xl backdrop:bg-heading/40 md:m-auto"
      >
        <div className="flex max-h-[calc(100dvh-3rem)] flex-col gap-3 p-4 md:h-[min(38rem,85dvh)] md:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 id="location-title" className="text-xl font-semibold md:text-2xl">
              Choose your location
            </h2>
            <button
              type="button"
              aria-label="Close location picker"
              onClick={() => dialog.current?.close()}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-background text-muted hover:bg-accent focus-visible:outline-primary"
            >
              <X size={20} />
            </button>
          </div>

          <label className="flex items-center gap-3 rounded-xl bg-background px-4 ring-1 ring-primary/15 focus-within:ring-2 focus-within:ring-primary">
            <Search size={19} className="text-muted" />
            <input
              type="search"
              aria-label="Search districts"
              placeholder="Search districts..."
              value={query}
              onChange={event => setQuery(event.target.value)}
              className="min-w-0 flex-1 py-3 outline-none"
            />
          </label>

          <div className="overflow-y-auto overscroll-contain">
            {options.map(name => (
              <button
                key={name}
                type="button"
                aria-pressed={district === name}
                onClick={() => selectDistrict(name)}
                className="flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl px-4 text-left motion-safe:transition motion-safe:duration-100 motion-safe:active:scale-[0.98] hover:bg-background focus-visible:-outline-offset-2 focus-visible:outline-primary aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-primary"
              >
                {name || allDistricts}
                <Check
                  size={18}
                  className={`motion-safe:transition motion-safe:duration-100 ${district === name ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}
                />
              </button>
            ))}
            {options.length === 0 && (
              <p role="status" className="py-6 text-center text-muted">No districts found.</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
