import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext.jsx'
import { clearToken, getToken } from '../lib/auth.js'

const LINK = 'text-sm font-medium text-ink-soft transition hover:text-forest'

export default function Navbar() {
  const { readingList, clearList } = useReadingList()
  const navigate = useNavigate()
  // Reading the location makes the navbar redraw on every page change, so the
  // Log in / Log out links always match the token in localStorage.
  useLocation()
  const loggedIn = Boolean(getToken())
  const count = readingList.length

  function handleLogout() {
    clearToken()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4"
      >
        <Link to="/" className="font-display text-lg font-semibold tracking-tight">
          The Reading Room
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/" className={LINK}>
            Catalog
          </Link>
          <Link to="/booking" className={LINK}>
            Book a space
          </Link>

          <span className="flex items-center gap-2 rounded-full bg-forest-tint px-3 py-1 text-sm font-medium text-forest-deep">
            Reading list
            <span
              aria-label={`${count} books`}
              className="rounded-full bg-forest px-2 py-0.5 text-xs text-paper"
            >
              {count}
            </span>
          </span>
          {count > 0 && (
            <button
              type="button"
              onClick={clearList}
              className="text-xs text-ink-soft underline-offset-2 hover:text-brick hover:underline"
            >
              Clear
            </button>
          )}

          {loggedIn ? (
            <button type="button" onClick={handleLogout} className={LINK}>
              Log out
            </button>
          ) : (
            <>
              <Link to="/login" className={LINK}>
                Log in
              </Link>
              <Link to="/register" className={LINK}>
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}