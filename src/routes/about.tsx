import { createFileRoute } from '@tanstack/react-router'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="py-24" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            About QDS
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Rwanda's Trusted HR &amp;{' '}
            <span style={{ color: '#C9A84C' }}>Outsourcing Partner</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Quick Detailed Services Ltd (QDS) was founded with a clear purpose: to provide reliable, structured, and
            accountable workforce solutions to businesses operating across Rwanda and East Africa.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
                Our Story
              </div>
              <h2 className="text-3xl font-extrabold mb-6 gold-underline" style={{ color: '#0A1628' }}>
                Built for African Business Realities
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Quick Detailed Services Ltd was established in Kigali, Rwanda, as a professional HR and operational support
                  company. Our founders recognized a critical gap: businesses across Rwanda needed reliable workforce partners
                  who understood the local market and could deliver structured, accountable service.
                </p>
                <p>
                  Today, QDS delivers six integrated service lines — from talent recruitment and staff outsourcing to payroll
                  management, HR consultancy, professional training, and cleaning services. Every service is built around
                  structured systems, clear supervision frameworks, and a commitment to performance consistency.
                </p>
                <p>
                  Our long-term vision extends beyond Rwanda's borders. We are building a pan-African HR and operational
                  support group, with expansion plans into Kenya, Burundi, Congo, and Tanzania.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-10 text-center" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
              <div className="text-6xl font-extrabold mb-2" style={{ color: '#C9A84C' }}>QDS</div>
              <div className="text-white text-xl font-bold mb-4">Quick Detailed Services Ltd</div>
              <div className="text-gray-300 text-sm">Kigali, Rwanda</div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { v: '6', l: 'Core Services' },
                  { v: '9+', l: 'Industries' },
                  { v: '5', l: 'Target Countries' },
                  { v: '100%', l: 'Rwanda-Based' },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl p-4" style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}>
                    <div className="text-2xl font-extrabold mb-1" style={{ color: '#C9A84C' }}>{s.v}</div>
                    <div className="text-gray-400 text-xs">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-24" style={{ backgroundColor: '#F4F6FA' }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold gold-underline-center" style={{ color: '#0A1628' }}>
              Our Foundation
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Our Mission',
                icon: '🎯',
                desc: 'To be Rwanda\'s most trusted HR and outsourcing partner, delivering structured workforce solutions that enable businesses to scale with confidence.',
              },
              {
                title: 'Our Vision',
                icon: '🌍',
                desc: 'Building a pan-African HR and operational support group, starting in Rwanda and expanding across East and Central Africa with the same professional, accountable service model.',
              },
              {
                title: 'Our Values',
                icon: '⭐',
                isList: true,
                values: ['Integrity — we do what we say', 'Professionalism — in every interaction', 'Reliability — consistent service delivery', 'Accountability — measurable outcomes'],
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl overflow-hidden shadow-md card-hover">
                <div className="p-2" style={{ backgroundColor: '#C9A84C' }} />
                <div className="p-8 bg-white">
                  <div className="text-3xl mb-4">{card.icon}</div>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#0A1628' }}>{card.title}</h3>
                  {card.isList ? (
                    <ul className="space-y-2">
                      {card.values!.map((v) => (
                        <li key={v} className="text-gray-600 text-sm flex items-start gap-2">
                          <span style={{ color: '#C9A84C' }}>✓</span>
                          {v}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rwanda Roots */}
      <section className="py-24" style={{ backgroundColor: '#0A1628' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Our Roots
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
            Currently Serving Rwanda.{' '}
            <span style={{ color: '#C9A84C' }}>Building for Africa.</span>
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg mb-8">
            QDS is proudly headquartered in Kigali, Rwanda. We are deeply connected to the Rwandan market — its labor
            landscape, its regulatory environment, and its culture of excellence and innovation. This local grounding
            is what makes QDS different: we don't operate from a distance. We are here, on the ground, building real
            relationships with businesses and workers alike.
          </p>
          <p className="text-gray-400 leading-relaxed">
            As we grow, we carry these same values into every market we enter — bringing structured, accountable,
            and professional HR and operational support to businesses across East and Central Africa.
          </p>
        </div>
      </section>

      {/* Team Placeholder */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
              Leadership
            </div>
            <h2 className="text-3xl font-extrabold gold-underline-center" style={{ color: '#0A1628' }}>
              The QDS Team
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { role: 'Chief Executive Officer', dept: 'Leadership' },
              { role: 'Head of HR Operations', dept: 'Human Resources' },
              { role: 'Head of Business Development', dept: 'Growth' },
            ].map((member) => (
              <div key={member.role} className="rounded-2xl overflow-hidden shadow-sm card-hover border" style={{ borderColor: '#e2e8f0' }}>
                <div className="h-48 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl" style={{ backgroundColor: 'rgba(201,168,76,0.2)', border: '2px solid rgba(201,168,76,0.4)' }}>
                    👤
                  </div>
                </div>
                <div className="p-6 text-center">
                  <div className="font-bold mb-1" style={{ color: '#0A1628' }}>{member.role}</div>
                  <div className="text-sm" style={{ color: '#C9A84C' }}>{member.dept}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Trust QDS */}
      <section className="py-24" style={{ backgroundColor: '#F4F6FA' }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold gold-underline-center" style={{ color: '#0A1628' }}>
              Why Clients Trust QDS
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏗️', title: 'Structured Systems', desc: 'Every service is delivered through documented, supervised processes — not ad-hoc arrangements.' },
              { icon: '📍', title: 'Local Presence', desc: 'We are based in Kigali and understand Rwandan business culture, labor law, and market dynamics.' },
              { icon: '🔗', title: 'Integrated Services', desc: 'One partner for HR, outsourcing, payroll, training, and cleaning — reducing vendor complexity.' },
              { icon: '✅', title: 'Accountability Focus', desc: 'Performance tracking, regular reporting, and clear KPIs are standard across all engagements.' },
              { icon: '📈', title: 'Scalable Solutions', desc: 'Our frameworks scale with your business — from small teams to large multi-site operations.' },
            ].map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-8 shadow-sm card-hover">
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className="font-bold mb-3" style={{ color: '#0A1628' }}>{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
