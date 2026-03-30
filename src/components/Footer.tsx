import { Link } from '@tanstack/react-router'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: '#060e1a' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded flex items-center justify-center font-extrabold text-lg" style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}>
                QDS
              </div>
              <div>
                <div className="text-white font-bold text-sm">Quick Detailed Services</div>
                <div className="text-xs" style={{ color: '#C9A84C' }}>Ltd</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Rwanda's trusted HR and outsourcing partner. Delivering structured workforce solutions across East and Central Africa.
            </p>
            <a
              href="https://www.instagram.com/qdsltd/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @qdsltd
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Services', href: '/#services' },
                { label: 'Industries', href: '/industries' },
                { label: 'Careers', href: '/careers' },
                { label: 'Contact', href: '/contact' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.href as '/'} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {[
                'Recruitment',
                'Staff Training',
                'Staff Outsourcing',
                'Cleaning Services',
                'HR Consultancy',
                'Payroll Management',
              ].map((s) => (
                <li key={s}>
                  <span className="text-gray-400 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Regions */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 mb-8">
              <div className="text-gray-400 text-sm">📍 Kigali, Rwanda</div>
              <div className="text-gray-400 text-sm">📞 +250 739 701 623</div>
              <div className="text-gray-400 text-sm">📞 +250 788 577 719</div>
              <div className="text-gray-400 text-sm break-all">✉️ quickdetailedservicesltd@gmail.com</div>
              <a href="https://wa.me/250739701623" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-green-400 hover:text-green-300 text-sm transition-colors">
                💬 WhatsApp Us
              </a>
            </div>

            <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Regions</h4>
            <ul className="space-y-1.5">
              {[
                { label: 'Rwanda', href: '/regions/rwanda', active: true },
                { label: 'Kenya', href: '/regions/kenya', active: false },
                { label: 'Burundi', href: '/regions/burundi', active: false },
                { label: 'Congo', href: '/regions/congo', active: false },
                { label: 'Tanzania', href: '/regions/tanzania', active: false },
              ].map((r) => (
                <li key={r.label} className="flex items-center gap-2">
                  <Link to={r.href as '/'} className="text-gray-400 hover:text-white text-sm transition-colors">{r.label}</Link>
                  {r.active
                    ? <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ backgroundColor: '#166534', color: '#86efac' }}>Active</span>
                    : <span className="text-xs text-gray-600">Coming Soon</span>
                  }
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link
                to="/client-login"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: '#C9A84C' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Client Login
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="text-gray-500 text-sm">
            © {currentYear} Quick Detailed Services Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Terms of Use</a>
            <select className="bg-transparent text-gray-500 text-sm focus:outline-none cursor-pointer">
              <option value="rw">🇷🇼 Rwanda</option>
              <option value="ke">🇰🇪 Kenya</option>
              <option value="bi">🇧🇮 Burundi</option>
              <option value="cd">🇨🇩 Congo</option>
              <option value="tz">🇹🇿 Tanzania</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  )
}
