import { createFileRoute } from '@tanstack/react-router'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/industries')({
  component: IndustriesPage,
})

const industries = [
  {
    icon: '🚚',
    name: 'Logistics',
    desc: 'QDS supports logistics operations with trained drivers, warehouse personnel, and field operations staff. Our teams understand the pace and demands of logistics environments.',
    roles: ['Delivery Drivers', 'Dispatch Coordinators', 'Warehouse Handlers', 'Fleet Support Staff'],
  },
  {
    icon: '📦',
    name: 'Warehousing',
    desc: 'Skilled warehouse personnel with inventory management capabilities, physical handling expertise, and compliance awareness for storage and distribution operations.',
    roles: ['Stock Controllers', 'Forklift Operators', 'Receiving Clerks', 'Inventory Assistants'],
  },
  {
    icon: '🏗️',
    name: 'Construction',
    desc: 'Site support teams, administrative personnel, and cleaning crews for active construction projects. QDS ensures your site has the workforce to run efficiently.',
    roles: ['Site Laborers', 'Safety Assistants', 'Site Cleaners', 'Administrative Support'],
  },
  {
    icon: '🛍️',
    name: 'Retail',
    desc: 'Customer-facing staff, stockroom teams, and store support workers trained in product handling, customer service standards, and retail operations.',
    roles: ['Sales Assistants', 'Cashiers', 'Stockroom Staff', 'Store Supervisors'],
  },
  {
    icon: '🏭',
    name: 'Manufacturing',
    desc: 'Production support staff, quality checkers, and facility cleaning crews for manufacturing plants and production facilities across Rwanda.',
    roles: ['Production Assistants', 'Quality Support', 'Line Workers', 'Facility Cleaners'],
  },
  {
    icon: '🏨',
    name: 'Hospitality',
    desc: 'Housekeeping, service staff, and operational support for hotels, lodges, restaurants, and event venues. Trained for hospitality standards and guest experience.',
    roles: ['Housekeeping Staff', 'Food Service Assistants', 'Event Support', 'Reception Support'],
  },
  {
    icon: '🏢',
    name: 'Corporate Offices',
    desc: 'Administrative staff, receptionists, office maintenance teams, and facility cleaners for corporate environments. Professional, presentable, and reliable.',
    roles: ['Receptionists', 'Office Assistants', 'Cleaning Staff', 'Administrative Support'],
  },
  {
    icon: '🌍',
    name: 'NGOs & Projects',
    desc: 'Project support staff, field teams, and administrative personnel for NGOs, development organizations, and large-scale project implementations.',
    roles: ['Field Officers', 'Project Assistants', 'Data Enumerators', 'Admin Support'],
  },
  {
    icon: '⚙️',
    name: 'Industrial Sites',
    desc: 'Industrial cleaning crews, safety support staff, and general site laborers for industrial facilities, plants, and operational sites requiring specialized support.',
    roles: ['Industrial Cleaners', 'Safety Support', 'General Laborers', 'Site Assistants'],
  },
]

function IndustriesPage() {
  return (
    <main className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Industries We Serve
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Cross-Sector <span style={{ color: '#C9A84C' }}>Expertise</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            QDS delivers HR and operational support across a broad range of industries — with tailored approaches for each sector's unique workforce needs.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div key={ind.name} className="rounded-2xl overflow-hidden shadow-sm card-hover border" style={{ borderColor: '#e2e8f0' }}>
                <div className="p-8" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
                  <div className="text-4xl mb-3">{ind.icon}</div>
                  <h3 className="text-xl font-bold text-white">{ind.name}</h3>
                </div>
                <div className="p-6 bg-white">
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{ind.desc}</p>
                  <div className="space-y-1.5">
                    {ind.roles.map((r) => (
                      <div key={r} className="flex items-center gap-2 text-sm text-gray-500">
                        <span style={{ color: '#C9A84C' }}>→</span>
                        {r}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
