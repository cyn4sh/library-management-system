import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { setToken } from '../lib/auth.js'

const API_URL = import.meta.env.VITE_API_URL

const INPUT =
  'w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-forest focus:ring-2 focus:ring-forest/25'
const LABEL = 'mb-1.5 block text-sm font-medium text-ink'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Where to go after logging in: the page that sent us here, or the catalog.
  const redirectTo = location.state?.from ?? '/'
  const justRegistered = location.state?.registered === true

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        // Nest sends `message` as a string, or an array for validation errors
        throw new Error(
          [data.message].flat().join('. ') ||
            `The server responded with status ${response.status}`,
        )
      }
      setToken(data.access_token)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto max-w-md px-5 py-16">
      <div className="rounded-xl border border-line bg-card p-8 shadow-card">
        <h1 className="text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Log in to book a study space.
        </p>

        {justRegistered && (
          <p
            role="status"
            className="mt-6 rounded-lg bg-forest-tint px-4 py-3 text-sm text-forest-deep"
          >
            Account created. Log in to continue.
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-brick/30 px-4 py-3 text-sm text-brick"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className={LABEL}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="password" className={LABEL}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={form.password}
              onChange={handleChange}
              className={INPUT}
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-forest px-5 py-3 text-sm font-medium text-paper transition hover:bg-forest-deep disabled:opacity-60"
          >
            {submitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-soft">
          New here?{' '}
          <Link
            to="/register"
            className="font-medium text-forest hover:text-forest-deep"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  )
}