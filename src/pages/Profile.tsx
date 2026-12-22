import { useRef, useState, type FormEvent } from 'react'
import { Heart, MapPin, Pencil, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

interface ProfileProps {
  districts: string[]
  savedCount?: number
}

export default function Profile({ districts, savedCount }: ProfileProps) {
  const { user, logout, updateProfile } = useAuth()
  const profile = { name: user?.username ?? '', district: user?.district ?? '' }
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const logoutDialog = useRef<HTMLDialogElement>(null)
  const displayName = profile.name || user?.email || 'Guest'
  const initials = displayName.split(/\s+/).slice(0, 2).map(word => word.charAt(0)).join('').toUpperCase()

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const district = String(data.get('district'))
    if (!name) {
      setError('Enter a display name.')
      return
    }
    setPending(true)
    try {
      await updateProfile(name, district || null)
      dialog.current?.close()
    } catch {
      setError('Could not save your profile. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <section aria-labelledby="profile-heading">
      <h1 id="profile-heading" className="mb-4 text-2xl font-bold md:text-3xl">My profile</h1>
      <div className="flex flex-wrap items-center gap-5 rounded-2xl bg-accent p-5 md:p-8">
        <div className="flex min-w-0 flex-1 basis-64 items-center gap-4">
          <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-xl font-semibold text-white md:size-20">
            {profile.name || user ? initials : <UserRound size={30} />}
          </span>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold wrap-anywhere md:text-2xl">{displayName}</h2>
            {user && <p className="mt-1 text-sm wrap-anywhere">{user.email}</p>}
            <p className="mt-1 flex items-center gap-1 text-sm text-primary">
              <MapPin size={16} /> {profile.district ? `${profile.district}, Tashkent` : 'Tashkent'}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <Link to="/saved" className="flex min-h-11 flex-auto items-center justify-center gap-2 rounded-xl bg-surface px-3 text-sm font-medium text-primary motion-safe:transition hover:shadow-sm motion-safe:active:scale-95">
            <Heart size={17} /> Saved{user && savedCount !== undefined && ` (${savedCount})`}
          </Link>
          {user && <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setError('')
              dialog.current?.querySelector('form')?.reset()
              dialog.current?.showModal()
            }}
            className="flex min-h-11 flex-auto cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-3 text-sm font-medium text-white motion-safe:transition hover:bg-primary/90 motion-safe:active:scale-95"
          >
            <Pencil size={16} /> Edit profile
          </button>}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 text-sm">
        <p className="text-muted">Your published listings are visible to everyone.</p>
        {user ? (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => { setError(''); logoutDialog.current?.showModal() }}
            className="min-h-11 cursor-pointer font-semibold text-primary hover:underline"
          >
            Log out
          </button>
        ) : (
          <div className="flex items-center gap-4 text-primary">
            <Link to="/login" className="inline-flex min-h-11 items-center font-semibold hover:underline">
              Log in
            </Link>
            <Link to="/register" className="inline-flex min-h-11 items-center font-medium hover:underline">
              Create an account
            </Link>
          </div>
        )}
      </div>

      <dialog
        ref={logoutDialog}
        aria-labelledby="logout-title"
        aria-describedby="logout-description"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="market-dialog fixed inset-0 m-auto max-h-[calc(100dvh-3rem)] w-[calc(100%-2rem)] max-w-md overscroll-contain rounded-2xl bg-surface text-heading shadow-xl backdrop:bg-heading/40"
      >
        <div className="p-5 md:p-6">
          <h2 id="logout-title" className="text-xl font-semibold">Log out?</h2>
          <p id="logout-description" className="mt-2 text-sm leading-6">
            You’ll return to guest mode. Your published listings will stay online.
          </p>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <div className="sell-actions mt-5">
            <button type="button" className="cursor-pointer text-primary hover:bg-background" onClick={() => logoutDialog.current?.close()}>
              Cancel
            </button>
            <button
              type="button"
              className="cursor-pointer bg-primary text-white hover:bg-primary/90"
              disabled={pending}
              onClick={async () => {
                setPending(true)
                try {
                  await logout()
                } catch {
                  setError('Could not log out. Please try again.')
                } finally {
                  setPending(false)
                }
              }}
            >
              Log out
            </button>
          </div>
        </div>
      </dialog>

      <dialog
        ref={dialog}
        aria-labelledby="edit-profile-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="market-dialog fixed inset-0 mx-auto mt-[max(1rem,env(safe-area-inset-top))] max-h-[calc(100dvh-3rem)] w-[calc(100%-1.5rem)] max-w-md overscroll-contain rounded-2xl bg-surface text-heading shadow-xl backdrop:bg-heading/40 md:m-auto"
      >
        <form onSubmit={saveProfile} className="flex flex-col gap-5 p-5 text-sm font-medium md:p-6">
          <h2 id="edit-profile-title" className="text-xl font-semibold">Edit profile</h2>
          <label>
            Display name
            <input name="name" maxLength={100} required autoComplete="nickname" defaultValue={profile.name}
              className="mt-2 min-h-12 w-full rounded-xl bg-background px-3 text-base font-normal ring-1 ring-primary/20 focus:outline-primary" />
          </label>
          <label>
            Tashkent district (optional)
            <select key={profile.district} name="district" defaultValue={profile.district} className="mt-2 min-h-12 w-full rounded-xl bg-background px-3 text-base font-normal ring-1 ring-primary/20 focus:outline-primary">
              <option value="">No district selected</option>
              {[...new Set([...districts, profile.district])].filter(Boolean).map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <div className="sell-actions">
            <button type="button" className="cursor-pointer text-primary hover:bg-background" onClick={() => dialog.current?.close()}>Cancel</button>
            <button type="submit" disabled={pending} className="cursor-pointer bg-primary text-white hover:bg-primary/90">Save changes</button>
          </div>
        </form>
      </dialog>
    </section>
  )
}
