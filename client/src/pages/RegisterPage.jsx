import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

const INPUT =
  'w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-forest focus:ring-2 focus:ring-forest/25'
const LABEL = 'mb-1.5 block text-sm font-medium text-ink'

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  })
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    // Phone is optional, so leave it out of the request when it is empty
    const { phone, ...required } = form
    const body = phone ? { ...required, phone } : required

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(
          [data.message].flat().join('. ') ||
            `The server responded with status ${response.status}`,
        )
      }
      navigate('/login', { state: { registered: true } })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto max-w-md px-5 py-16">
      <div className="rounded-xl border border-line bg-card p-8 shadow-card">
        <h1 className="text-3xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Join to book study spaces and keep a reading list.
        </p>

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
            <label htmlFor="name" className={LABEL}>
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              className={INPUT}
            />
          </div>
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
            <label htmlFor="phone" className={LABEL}>
              Phone <span className="text-ink-soft">(optional)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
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
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={72}
              value={form.password}
              onChange={handleChange}
              className={INPUT}
            />
            <p className="mt-1.5 text-xs text-ink-soft">At least 8 characters.</p>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-forest px-5 py-3 text-sm font-medium text-paper transition hover:bg-forest-deep disabled:opacity-60"
          >
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-soft">
          Already registered?{' '}
          <Link
            to="/login"
            className="font-medium text-forest hover:text-forest-deep"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  )
}