import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { Logo } from './Logo'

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
          ? 'border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs'
          : 'border-b border-slate-100 bg-white/90 backdrop-blur-sm'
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
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.target === 'top' ? '/' : `/#${item.target}`}
                onClick={(e) => handleSectionNav(e, item.target)}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-navy-900"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:bg-navy-800"
          >
            Get Started
            <ArrowRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-900 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.target === 'top' ? '/' : `/#${item.target}`}
                  onClick={(e) => handleSectionNav(e, item.target)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <Link
              to="/login"
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Get Started
              <ArrowRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
