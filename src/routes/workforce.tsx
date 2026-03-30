import { createFileRoute, Link } from '@tanstack/react-router'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/workforce')({
  component: WorkforcePage,
})

function WorkforcePage() {
  return (
    <main className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Workforce Outsourcing
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Structured Workforce Deployment{' '}
            <span style={{ color: '#C9A84C' }}>Built for Accountability</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
            QDS provides structured deployment of personnel under defined supervision systems to ensure accountability
            and performance consistency across all client engagements.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              { icon: '🏗️', title: 'Defined Supervision Systems', desc: 'Every deployed team operates under a structured supervision framework with clear reporting lines, daily check-ins, and escalation protocols.' },
              { icon: '📊', title: 'Performance Tracking', desc: 'Regular performance assessments, attendance tracking, and KPI reporting keep your workforce deployment accountable and measurable.' },
              { icon: '📋', title: 'Contract Flexibility', desc: 'Short-term, medium-term, and long-term deployment options tailored to your project cycles and operational requirements.' },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl p-8 shadow-sm card-hover border" style={{ borderColor: '#e2e8f0' }}>
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-lg mb-3" style={{ color: '#0A1628' }}>{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl p-10 md:p-16 mb-16" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-8 text-center">
              Workforce Categories We Deploy
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { n: '01', label: 'Skilled Personnel' },
                { n: '02', label: 'Semi-Skilled Labor' },
                { n: '03', label: 'General Support Staff' },
                { n: '04', label: 'Administrative Personnel' },
                { n: '05', label: 'Warehouse & Logistics Staff' },
                { n: '06', label: 'Drivers & Operational Assistants' },
                { n: '07', label: 'Site Operators / Cleaning Services' },
                { n: '08', label: 'Construction Support Teams' },
              ].map((c) => (
                <div key={c.n} className="rounded-xl p-5 text-center" style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(201,168,76,0.15)' }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 text-xs font-bold" style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}>{c.n}</div>
                  <div className="text-white text-sm font-medium leading-tight">{c.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-extrabold mb-4" style={{ color: '#0A1628' }}>Ready to Deploy?</h3>
            <p className="text-gray-500 mb-8 max-w-xl mx-auto">
              Tell us your workforce requirements and QDS will design a structured deployment solution for your operation.
            </p>
            <Link
              to="/#quote"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg font-bold text-base transition-all hover:opacity-90"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
            >
              Request Workforce Solution
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
