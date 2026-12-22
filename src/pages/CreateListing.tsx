import { useState, type FormEvent } from 'react'
import { Camera, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { categories } from '../data/categories'
import type { NewListing } from '../data/listings'
import { formatPrice, parsePrice } from '../price'

interface CreateListingProps {
  districts: string[]
  onCreate: (listing: NewListing) => number
}

const choice = 'flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-primary/20 px-3 text-primary motion-safe:transition hover:border-primary focus-within:outline-2 has-checked:border-primary has-checked:bg-accent'
const field = 'mt-2 min-h-12 w-full rounded-xl bg-background px-3 py-3 text-base font-normal ring-1 ring-primary/20 focus:outline-primary'

// Keep a small copy so a phone photo doesn't exhaust browser storage.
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
  return canvas.toDataURL('image/jpeg', 0.82)
}

export default function CreateListing({ districts, onCreate }: CreateListingProps) {
  const navigate = useNavigate()
  const [photo, setPhoto] = useState('')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  async function choosePhoto(file: File) {
    setError('')
    setProcessing(true)
    try {
      setPhoto(await preparePhoto(file))
    } catch {
      setError('Could not read this photo. Choose a JPEG, PNG or WebP image.')
    } finally {
      setProcessing(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (processing) return
    const data = new FormData(event.currentTarget)
    const title = String(data.get('title')).trim()
    const category = categories.find(item => item.name === data.get('category'))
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

    let id: number
    try {
      id = onCreate({
        title, category: category.name, location, price,
        description: String(data.get('description')).trim(),
        imageUrl: photo || '/listings/placeholder.svg',
      })
    } catch {
      setError('Could not save this listing. Check browser storage or try removing the photo.')
      return
    }
    navigate(`/listing/${id}`, { replace: true })
  }

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold md:text-3xl">Sell an item</h1>
      <p className="mt-2 text-sm text-muted">This demo saves your listing in this browser only. Other people can’t see it.</p>
      <form onSubmit={submit} onChange={() => setError('')}
        className="mt-5 space-y-5 rounded-2xl border border-primary/10 bg-surface p-4 text-sm font-medium md:p-7">
        <div className="flex flex-wrap items-center gap-4">
          {photo && <img src={photo} alt="Listing preview" className="size-24 rounded-xl object-cover" />}
          <label className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-primary bg-background px-4 text-primary motion-safe:transition hover:bg-accent focus-within:outline-2">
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
            <button type="button" disabled={processing} onClick={() => { setPhoto(''); setError('') }}
              className="flex min-h-11 cursor-pointer items-center gap-1 text-muted hover:text-heading">
              <X size={16} /> Remove photo
            </button>
          )}
        </div>

        <label className="block">
          Title
          <input name="title" required placeholder="e.g. City bicycle" className={field} />
        </label>
        <fieldset>
          <legend className="mb-2">Category</legend>
          <div className="flex flex-wrap gap-2">
            {categories.map(({ name, icon: Icon }) => (
              <label key={name} className={choice}>
                <input type="radio" name="category" value={name} required className="sr-only" />
                <Icon size={17} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2">Tashkent district</legend>
          <div className="flex flex-wrap gap-2">
            {districts.map(name => (
              <label key={name} className={choice}>
                <input type="radio" name="district" value={name} required className="sr-only" />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          Price (UZS)
          <input name="price" inputMode="numeric" required placeholder="0" className={field}
            onBlur={event => {
              const amount = parsePrice(event.target.value)
              if (!Number.isNaN(amount)) event.target.value = formatPrice(amount)
            }}
          />
        </label>
        <label className="block">
          Description (optional)
          <textarea name="description" rows={4} className={field} placeholder="Describe the condition and what’s included." />
        </label>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <div className="flex items-center justify-end gap-4">
          <Link to="/" className="px-3 py-3 text-primary hover:underline">Cancel</Link>
          <button type="submit" disabled={processing}
            className="min-h-12 cursor-pointer rounded-xl bg-primary px-6 text-base text-white motion-safe:transition hover:bg-primary/90 motion-safe:active:scale-95 disabled:opacity-50">
            Create listing
          </button>
        </div>
      </form>
    </section>
  )
}
