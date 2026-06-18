import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Story', to: '/about' },
  { label: 'Field Guides', to: '/features' },
  { label: 'Plans', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  // On the home hero the bar floats transparently; elsewhere (or once scrolled)
  // it gets a dark blurred backdrop so it reads over content.
  const solid = scrolled || !isHome
  const barBg = solid
    ? 'bg-black/70 backdrop-blur-md border-b border-white/10'
    : 'bg-transparent border-b border-transparent'

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5 transition-colors duration-300 ${barBg}`}
    >
      {/* Left — logo + wordmark */}
      <Link to="/" className="flex items-center gap-2">
        <svg width="26" height="26" viewBox="0 0 256 256" fill="#ffffff" aria-hidden="true">
          <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
        </svg>
        <span className="text-white text-2xl font-playfair italic">Lithos</span>
      </Link>

      {/* Center — glass pill */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-2 py-2 items-center gap-1">
        {LINKS.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isActive
                  ? 'text-white bg-white/20'
                  : 'text-white/80 hover:bg-white/20 hover:text-white'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Right — desktop CTA */}
      <Link
        to="/contact"
        className="hidden md:block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors"
      >
        Sign Up
      </Link>

      {/* Right — mobile menu toggle */}
      <button
        className="md:hidden text-white p-2 rounded-full hover:bg-white/20 transition-colors"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-x-3 top-[68px] origin-top rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl p-3 transition-all duration-300 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="flex flex-col">
          {LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="mt-2 text-center bg-white text-gray-900 text-sm font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  )
}
