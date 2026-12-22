import { useState, type FormEvent } from 'react'
import { ArrowLeft, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router'
import { ApiError } from '../data/api'
import { useAuth } from '../context/AuthContext'

const field = 'min-h-12 w-full rounded-xl bg-background px-3 py-3 text-base font-normal ring-1 ring-primary/20 focus:outline-2 focus:outline-primary'

interface PasswordFieldProps {
  name: string
  label: string
  autoComplete: 'current-password' | 'new-password'
}

function PasswordField({ name, label, autoComplete }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <div className="relative mt-2">
        <input
          id={name}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          required
          className={`${field} pr-12`}
        />
        <button
          type="button"
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          aria-controls={name}
          onClick={() => setVisible(!visible)}
          className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-xl text-muted hover:text-primary focus-visible:outline-primary motion-safe:transition-colors"
        >
          <Icon size={20} />
        </button>
      </div>
    </div>
  )
}

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const login = mode === 'login'
  const { user, authenticate } = useAuth()
  const { state } = useLocation()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const returnTo: unknown = state?.returnTo
  const destination = typeof returnTo === 'string' && returnTo.startsWith('/') && !returnTo.startsWith('//') && !returnTo.includes('\\')
    ? returnTo
    : '/profile'

  if (user) return <Navigate to={destination} replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const invalid = form.querySelector<HTMLInputElement>('input:invalid')
    if (invalid) {
      setError(invalid.validationMessage)
      invalid.focus()
      return
    }

    const data = new FormData(form)
    if (!login && data.get('password') !== data.get('confirmPassword')) {
      setError('Passwords do not match.')
      form.querySelector<HTMLInputElement>('#confirmPassword')?.focus()
      return
    }

    setError('')
    setPending(true)
    try {
      await authenticate(mode, {
        email: String(data.get('email')).trim(),
        password: String(data.get('password')),
        username: String(data.get('username') ?? '').trim() || undefined,
        phone: String(data.get('phone') ?? '').trim() || undefined,
      })
    } catch (error) {
      setError(error instanceof ApiError ? error.message : 'Couldn’t reach Zaytun. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="mx-auto max-w-lg">
      <Link to="/profile" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline">
        <ArrowLeft size={17} /> Back to profile
      </Link>
      <div className="rounded-2xl border border-gray-200 bg-surface p-5 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold md:text-3xl">{login ? 'Log in to Zaytun' : 'Create your account'}</h1>
        <form
          method="post"
          noValidate
          aria-busy={pending}
          onSubmit={handleSubmit}
          onInput={() => setError('')}
          className="mt-5 text-sm font-medium"
        >
          <fieldset disabled={pending} className="flex min-w-0 flex-col gap-5">
            <label className="grid gap-2">
              Email
              <input type="email" name="email" autoComplete={login ? 'username' : 'email'} required placeholder="you@example.com" className={field} />
            </label>
            {!login && (
              <>
                <label className="grid gap-2">
                  Username (optional)
                  <input name="username" autoComplete="username" className={field} />
                </label>
                <label className="grid gap-2">
                  Phone (optional)
                  <input type="tel" name="phone" autoComplete="tel" placeholder="+998 90 123 45 67" className={field} />
                </label>
              </>
            )}
            <PasswordField name="password" label="Password" autoComplete={login ? 'current-password' : 'new-password'} />
            {!login && <PasswordField name="confirmPassword" label="Confirm password" autoComplete="new-password" />}
          </fieldset>
          <div role="alert" className={`grid text-red-700 motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 ${error ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden">
              <p className="pt-3">{error}</p>
            </div>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-semibold text-white enabled:hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-80 motion-safe:transition motion-safe:enabled:active:scale-[0.98]"
          >
            {pending && <LoaderCircle aria-hidden="true" size={20} className="motion-safe:animate-spin" />}
            <span aria-live="polite">
              {pending
                ? (login ? 'Logging in…' : 'Creating account…')
                : (login ? 'Log in' : 'Create account')}
            </span>
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          {login ? 'New to Zaytun?' : 'Already have an account?'}{' '}
          <Link to={login ? '/register' : '/login'} state={state} replace className="font-semibold text-primary hover:underline">
            {login ? 'Create an account' : 'Log in'}
          </Link>
        </p>
      </div>
    </section>
  )
}
