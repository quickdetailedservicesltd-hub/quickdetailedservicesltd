import { createFileRoute, Link } from '@tanstack/react-router'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="pt-16">
      <HeroSection />
      <WhoWeAreSection />
      <ServicesSection />
      <WorkforceDeploymentSection />
      <WhyChooseSection />
      <IndustriesSection />
      <HowWeWorkSection />
      <RegionalVisionSection />
      <CareersPreviewSection />
      <ClientPortalSection />
      <QuoteFormSection />
      <ContactStripSection />
      <Footer />
    </main>
  )
}

/* ─── HERO ─────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)',
      }}
    >
      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: '#C9A84C' }} />
        <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full opacity-5" style={{ backgroundColor: '#1B3A6B' }} />
        <div className="absolute bottom-20 right-1/4 w-48 h-48 rounded-full opacity-10" style={{ backgroundColor: '#C9A84C' }} />
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-24 w-full">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Rwanda-Based · Est. in Kigali
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Professional Outsourcing &{' '}
            <span style={{ color: '#C9A84C' }}>Operational Support</span>{' '}
            Solutions in Rwanda
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl leading-relaxed">
            QDS helps businesses streamline operations, outsource workforce, strengthen HR systems, manage payroll,
            and maintain service quality — with a team built for African business realities.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <Link
              to="/#quote"
              className="px-8 py-4 rounded-lg font-bold text-base transition-all hover:opacity-90 shadow-lg"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
            >
              Request a Quote
            </Link>
            <Link
              to="/#services"
              className="px-8 py-4 rounded-lg font-semibold text-base border-2 border-white text-white hover:bg-white/10 transition-all"
            >
              Explore Services
            </Link>
            <Link
              to="/client-login"
              className="px-8 py-4 rounded-lg font-semibold text-base text-gray-400 hover:text-white transition-colors"
            >
              Client Login →
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4">
            {['Rwanda-Based', 'Pan-African Vision', 'HR & Operations Under One Roof', 'Certified Professionals'].map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                <svg className="w-4 h-4" style={{ color: '#C9A84C' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,60 C360,0 1080,60 1440,20 L1440,60 Z" fill="#F4F6FA" />
        </svg>
      </div>
    </section>
  )
}

/* ─── WHO WE ARE ────────────────────────────────────── */
function WhoWeAreSection() {
  const stats = [
    { value: '6', label: 'Core Services' },
    { value: '9+', label: 'Industries Served' },
    { value: 'Kigali', label: 'Rwanda HQ' },
    { value: '5', label: 'Expansion Countries' },
  ]

  return (
    <section className="py-24" style={{ backgroundColor: '#F4F6FA' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
              Who We Are
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight gold-underline" style={{ color: '#0A1628' }}>
              Rwanda's Trusted HR &amp; Outsourcing Partner
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Quick Detailed Services Ltd (QDS) is a Rwanda-based professional HR and operational support company founded
              to provide reliable workforce solutions to businesses across sectors. We combine deep local market knowledge
              with structured, accountable service delivery.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              From recruitment and staff outsourcing to payroll management, HR consultancy, training, and cleaning services,
              QDS delivers end-to-end operational support that allows businesses to focus on what they do best.
            </p>

            <div className="space-y-4">
              {[
                { title: 'Our Mission', desc: 'To be Rwanda\'s most trusted HR and outsourcing partner, delivering structured workforce solutions that enable businesses to scale with confidence.' },
                { title: 'Our Vision', desc: 'Building a pan-African HR and operational support group, starting in Rwanda and expanding across East and Central Africa.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-1 rounded-full shrink-0 mt-1" style={{ backgroundColor: '#C9A84C', minHeight: '40px' }} />
                  <div>
                    <div className="font-bold mb-1" style={{ color: '#0A1628' }}>{item.title}</div>
                    <div className="text-gray-600 text-sm leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {['Integrity', 'Professionalism', 'Reliability', 'Accountability'].map((v) => (
                <span key={v} className="px-4 py-2 rounded-full text-sm font-semibold" style={{ backgroundColor: '#1B3A6B', color: 'white' }}>{v}</span>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-8 text-center shadow-md card-hover"
                style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}
              >
                <div className="text-4xl font-extrabold mb-2" style={{ color: '#C9A84C' }}>{s.value}</div>
                <div className="text-gray-300 text-sm font-medium">{s.label}</div>
              </div>
            ))}

            {/* Extra info card */}
            <div className="col-span-2 rounded-2xl p-6 border-2" style={{ borderColor: '#C9A84C', backgroundColor: 'white' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0A1628' }}>
                  <svg className="w-5 h-5" style={{ color: '#C9A84C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                  </svg>
                </div>
                <div className="font-bold" style={{ color: '#0A1628' }}>Pan-African Expansion Vision</div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Headquartered in Kigali with plans to expand services into Kenya, Burundi, Congo, and Tanzania — bringing
                structured HR and operational support to East &amp; Central Africa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── SERVICES ──────────────────────────────────────── */
const serviceCards = [
  {
    icon: '👥',
    title: 'Recruitment',
    desc: 'End-to-end talent sourcing, screening, shortlisting, and placement across sectors. We connect businesses with the right people, fast.',
    features: ['Talent Sourcing', 'Candidate Screening', 'Shortlisting & Interviews', 'Placement Support'],
  },
  {
    icon: '🎓',
    title: 'Staff Training',
    desc: 'Pre-deployment orientation, workplace readiness programs, safety awareness, and skills development for operational excellence.',
    features: ['Pre-Deployment Training', 'Workplace Readiness', 'Safety Awareness', 'Skills Development'],
  },
  {
    icon: '🏢',
    title: 'Staff Outsourcing',
    desc: 'Structured deployment of personnel under defined supervision systems, ensuring accountability and performance consistency.',
    features: ['Workforce Deployment', 'Supervision Systems', 'Performance Tracking', 'Contract Management'],
  },
  {
    icon: '🧹',
    title: 'Cleaning Services',
    desc: 'Professional office, commercial, industrial, and site cleaning with trained, uniformed teams and quality assurance protocols.',
    features: ['Office Cleaning', 'Commercial Facilities', 'Industrial Sites', 'Trained Cleaning Teams'],
  },
  {
    icon: '📋',
    title: 'HR Consultancy',
    desc: 'Strategic HR advisory, staffing structure design, HR process improvement, and workforce planning for growing organizations.',
    features: ['HR Advisory', 'Staffing Structure', 'Process Improvement', 'Workforce Planning'],
  },
  {
    icon: '💼',
    title: 'Payroll Management',
    desc: 'Accurate payroll processing, attendance coordination, statutory compliance, and HR documentation management.',
    features: ['Payroll Processing', 'Attendance Coordination', 'Compliance Management', 'HR Documentation'],
  },
]

function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Comprehensive HR &amp; Operational Solutions
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed mt-6">
            From workforce recruitment to daily operational support, QDS delivers six integrated service lines built
            for Rwandan and East African business realities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl overflow-hidden shadow-md card-hover group"
            >
              <div className="p-8" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{card.desc}</p>
              </div>
              <div className="p-6 bg-white border-t-4" style={{ borderTopColor: '#C9A84C' }}>
                <div className="space-y-2">
                  {card.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 shrink-0" style={{ color: '#C9A84C' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── WORKFORCE DEPLOYMENT ──────────────────────────── */
const deploymentCategories = [
  'Skilled Personnel',
  'Semi-Skilled Labor',
  'General Support Staff',
  'Administrative Personnel',
  'Warehouse & Logistics Staff',
  'Drivers & Operational Assistants',
  'Site Operators / Cleaning Services',
  'Construction Support Teams',
]

function WorkforceDeploymentSection() {
  return (
    <section className="py-24" style={{ backgroundColor: '#0A1628' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Workforce Deployment
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
            Structured Workforce Deployment{' '}
            <span style={{ color: '#C9A84C' }}>Built for Accountability</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-lg">
            QDS provides structured deployment of personnel under defined supervision systems to ensure accountability
            and performance consistency.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {deploymentCategories.map((cat, i) => (
            <div
              key={cat}
              className="rounded-xl p-6 text-center card-hover"
              style={{ backgroundColor: 'rgba(27,58,107,0.4)', border: '1px solid rgba(201,168,76,0.2)' }}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-sm" style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="text-white text-sm font-medium leading-tight">{cat}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-8 md:p-12 text-center" style={{ backgroundColor: 'rgba(27,58,107,0.3)', border: '1px solid rgba(201,168,76,0.3)' }}>
          <h3 className="text-xl font-bold text-white mb-4">Ready to Deploy Workforce for Your Business?</h3>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Tell us your staffing needs and we'll match the right personnel with structured deployment systems tailored to your operations.
          </p>
          <Link
            to="/#quote"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold transition-all hover:opacity-90"
            style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
          >
            Get Workforce Solution
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── WHY CHOOSE QDS ────────────────────────────────── */
const whyFeatures = [
  { icon: '🏗️', title: 'Structured Supervision Systems', desc: 'Every deployment comes with defined supervision frameworks ensuring quality and accountability at all levels.' },
  { icon: '📅', title: 'Flexible Contract Terms', desc: 'Short-term and long-term contract options designed to match your operational cycle and budget.' },
  { icon: '🗺️', title: 'Local Rwanda Market Expertise', desc: 'Deep understanding of the Rwandan labor market, regulations, and business culture.' },
  { icon: '🔗', title: 'HR & Operations Under One Roof', desc: 'Full HR and operational support from a single trusted partner — reducing complexity and cost.' },
  { icon: '✅', title: 'Compliance-Minded Workflows', desc: 'Built-in compliance checks across all service lines, from payroll to HR documentation.' },
  { icon: '📈', title: 'Scalable Regional Systems', desc: 'Service frameworks designed to scale as your business grows across Rwanda and East Africa.' },
]

function WhyChooseSection() {
  return (
    <section className="py-24" style={{ backgroundColor: '#F4F6FA' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Why Choose QDS
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Built for the Way Africa Does Business
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyFeatures.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-8 shadow-sm card-hover border" style={{ borderColor: '#e2e8f0' }}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold mb-3" style={{ color: '#0A1628' }}>{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── INDUSTRIES ────────────────────────────────────── */
const industries = [
  { icon: '🚚', name: 'Logistics', desc: 'Drivers, warehouse staff, and operational support for logistics operations.' },
  { icon: '📦', name: 'Warehousing', desc: 'Skilled warehouse personnel with inventory management capabilities.' },
  { icon: '🏗️', name: 'Construction', desc: 'Site support teams, cleaning crews, and administrative personnel.' },
  { icon: '🛍️', name: 'Retail', desc: 'Customer-facing staff, stockroom teams, and store support workers.' },
  { icon: '🏭', name: 'Manufacturing', desc: 'Production support staff, quality checkers, and facility cleaners.' },
  { icon: '🏨', name: 'Hospitality', desc: 'Housekeeping, service staff, and operational support for hospitality.' },
  { icon: '🏢', name: 'Corporate Offices', desc: 'Administrative staff, receptionists, and office maintenance teams.' },
  { icon: '🌍', name: 'NGOs & Projects', desc: 'Project support staff, field teams, and administrative personnel.' },
  { icon: '⚙️', name: 'Industrial Sites', desc: 'Cleaning crews, safety support staff, and general site laborers.' },
]

function IndustriesSection() {
  return (
    <section id="industries" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Industries We Serve
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Cross-Sector Expertise
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className="rounded-xl p-6 text-center card-hover group"
              style={{ backgroundColor: '#F4F6FA', border: '2px solid transparent' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#C9A84C')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
            >
              <div className="text-3xl mb-3">{ind.icon}</div>
              <div className="font-bold text-sm mb-2" style={{ color: '#0A1628' }}>{ind.name}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{ind.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── HOW WE WORK ───────────────────────────────────── */
const steps = [
  {
    step: '01',
    title: 'Needs Assessment',
    desc: 'We understand your client requirements, workforce needs, site conditions, and service specifications before recommending any solution.',
    icon: '🔍',
  },
  {
    step: '02',
    title: 'Candidate Sourcing & Workforce Planning',
    desc: 'Our team sources, vets, and plans the deployment of qualified personnel aligned with your specific operational requirements.',
    icon: '📋',
  },
  {
    step: '03',
    title: 'Deployment & Supervision',
    desc: 'Structured onboarding, supervised field deployment, and defined reporting lines ensure quality and performance from day one.',
    icon: '🚀',
  },
  {
    step: '04',
    title: 'Reporting & Ongoing Support',
    desc: 'Continuous performance tracking, regular reporting, contract management, and responsive account support throughout the engagement.',
    icon: '📊',
  },
]

function HowWeWorkSection() {
  return (
    <section className="py-24" style={{ backgroundColor: '#F4F6FA' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            How We Work
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Our 4-Step Engagement Process
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 z-0" style={{ backgroundColor: '#C9A84C', opacity: 0.3 }} />
              )}
              <div className="bg-white rounded-2xl p-8 shadow-sm card-hover relative z-10">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-lg mb-6" style={{ backgroundColor: '#0A1628', color: '#C9A84C' }}>
                  {s.step}
                </div>
                <div className="text-2xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-base mb-3" style={{ color: '#0A1628' }}>{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── REGIONAL VISION ───────────────────────────────── */
const regionsList = [
  { name: 'Rwanda', status: 'active', label: 'ACTIVE', color: '#16a34a', href: '/regions/rwanda' },
  { name: 'Kenya', status: 'coming', label: 'COMING SOON', color: '#d97706', href: '/regions/kenya' },
  { name: 'Burundi', status: 'coming', label: 'COMING SOON', color: '#d97706', href: '/regions/burundi' },
  { name: 'Congo', status: 'coming', label: 'COMING SOON', color: '#d97706', href: '/regions/congo' },
  { name: 'Tanzania', status: 'coming', label: 'COMING SOON', color: '#d97706', href: '/regions/tanzania' },
]

function RegionalVisionSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Regional Vision
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Starting in Rwanda. Building for Africa.
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto mt-6 leading-relaxed">
            QDS is proudly headquartered in Kigali, Rwanda, where we currently deliver our full range of HR and operational
            support services. Our long-term vision is to establish a trusted regional presence across East and Central Africa —
            bringing the same structured, professional, and accountable service model to Kenya, Burundi, Congo, and Tanzania.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-4 mb-12">
          {regionsList.map((r) => (
            <Link
              key={r.name}
              to={r.href as '/'}
              className="rounded-2xl p-6 text-center card-hover transition-all"
              style={{
                background: r.status === 'active'
                  ? 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)'
                  : '#F4F6FA',
                border: `2px solid ${r.status === 'active' ? '#C9A84C' : '#e2e8f0'}`,
              }}
            >
              <div
                className="w-3 h-3 rounded-full mx-auto mb-3"
                style={{ backgroundColor: r.color, boxShadow: `0 0 8px ${r.color}` }}
              />
              <div className={`font-bold text-lg mb-2 ${r.status === 'active' ? 'text-white' : 'text-gray-700'}`}>
                {r.name}
              </div>
              <div
                className="text-xs font-semibold px-2 py-1 rounded-full inline-block"
                style={{ backgroundColor: r.status === 'active' ? 'rgba(22,163,74,0.2)' : 'rgba(217,119,6,0.15)', color: r.color }}
              >
                {r.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CAREERS PREVIEW ───────────────────────────────── */
const sampleJobs = [
  {
    title: 'Operations Support Officer',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    desc: 'Support daily operational activities, coordinate field deployments, and ensure service quality across client sites.',
  },
  {
    title: 'Cleaning Services Supervisor',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    desc: 'Lead and supervise cleaning teams at commercial and industrial sites, maintaining QDS quality and safety standards.',
  },
  {
    title: 'HR & Recruitment Assistant',
    location: 'Kigali, Rwanda',
    type: 'Full-time',
    desc: 'Support talent sourcing, candidate screening, documentation, and HR administrative functions for QDS clients.',
  },
]

function CareersPreviewSection() {
  return (
    <section className="py-24" style={{ backgroundColor: '#F4F6FA' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Careers
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Join the QDS Team
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mt-6">
            We're building Rwanda's most trusted operational support company. Come grow with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {sampleJobs.map((job) => (
            <div key={job.title} className="bg-white rounded-2xl p-8 shadow-sm card-hover border" style={{ borderColor: '#e2e8f0' }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-base mb-1" style={{ color: '#0A1628' }}>{job.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {job.location}
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: 'rgba(27,58,107,0.1)', color: '#1B3A6B' }}>
                  {job.type}
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{job.desc}</p>
              <Link
                to="/careers"
                className="block text-center py-2.5 rounded-lg font-semibold text-sm transition-all hover:opacity-90"
                style={{ backgroundColor: '#0A1628', color: 'white' }}
              >
                Apply Now
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold border-2 transition-all hover:bg-[#0A1628] hover:text-white"
            style={{ borderColor: '#0A1628', color: '#0A1628' }}
          >
            View All Opportunities →
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── CLIENT PORTAL ─────────────────────────────────── */
const portalFeatures = [
  'Service Request Management',
  'Workforce Deployment Overview',
  'Performance Reports',
  'Invoice & Payroll Summaries',
  'Support Ticket System',
  'Contract & Compliance Updates',
]

function ClientPortalSection() {
  return (
    <section className="py-24" style={{ backgroundColor: '#0A1628' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
              Client Portal
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
              Your Dedicated <span style={{ color: '#C9A84C' }}>Client Portal</span>
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              QDS clients get access to a dedicated portal for managing service requests, tracking workforce deployments,
              reviewing performance reports, and communicating with your account team.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {portalFeatures.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                  <svg className="w-4 h-4 shrink-0" style={{ color: '#C9A84C' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {f}
                </div>
              ))}
            </div>
            <Link
              to="/client-login"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold transition-all hover:opacity-90"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Client Login
            </Link>
            <p className="text-gray-500 text-xs mt-3">Secure access for QDS clients. Portal features being activated in phases.</p>
          </div>

          {/* Dashboard mockup */}
          <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(27,58,107,0.3)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-gray-400 text-xs ml-2">QDS Client Dashboard</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Active Staff Deployed', value: '—', icon: '👥' },
                { label: 'Open Service Requests', value: '—', icon: '📋' },
                { label: 'Pending Reports', value: '—', icon: '📊' },
                { label: 'Support Tickets', value: '—', icon: '🎫' },
              ].map((m) => (
                <div key={m.label} className="rounded-xl p-4" style={{ backgroundColor: 'rgba(10,22,40,0.5)' }}>
                  <div className="text-xl mb-2">{m.icon}</div>
                  <div className="text-2xl font-bold text-white mb-1">{m.value}</div>
                  <div className="text-xs text-gray-400">{m.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl p-4 text-center" style={{ backgroundColor: 'rgba(201,168,76,0.1)', border: '1px dashed rgba(201,168,76,0.3)' }}>
              <p className="text-sm" style={{ color: '#C9A84C' }}>Login to access your live dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── QUOTE FORM ────────────────────────────────────── */
function QuoteFormSection() {
  return (
    <section id="quote" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Get Started
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 gold-underline-center" style={{ color: '#0A1628' }}>
            Request a Quote
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mt-6">
            Tell us about your business needs and our team will get back to you with a tailored proposal.
          </p>
        </div>

        <form
          className="rounded-2xl p-8 md:p-12 shadow-xl"
          style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Company Name *</label>
              <input type="text" required className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400" placeholder="Your company name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Contact Person Name *</label>
              <input type="text" required className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Email Address *</label>
              <input type="email" required className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400" placeholder="you@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Phone Number</label>
              <input type="tel" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400" placeholder="+250 ..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Service Needed *</label>
              <select required className="w-full px-4 py-3 rounded-lg bg-[#1B3A6B] border border-white/20 text-white focus:outline-none focus:border-yellow-400">
                <option value="">Select a service</option>
                <option>Recruitment</option>
                <option>Staff Outsourcing</option>
                <option>Training</option>
                <option>Cleaning Services</option>
                <option>HR Consultancy</option>
                <option>Payroll Management</option>
                <option>Multiple Services</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Number of Staff Required</label>
              <input type="number" min="1" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400" placeholder="e.g. 10" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Country *</label>
              <select required className="w-full px-4 py-3 rounded-lg bg-[#1B3A6B] border border-white/20 text-white focus:outline-none focus:border-yellow-400">
                <option value="">Select country</option>
                <option>Rwanda</option>
                <option>Kenya</option>
                <option>Burundi</option>
                <option>Congo</option>
                <option>Tanzania</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Location / City</label>
              <input type="text" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400" placeholder="e.g. Kigali" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-200 mb-2">Contract Duration</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Short-term', sub: '< 3 months', value: 'short' },
                  { label: 'Medium-term', sub: '3–12 months', value: 'medium' },
                  { label: 'Long-term', sub: '12+ months', value: 'long' },
                ].map((d) => (
                  <label key={d.value} className="flex items-center gap-3 p-3 rounded-lg border border-white/20 cursor-pointer hover:border-yellow-400 transition-colors">
                    <input type="radio" name="duration" value={d.value} className="accent-yellow-400" />
                    <div>
                      <div className="text-white text-sm font-medium">{d.label}</div>
                      <div className="text-gray-400 text-xs">{d.sub}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-200 mb-2">Additional Requirements</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 resize-none" placeholder="Describe any specific requirements, site details, or questions..." />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-lg font-bold text-base transition-all hover:opacity-90"
            style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </section>
  )
}

/* ─── CONTACT STRIP ─────────────────────────────────── */
function ContactStripSection() {
  return (
    <section className="py-16" style={{ backgroundColor: '#0A1628' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.2)' }}>
              <svg className="w-6 h-6" style={{ color: '#C9A84C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="text-gray-400 text-xs mb-1">Call Us</div>
            <div className="text-white text-sm font-medium">+250 739 701 623</div>
            <div className="text-white text-sm">+250 788 577 719</div>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.2)' }}>
              <svg className="w-6 h-6" style={{ color: '#C9A84C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-gray-400 text-xs mb-1">Email</div>
            <div className="text-white text-sm">quickdetailedservicesltd</div>
            <div className="text-white text-sm">@gmail.com</div>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.2)' }}>
              <svg className="w-6 h-6" style={{ color: '#C9A84C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <div className="text-gray-400 text-xs mb-1">Location</div>
            <div className="text-white text-sm font-medium">Kigali, Rwanda</div>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(37,211,102,0.2)' }}>
              <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div className="text-gray-400 text-xs mb-1">WhatsApp</div>
            <a
              href="https://wa.me/250739701623"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 text-sm font-medium hover:text-green-300 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <a
            href="https://www.instagram.com/qdsltd/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @qdsltd on Instagram
          </a>
          <Link
            to="/#quote"
            className="px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90"
            style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
          >
            Request a Quote Today
          </Link>
        </div>
      </div>
    </section>
  )
}
