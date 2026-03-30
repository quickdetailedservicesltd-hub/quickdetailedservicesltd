import { createFileRoute, Link } from '@tanstack/react-router'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/regions/rwanda')({
  component: RwandaPage,
})

function RwandaPage() {
  return (
    <main className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full mb-6" style={{ backgroundColor: 'rgba(22,163,74,0.15)', color: '#4ade80', border: '1px solid rgba(22,163,74,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            ACTIVE — Full Service
          </div>
          <div className="text-5xl mb-4">🇷🇼</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Rwanda
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
            QDS is headquartered in Kigali, Rwanda. Our full range of HR, outsourcing, payroll, training, and
            cleaning services are actively available to businesses across Rwanda.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl font-extrabold mb-6 gold-underline" style={{ color: '#0A1628' }}>
                Our Rwanda Operations
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Rwanda is where QDS began — and where we deliver our most complete service offering. From Kigali's
                business districts to construction sites and logistics hubs across the country, QDS has the local
                knowledge, relationships, and operational systems to serve your business effectively.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We understand Rwanda's labor market, employment regulations, and the unique dynamics of operating in
                this fast-growing East African economy. Our Rwanda-based team is available Monday through Saturday
                to support your workforce and operational needs.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Full Service Available', icon: '✅', color: '#16a34a' },
                { label: 'Kigali HQ', icon: '📍', color: '#1B3A6B' },
                { label: '6 Service Lines', icon: '🔗', color: '#C9A84C' },
                { label: '9+ Industries', icon: '🏭', color: '#1B3A6B' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl p-6 text-center shadow-sm" style={{ backgroundColor: '#F4F6FA' }}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="font-semibold text-sm" style={{ color: '#0A1628' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-10 text-center" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
            <h3 className="text-2xl font-extrabold text-white mb-4">Operating in Rwanda? Let's Talk.</h3>
            <p className="text-gray-300 mb-6">Request a quote or contact our Kigali team directly.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/#quote" className="px-8 py-3 rounded-lg font-bold text-sm hover:opacity-90" style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}>
                Request a Quote
              </Link>
              <Link to="/contact" className="px-8 py-3 rounded-lg font-bold text-sm border-2 border-white text-white hover:bg-white/10">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
