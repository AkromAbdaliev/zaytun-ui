import { useState, type FormEvent } from 'react'
import { ArrowLeft, CircleCheck, Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router'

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
  const [validated, setValidated] = useState(false)

  function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!login) {
      const confirm = form.elements.namedItem('confirmPassword')
      if (confirm instanceof HTMLInputElement && new FormData(form).get('password') !== confirm.value) {
        confirm.setCustomValidity('Passwords do not match.')
        confirm.reportValidity()
        return
      }
    }

    form.reset()
    setValidated(true)
  }

  return (
    <section className="mx-auto max-w-lg">
      <Link to="/profile" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline">
        <ArrowLeft size={17} /> Back to profile
      </Link>
      <div className="rounded-2xl border border-gray-200 bg-surface p-5 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold md:text-3xl">{login ? 'Log in to Zaytun' : 'Create your account'}</h1>
        {validated ? (
          <div className="mt-5">
            <div role="status" className="rounded-xl bg-accent p-4">
              <p className="flex items-center gap-2 font-semibold"><CircleCheck size={20} /> Form checks passed</p>
              <p className="mt-2 text-sm">The demo cleared your entries. {login ? 'You’re still browsing as a guest.' : 'No account was created.'}</p>
            </div>
            <button type="button" onClick={() => setValidated(false)} className="mt-4 min-h-11 cursor-pointer font-medium text-primary hover:underline">
              {login ? 'Try another login' : 'Try another registration'}
            </button>
          </div>
        ) : (
          <>
            <p id="demo-note" className="mt-3 rounded-xl bg-accent/60 p-3 text-sm">
              Use sample details and a test password. This demo checks the form locally without sending or saving your entries.
            </p>
            <form
              method="post"
              aria-describedby="demo-note"
              onSubmit={validate}
              onInput={login ? undefined : event => {
                const confirm = event.currentTarget.elements.namedItem('confirmPassword')
                if (confirm instanceof HTMLInputElement) confirm.setCustomValidity('')
              }}
              className="mt-5 flex flex-col gap-5 text-sm font-medium"
            >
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
              <button type="submit" className="min-h-12 cursor-pointer rounded-xl bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:transition motion-safe:active:scale-[0.98]">
                {login ? 'Check login' : 'Check registration'}
              </button>
            </form>
          </>
        )}
        <p className="mt-5 text-center text-sm text-muted">
          {login ? 'New to Zaytun?' : 'Already have an account?'}{' '}
          <Link to={login ? '/register' : '/login'} className="font-semibold text-primary hover:underline">
            {login ? 'Create an account' : 'Log in'}
          </Link>
        </p>
      </div>
    </section>
  )
}
