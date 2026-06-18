import { Link } from 'react-router-dom'
import { Mountain, Mail, MapPin } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Story', to: '/about' },
      { label: 'Field Guides', to: '/features' },
      { label: 'Plans', to: '/pricing' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Layers',
    links: [
      { label: 'Sedimentary maps', to: '/features' },
      { label: 'Deep-time timeline', to: '/features' },
      { label: 'Fossil records', to: '/features' },
      { label: 'Live field tours', to: '/features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our mission', to: '/about' },
      { label: 'For institutions', to: '/pricing' },
      { label: 'Careers', to: '/about' },
      { label: 'Press kit', to: '/about' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <svg width="26" height="26" viewBox="0 0 256 256" fill="#ffffff" aria-hidden="true">
                <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
              </svg>
              <span className="text-white text-2xl font-playfair italic">Lithos</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Interactive geology maps that let you peel back the crust and trace
              how stones, fossils, and deep time shape the ground beneath your feet.
            </p>
            <div className="mt-6 space-y-2 text-sm text-white/55">
              <a href="mailto:hello@lithos.earth" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={15} className="text-[#e8702a]" /> hello@lithos.earth
              </a>
              <p className="flex items-center gap-2">
                <MapPin size={15} className="text-[#e8702a]" /> Boulder, Colorado
              </p>
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-white/65 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-white/40">
            <Mountain size={14} className="text-[#e8702a]" />
            © {new Date().getFullYear()} Lithos Earth Sciences. All strata reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Field safety</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
