import { useState } from 'react'

const SPACES = [
  { id: 'quiet-study', name: 'Quiet Study Room' },
  { id: 'group-study', name: 'Group Study Room' },
  { id: 'computer-lab', name: 'Computer Lab' },
  { id: 'seminar-room', name: 'Seminar Room' },
]

const EMPTY_FORM = { space: '', date: '', startTime: '', endTime: '' }

const INPUT =
  'w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/25'
const LABEL = 'mb-1.5 block text-sm font-medium text-ink'

function validate(form) {
  if (!form.space || !form.date || !form.startTime || !form.endTime) {
    return 'Please fill in every field.'
  }
  // "HH:MM" strings compare correctly as plain text
  if (form.endTime <= form.startTime) {
    return 'The end time must be after the start time.'
  }
  return null
}

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState(null)
  const [confirmed, setConfirmed] = useState(null)

  // Local date as YYYY-MM-DD, so past days can't be picked
  const today = new Date().toLocaleDateString('en-CA')

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const problem = validate(form)
    if (problem) {
      setError(problem)
      return
    }
    setError(null)
    // The API has no bookings endpoint yet. When it does, POST `form` here.
    setConfirmed(form)
  }

  function bookAnother() {
    setForm(EMPTY_FORM)
    setConfirmed(null)
  }

  if (confirmed) {
    const space = SPACES.find((item) => item.id === confirmed.space)
    const day = new Date(`${confirmed.date}T00:00`).toLocaleDateString(
      undefined,
      { dateStyle: 'full' },
    )

    return (
      <main className="mx-auto max-w-lg px-5 py-16">
        <div
          role="status"
          className="rounded-xl border border-line bg-card p-8 shadow-card"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-forest">
            Request received
          </p>
          <h1 className="mt-3 text-3xl font-semibold">{space?.name}</h1>
          <p className="mt-2 text-ink-soft">{day}</p>
          <p className="mt-1 text-ink-soft">
            {confirmed.startTime} to {confirmed.endTime}
          </p>
          <p className="mt-6 text-xs text-ink-soft">
            Demo: booking requests are not sent to the API yet.
          </p>
          <button
            type="button"
            onClick={bookAnother}
            className="mt-6 rounded-full border border-forest px-6 py-2.5 text-sm font-medium text-forest transition hover:bg-forest-tint"
          >
            Book another space
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <div className="rounded-xl border border-line bg-card p-8 shadow-card">
        <h1 className="text-3xl font-semibold">Book a space</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Reserve a room or a workstation for a study session.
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
            <label htmlFor="space" className={LABEL}>
              Space
            </label>
            <select
              id="space"
              name="space"
              value={form.space}
              onChange={handleChange}
              className={INPUT}
            >
              <option value="">Choose a space</option>
              {SPACES.map((space) => (
                <option key={space.id} value={space.id}>
                  {space.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="date" className={LABEL}>
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              min={today}
              value={form.date}
              onChange={handleChange}
              className={INPUT}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startTime" className={LABEL}>
                Start time
              </label>
              <input
                id="startTime"
                name="startTime"
                type="time"
                value={form.startTime}
                onChange={handleChange}
                className={INPUT}
              />
            </div>
            <div>
              <label htmlFor="endTime" className={LABEL}>
                End time
              </label>
              <input
                id="endTime"
                name="endTime"
                type="time"
                value={form.endTime}
                onChange={handleChange}
                className={INPUT}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-forest px-5 py-3 text-sm font-medium text-paper transition hover:bg-forest-deep"
          >
            Request booking
          </button>
        </form>
      </div>
    </main>
  )
}