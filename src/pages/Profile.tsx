import { useRef, useState, type FormEvent } from 'react'
import { Heart, MapPin, Pencil, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

interface ProfileProps {
  districts: string[]
  savedCount: number
}

const profileKey = 'zaytun.profile'
const emptyProfile = { name: '', district: '' }

function loadProfile() {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(profileKey) ?? 'null')
    if (value && typeof value === 'object' &&
        'name' in value && typeof value.name === 'string' &&
        'district' in value && typeof value.district === 'string') {
      return { name: value.name, district: value.district }
    }
  } catch {
    // The profile is optional when browser storage is unavailable.
  }
  return emptyProfile
}

export default function Profile({ districts, savedCount }: ProfileProps) {
  const { user, endDemoSession } = useAuth()
  const [profile, setProfile] = useState(loadProfile)
  const [error, setError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const logoutDialog = useRef<HTMLDialogElement>(null)
  const displayName = profile.name || user?.username || (user ? 'Demo user' : 'Guest')
  const initials = displayName.split(/\s+/).slice(0, 2).map(word => word.charAt(0)).join('').toUpperCase()

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const district = String(data.get('district'))
    if (!name) {
      setError('Enter a display name.')
      return
    }
    try {
      localStorage.setItem(profileKey, JSON.stringify({ name, district }))
    } catch {
      setError('Could not save your profile. Check your browser storage and try again.')
      return
    }
    setProfile({ name, district })
    dialog.current?.close()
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
            {user && <p className="mt-1 text-sm wrap-anywhere">Demo session · {user.email}</p>}
            <p className="mt-1 flex items-center gap-1 text-sm text-primary">
              <MapPin size={16} /> {profile.district ? `${profile.district}, Tashkent` : 'Tashkent'}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <Link to="/saved" className="flex min-h-11 flex-auto items-center justify-center gap-2 rounded-xl bg-surface px-3 text-sm font-medium text-primary motion-safe:transition hover:shadow-sm motion-safe:active:scale-95">
            <Heart size={17} /> Saved{user && ` (${savedCount})`}
          </Link>
          <button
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
          </button>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 text-sm">
        <p className="text-muted">Your profile and listings are saved only in this browser.</p>
        {user ? (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => logoutDialog.current?.showModal()}
            className="min-h-11 cursor-pointer font-semibold text-primary hover:underline"
          >
            End demo session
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
          <h2 id="logout-title" className="text-xl font-semibold">End demo session?</h2>
          <p id="logout-description" className="mt-2 text-sm leading-6">
            You’ll return to guest mode. Your listings and saved items will stay in this browser.
          </p>
          <div className="sell-actions mt-5">
            <button type="button" className="cursor-pointer text-primary hover:bg-background" onClick={() => logoutDialog.current?.close()}>
              Cancel
            </button>
            <button
              type="button"
              className="cursor-pointer bg-primary text-white hover:bg-primary/90"
              onClick={() => {
                logoutDialog.current?.close()
                endDemoSession()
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
            <input name="name" required autoComplete="nickname" defaultValue={profile.name}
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
            <button type="submit" className="cursor-pointer bg-primary text-white hover:bg-primary/90">Save changes</button>
          </div>
        </form>
      </dialog>
    </section>
  )
}
