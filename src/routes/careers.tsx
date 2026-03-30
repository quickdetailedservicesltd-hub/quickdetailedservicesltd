import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/careers')({
  component: CareersPage,
})

const allJobs = [
  {
    id: 1,
    title: 'Operations Support Officer',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    category: 'Operations',
    desc: 'Support daily operational activities, coordinate field deployments, and ensure service quality across client sites. Work closely with supervisors and clients to maintain QDS standards.',
  },
  {
    id: 2,
    title: 'Cleaning Services Supervisor',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    category: 'Cleaning',
    desc: 'Lead and supervise cleaning teams at commercial and industrial sites. Maintain QDS quality and safety standards, conduct team briefings, and report to operations management.',
  },
  {
    id: 3,
    title: 'HR & Recruitment Assistant',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    category: 'Admin',
    desc: 'Support talent sourcing, candidate screening, documentation, and HR administrative functions for QDS clients. Coordinate interviews and maintain HR records.',
  },
  {
    id: 4,
    title: 'Warehouse Operations Staff',
    location: 'Kigali, Rwanda',
    type: 'Contract',
    category: 'Warehouse',
    desc: 'Handle inventory management, goods receiving, stock control, and warehouse maintenance for client sites. Training provided for qualified candidates.',
  },
  {
    id: 5,
    title: 'Driver / Operational Assistant',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    category: 'Drivers',
    desc: 'Provide reliable transport and operational field support for QDS client deployments. Valid driving license required. Clean record essential.',
  },
  {
    id: 6,
    title: 'Customer Support Representative',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    category: 'Customer Support',
    desc: 'Handle client inquiries, coordinate service requests, and maintain positive client relationships. Strong communication skills in English and Kinyarwanda required.',
  },
  {
    id: 7,
    title: 'Logistics Coordinator',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    category: 'Logistics',
    desc: 'Plan and coordinate logistics operations for client sites. Manage schedules, track deployments, and ensure timely service delivery across assigned accounts.',
  },
  {
    id: 8,
    title: 'Technical Site Support',
    location: 'Kigali, Rwanda',
    type: 'Contract',
    category: 'Technical',
    desc: 'Provide on-site technical support and maintenance services at client facilities. Experience in electrical, plumbing, or general facility maintenance preferred.',
  },
]

const categories = ['All', 'Admin', 'Logistics', 'Cleaning', 'Drivers', 'Operations', 'Warehouse', 'Technical', 'Customer Support']

function CareersPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [applyJob, setApplyJob] = useState<typeof allJobs[0] | null>(null)

  const filtered = allJobs.filter((job) => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) || job.desc.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'All' || job.category === activeCategory
    return matchSearch && matchCat
  })

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Careers at QDS
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Build Your Career with{' '}
            <span style={{ color: '#C9A84C' }}>QDS</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Join Rwanda's growing HR and operational support company. We offer structured roles, professional development,
            and a team committed to excellence.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-10 bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search positions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: '#e2e8f0', focusRingColor: '#C9A84C' }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  backgroundColor: activeCategory === cat ? '#0A1628' : '#F4F6FA',
                  color: activeCategory === cat ? 'white' : '#4a5568',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16" style={{ backgroundColor: '#F4F6FA' }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">No positions match your search. Try a different keyword or category.</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((job) => (
                <div key={job.id} className="bg-white rounded-2xl p-8 shadow-sm card-hover border" style={{ borderColor: '#e2e8f0' }}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ color: '#0A1628' }}>{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {job.location}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(27,58,107,0.1)', color: '#1B3A6B' }}>
                          {job.type}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(201,168,76,0.1)', color: '#C9A84C' }}>
                          {job.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{job.desc}</p>
                  <button
                    onClick={() => setApplyJob(job)}
                    className="w-full py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90"
                    style={{ backgroundColor: '#0A1628', color: 'white' }}
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Application Modal */}
      {applyJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="bg-white rounded-2xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold" style={{ color: '#0A1628' }}>Apply: {applyJob.title}</h2>
                <p className="text-sm text-gray-500">{applyJob.location}</p>
              </div>
              <button onClick={() => setApplyJob(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert('Application submitted! QDS will be in touch.'); setApplyJob(null) }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: '#0A1628' }}>Full Name *</label>
                <input type="text" required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: '#0A1628' }}>Email Address *</label>
                <input type="email" required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: '#0A1628' }}>Phone Number *</label>
                <input type="tel" required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} placeholder="+250 ..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: '#0A1628' }}>Why are you applying? *</label>
                <textarea rows={3} required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none resize-none" style={{ borderColor: '#e2e8f0' }} placeholder="Brief motivation..." />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1" style={{ color: '#0A1628' }}>Upload CV</label>
                <input type="file" accept=".pdf,.doc,.docx" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:cursor-pointer" style={{ '--file-bg': '#0A1628' } as React.CSSProperties} />
                <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX — max 5MB</p>
              </div>
              <button type="submit" className="w-full py-3 rounded-lg font-bold text-sm transition-all hover:opacity-90" style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}>
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
