import { useState } from 'react'
import Footer from '@/components/Footer'

interface ComingSoonRegionProps {
  country: string
  flag: string
  marketStatement: string
}

export function ComingSoonRegion({ country, flag, marketStatement }: ComingSoonRegionProps) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <main className="pt-16">
      <section className="min-h-screen flex items-center justify-center py-24 px-4" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 50%, #1B3A6B 100%)' }}>
        <div className="max-w-2xl w-full text-center">
          <div className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full mb-8" style={{ backgroundColor: 'rgba(217,119,6,0.15)', color: '#fcd34d', border: '1px solid rgba(217,119,6,0.3)' }}>
            QDS Expansion Vision
          </div>

          <div className="text-7xl mb-6">{flag}</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">{country}</h1>

          <div className="inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full mb-8" style={{ backgroundColor: 'rgba(217,119,6,0.2)', color: '#fcd34d', border: '1px solid rgba(217,119,6,0.4)' }}>
            🚧 COMING SOON — Expansion Phase
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
            {marketStatement}
          </p>

          {/* Register Interest Form */}
          <div className="rounded-2xl p-8" style={{ backgroundColor: 'rgba(27,58,107,0.3)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <h2 className="text-xl font-bold text-white mb-2">Register Your Interest</h2>
            <p className="text-gray-400 text-sm mb-6">
              Be among the first to know when QDS launches in {country}. We'll reach out with details about our services and launch timeline.
            </p>

            {submitted ? (
              <div className="rounded-xl p-6 text-center" style={{ backgroundColor: 'rgba(22,163,74,0.15)', border: '1px solid rgba(22,163,74,0.3)' }}>
                <div className="text-3xl mb-2">✅</div>
                <div className="text-green-400 font-bold mb-1">Interest Registered!</div>
                <div className="text-gray-400 text-sm">Thank you. QDS will be in touch when we launch in {country}.</div>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}
                className="space-y-4"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Company Name"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 text-sm"
                  />
                </div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 text-sm"
                />
                <input
                  type="text"
                  value={country}
                  readOnly
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg font-bold text-sm transition-all hover:opacity-90"
                  style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
                >
                  Register My Interest
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
