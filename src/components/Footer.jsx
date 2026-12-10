import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from './Logo'

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionLink = (e, target) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate(target === 'top' ? '/' : `/#${target}`)
      return
    }
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" onClick={(e) => handleSectionLink(e, 'top')} className="inline-block">
              <Logo dark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              An independent platform helping students and citizens discover relevant government
              schemes and scholarships with clear eligibility summaries and direct official links.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleSectionLink(e, 'top')}
                  className="text-slate-400 transition-colors hover:text-teal-400"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#featured-schemes"
                  onClick={(e) => handleSectionLink(e, 'featured-schemes')}
                  className="text-slate-400 transition-colors hover:text-teal-400"
                >
                  Explore Schemes
                </a>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  onClick={(e) => handleSectionLink(e, 'how-it-works')}
                  className="text-slate-400 transition-colors hover:text-teal-400"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleSectionLink(e, 'about')}
                  className="text-slate-400 transition-colors hover:text-teal-400"
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Feedback */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/contact" className="text-slate-400 transition-colors hover:text-teal-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?topic=feedback"
                  className="text-slate-400 transition-colors hover:text-teal-400"
                >
                  Share Feedback
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-400 transition-colors hover:text-teal-400">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-slate-400 transition-colors hover:text-teal-400">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Policies &amp; Trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="text-slate-400 transition-colors hover:text-teal-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-400 transition-colors hover:text-teal-400">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-400 transition-colors hover:text-teal-400"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} SchemeFinder AI. All rights reserved.</p>
          <p>
            Independent discovery platform — not affiliated with any government ministry or agency.
          </p>
        </div>
      </div>
    </footer>
  )
}
