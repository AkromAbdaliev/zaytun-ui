import { useEffect, useState, type FormEvent } from 'react'
import { Camera, ChevronDown, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { ApiError } from '../data/api'
import type { Category } from '../data/categories'
import { placeholder, type Listing, type NewListing } from '../data/listings'
import { formatPrice, parsePrice } from '../price'

export interface ListingFormProps {
  categories: Category[]
  listing?: Listing
  districts: string[]
  onSave: (listing: NewListing, id?: number) => Promise<number>
  onPhoto: (id: number, photo: Blob | null) => Promise<void>
}

const field = 'mt-2 min-h-12 w-full rounded-xl bg-background px-3 py-3 text-base font-normal ring-1 ring-primary/20 focus:outline-primary'

// Resize before uploading so large phone photos fit the API limit.
async function preparePhoto(file: File) {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, 1200 / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(image.width * scale))
  canvas.height = Math.max(1, Math.round(image.height * scale))
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Image preview unavailable')
  context.fillStyle = 'white'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Photo unavailable')), 'image/jpeg', 0.85)
  })
}

export default function ListingForm({ listing, categories, districts, onSave, onPhoto }: ListingFormProps) {
  const navigate = useNavigate()
  const [photo, setPhoto] = useState(listing && listing.imageUrl !== placeholder ? listing.imageUrl : '')
  // Undefined keeps the existing photo, null removes it.
  const [upload, setUpload] = useState<Blob | null>()
  const [savedId, setSavedId] = useState(listing?.id)
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    if (photo.startsWith('blob:')) return () => URL.revokeObjectURL(photo)
  }, [photo])
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  async function choosePhoto(file: File) {
    setError('')
    setProcessing(true)
    try {
      const blob = await preparePhoto(file)
      setUpload(blob)
      setPhoto(URL.createObjectURL(blob))
    } catch {
      setError('Could not read this photo. Choose a JPEG, PNG or WebP image.')
    } finally {
      setProcessing(false)
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (processing || saving) return
    const form = event.currentTarget
    const data = new FormData(form)
    const title = String(data.get('title')).trim()
    const category = categories.find(item => item.id === Number(data.get('category')))
    const location = districts.find(name => name === data.get('district'))
    const price = parsePrice(String(data.get('price')))

    if (!title || !category || !location) {
      setError('Enter a title and choose a category and district.')
      return
    }
    if (price === undefined || Number.isNaN(price)) {
      setError('Enter a whole price in UZS. Use 0 for a free item.')
      return
    }

    setSaving(true)
    setError('')
    let detailsSaved = false
    try {
      const id = await onSave({
        title, category_id: category.id, district: location, price,
        description: String(data.get('description')).trim() || null,
      }, savedId)
      setSavedId(id)
      detailsSaved = true
      if (upload !== undefined) await onPhoto(id, upload)
      if (form.isConnected) navigate(`/listing/${id}`, { replace: true })
    } catch (error) {
      const reason = error instanceof ApiError ? error.message : 'Check your connection and try again.'
      setError(detailsSaved ? 'Listing saved, but the photo change failed. ' + reason : reason)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="sell-page mx-auto">
      <h1 className="text-2xl font-bold md:text-3xl">{listing ? 'Edit listing' : 'Sell an item'}</h1>
      <p className="mt-2 text-sm text-muted">Your listing will be visible to everyone on Zaytun.</p>
      <form onSubmit={submit} onChange={() => setError('')}>
        <fieldset disabled={saving} className="sell-form min-w-0 rounded-2xl border border-gray-200 bg-surface text-sm font-medium">
          <div className="flex flex-wrap items-center gap-4">
            {photo && <img src={photo} alt="Listing preview" className="size-24 rounded-xl object-cover" />}
            <label className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-4 text-heading motion-safe:transition hover:bg-primary/20 focus-within:outline-2 focus-within:outline-primary motion-safe:active:scale-[0.98]">
              <Camera size={20} />
              {processing ? 'Preparing photo…' : photo ? 'Change photo' : 'Add photo (optional)'}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={processing}
                onChange={event => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (file) void choosePhoto(file)
                }}
              />
            </label>
            {photo && (
              <button type="button" disabled={processing} onClick={() => { setPhoto(''); setUpload(listing && listing.imageUrl !== placeholder ? null : undefined); setError('') }}
                className="flex min-h-11 cursor-pointer items-center gap-1 text-muted hover:text-heading">
                <X size={16} /> Remove photo
              </button>
            )}
          </div>

          <label className="block">
            Title
            <input name="title" maxLength={255} defaultValue={listing?.title} required placeholder="e.g. City bicycle" className={field} />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="min-w-0">
              Category
              <span className="relative block mt-2">
                <select className="sell-select" name="category" required defaultValue={listing?.categoryId ?? ''}>
                  <option disabled value="">Choose a category</option>
                  {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
                <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-primary" />
              </span>
            </label>
            <label className="min-w-0">
              Tashkent district
              <span className="relative block mt-2">
                <select className="sell-select" name="district" required defaultValue={listing?.location ?? ''}>
                  <option disabled value="">Choose a district</option>
                  {districts.map(name => <option key={name} value={name}>{name}</option>)}
                </select>
                <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-primary" />
              </span>
            </label>
          </div>
          <label className="block">
            Price (UZS)
            <input name="price" defaultValue={formatPrice(listing?.price)} inputMode="numeric" required placeholder="0" className={field}
              onBlur={event => {
                const amount = parsePrice(event.target.value)
                if (!Number.isNaN(amount)) event.target.value = formatPrice(amount)
              }}
            />
          </label>
          <label className="block">
            Description (optional)
            <textarea name="description" defaultValue={listing?.description} rows={4} className={field} placeholder="Describe the condition and what’s included." />
          </label>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <div className="sell-actions">
            <Link to={savedId ? `/listing/${savedId}` : '/'} replace={!!savedId} className="text-primary hover:bg-background">{savedId && !listing ? 'View listing' : 'Cancel'}</Link>
            <button type="submit" disabled={processing}
              className="cursor-pointer bg-primary text-base font-semibold text-white shadow-sm hover:bg-primary/90 disabled:cursor-wait disabled:opacity-50">
              {saving ? 'Saving…' : savedId ? 'Save changes' : 'Create listing'}
            </button>
          </div>
        </fieldset>
      </form>
    </section>
  )
}
