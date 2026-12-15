import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Moon, Sun, X, ArrowRight, LayoutDashboard } from 'lucide-react'
import { Logo } from './Logo'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { label: 'Home', target: 'top' },
  { label: 'Explore Schemes', target: 'featured-schemes' },
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'About', target: 'about' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const { isAuthenticated } = useAuth()
  const isDark = theme === 'dark'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleSectionNav = (e, target) => {
    e.preventDefault()
    setMobileOpen(false)

    if (location.pathname !== '/') {
      navigate(target === 'top' ? '/' : `/#${target}`)
      return
    }

    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const el = document.getElementById(target)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-xs backdrop-blur-md dark:border-slate-800/80 dark:bg-navy-950/90'
          : 'border-b border-slate-200/60 bg-white/85 backdrop-blur-md dark:border-slate-800/60 dark:bg-navy-950/80'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <Link
          to="/"
          onClick={(e) => handleSectionNav(e, 'top')}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
          aria-label="SchemeFinder AI Home"
        >
          <Logo />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.target === 'top' ? '/' : `/#${item.target}`}
                onClick={(e) => handleSectionNav(e, item.target)}
                className="inline-flex items-center rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition-all duration-150 hover:bg-teal-50 hover:text-teal-700 hover:ring-1 hover:ring-teal-200/80 dark:text-slate-300 dark:hover:bg-teal-500/15 dark:hover:text-teal-300 dark:hover:ring-teal-500/30"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Actions + Theme Toggle */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-all duration-150 hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 hover:shadow-xs dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:bg-teal-500/15 dark:hover:text-teal-300"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-navy-700" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-md hover:shadow-teal-600/20 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
            >
              <LayoutDashboard className="h-4 w-4 text-teal-400 transition-colors group-hover:text-white dark:text-navy-950 dark:group-hover:text-navy-950" aria-hidden="true" />
              <span>Dashboard</span>
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-navy-900 transition-all duration-150 hover:bg-teal-50 hover:text-teal-700 hover:ring-1 hover:ring-teal-200/80 dark:text-slate-100 dark:hover:bg-teal-500/15 dark:hover:text-teal-300 dark:hover:ring-teal-500/30"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="group inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-md hover:shadow-teal-600/20 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
              >
                Get Started
                <ArrowRight className="h-4 w-4 text-teal-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white dark:text-navy-950 dark:group-hover:text-navy-950" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:bg-navy-800"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-navy-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:text-slate-200 dark:hover:bg-navy-800 dark:hover:text-white"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg md:hidden dark:border-slate-800 dark:bg-navy-950"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.target === 'top' ? '/' : `/#${item.target}`}
                  onClick={(e) => handleSectionNav(e, item.target)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-700 dark:text-slate-200 dark:hover:bg-teal-500/15 dark:hover:text-teal-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
              >
                <LayoutDashboard className="h-4 w-4 text-teal-400 dark:text-navy-950" aria-hidden="true" />
                <span>Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-navy-900"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4 text-teal-400 dark:text-navy-950" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
