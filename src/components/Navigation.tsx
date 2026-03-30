import { Link, useLocation } from '@tanstack/react-router'
import { useState } from 'react'

const services = [
  { label: 'Recruitment', href: '/services/recruitment' },
  { label: 'Training', href: '/services/training' },
  { label: 'Staff Outsourcing', href: '/services/outsourcing' },
  { label: 'Cleaning Services', href: '/services/cleaning' },
  { label: 'HR Consultancy', href: '/services/hr-consultancy' },
  { label: 'Payroll Management', href: '/services/payroll' },
]

const regions = [
  { label: 'Rwanda', href: '/regions/rwanda', status: 'active' },
  { label: 'Kenya', href: '/regions/kenya', status: 'coming' },
  { label: 'Burundi', href: '/regions/burundi', status: 'coming' },
  { label: 'Congo', href: '/regions/congo', status: 'coming' },
  { label: 'Tanzania', href: '/regions/tanzania', status: 'coming' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [regionsOpen, setRegionsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 shadow-lg" style={{ backgroundColor: '#0A1628' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div
              className="w-10 h-10 rounded flex items-center justify-center font-extrabold text-lg"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
            >
              QDS
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-base leading-tight">Quick Detailed Services</div>
              <div className="text-xs font-medium" style={{ color: '#C9A84C' }}>HR & Outsourcing Solutions</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 text-sm">
            <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors">Home</Link>
            <Link to="/about" className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors">About Us</Link>

            {/* Services Dropdown */}
            <div className="nav-dropdown relative">
              <button className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors flex items-center gap-1">
                Services
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="dropdown-menu pt-2">
                <div className="rounded-lg shadow-xl border py-1" style={{ backgroundColor: '#0A1628', borderColor: '#1B3A6B' }}>
                  {services.map((s) => (
                    <Link key={s.href} to={s.href as '/'}
                      className="block px-4 py-2.5 text-gray-300 hover:text-white hover:bg-[#1B3A6B] transition-colors text-sm"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/industries" className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors">Industries</Link>
            <Link to="/workforce" className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors">Workforce Outsourcing</Link>
            <Link to="/careers" className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors">Careers</Link>

            {/* Regions Dropdown */}
            <div className="nav-dropdown relative">
              <button className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors flex items-center gap-1">
                Regions
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="dropdown-menu pt-2">
                <div className="rounded-lg shadow-xl border py-1" style={{ backgroundColor: '#0A1628', borderColor: '#1B3A6B' }}>
                  {regions.map((r) => (
                    <Link key={r.href} to={r.href as '/'}
                      className="flex items-center justify-between px-4 py-2.5 text-gray-300 hover:text-white hover:bg-[#1B3A6B] transition-colors text-sm"
                    >
                      <span>{r.label}</span>
                      {r.status === 'active' ? (
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#16a34a', color: 'white' }}>Active</span>
                      ) : (
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#92400e', color: '#fcd34d' }}>Soon</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/contact" className="text-gray-300 hover:text-white px-3 py-2 rounded transition-colors">Contact</Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Link
              to="/#quote"
              className="px-4 py-2 rounded font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
            >
              Request a Quote
            </Link>
            <Link
              to="/client-login"
              className="px-4 py-2 rounded font-semibold text-sm border transition-all hover:bg-white/10 flex items-center gap-1.5"
              style={{ borderColor: '#C9A84C', color: '#C9A84C' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Client Login
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden border-t py-4 px-4 space-y-1" style={{ backgroundColor: '#060e1a', borderColor: '#1B3A6B' }}>
          <Link to="/" className="block text-gray-300 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" className="block text-gray-300 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>About Us</Link>
          <button
            className="flex items-center justify-between w-full text-gray-300 hover:text-white py-2 text-sm"
            onClick={() => setServicesOpen(!servicesOpen)}
          >
            <span>Services</span>
            <svg className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {servicesOpen && (
            <div className="pl-4 space-y-1">
              {services.map((s) => (
                <Link key={s.href} to={s.href as '/'} className="block text-gray-400 hover:text-white py-1.5 text-sm" onClick={() => setMenuOpen(false)}>
                  {s.label}
                </Link>
              ))}
            </div>
          )}
          <Link to="/industries" className="block text-gray-300 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>Industries</Link>
          <Link to="/workforce" className="block text-gray-300 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>Workforce Outsourcing</Link>
          <Link to="/careers" className="block text-gray-300 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>Careers</Link>
          <button
            className="flex items-center justify-between w-full text-gray-300 hover:text-white py-2 text-sm"
            onClick={() => setRegionsOpen(!regionsOpen)}
          >
            <span>Regions</span>
            <svg className={`w-4 h-4 transition-transform ${regionsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {regionsOpen && (
            <div className="pl-4 space-y-1">
              {regions.map((r) => (
                <Link key={r.href} to={r.href as '/'} className="flex items-center gap-2 text-gray-400 hover:text-white py-1.5 text-sm" onClick={() => setMenuOpen(false)}>
                  {r.label}
                  {r.status === 'active'
                    ? <span className="text-xs px-1.5 rounded-full" style={{ backgroundColor: '#16a34a', color: 'white' }}>Active</span>
                    : <span className="text-xs px-1.5 rounded-full" style={{ backgroundColor: '#92400e', color: '#fcd34d' }}>Soon</span>
                  }
                </Link>
              ))}
            </div>
          )}
          <Link to="/contact" className="block text-gray-300 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>Contact</Link>
          <div className="pt-3 flex flex-col gap-2">
            <Link
              to="/#quote"
              className="text-center py-2.5 rounded font-semibold text-sm"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
              onClick={() => setMenuOpen(false)}
            >
              Request a Quote
            </Link>
            <Link
              to="/client-login"
              className="text-center py-2.5 rounded font-semibold text-sm border"
              style={{ borderColor: '#C9A84C', color: '#C9A84C' }}
              onClick={() => setMenuOpen(false)}
            >
              Client Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
