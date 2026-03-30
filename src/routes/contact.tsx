import { createFileRoute } from '@tanstack/react-router'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  return (
    <main className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 45%, #1B3A6B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <div className="inline-block text-sm font-semibold px-3 py-1 rounded mb-6" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Get in Touch
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Contact <span style={{ color: '#C9A84C' }}>QDS</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Ready to talk? Our team is available to discuss your HR, outsourcing, or operational support needs.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-extrabold mb-8 gold-underline" style={{ color: '#0A1628' }}>
                Reach Out to Us
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: '📍',
                    title: 'Our Location',
                    lines: ['Kigali, Rwanda'],
                  },
                  {
                    icon: '📞',
                    title: 'Phone Numbers',
                    lines: ['+250 739 701 623', '+250 788 577 719'],
                  },
                  {
                    icon: '✉️',
                    title: 'Email',
                    lines: ['quickdetailedservicesltd@gmail.com'],
                  },
                  {
                    icon: '📱',
                    title: 'WhatsApp',
                    lines: ['+250 739 701 623'],
                    whatsapp: true,
                  },
                  {
                    icon: '📸',
                    title: 'Instagram',
                    lines: ['@qdsltd'],
                    instagram: true,
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-xl" style={{ backgroundColor: '#F4F6FA' }}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold mb-1" style={{ color: '#0A1628' }}>{item.title}</div>
                      {item.lines.map((line) =>
                        item.whatsapp ? (
                          <a key={line} href={`https://wa.me/${line.replace(/\s+/g, '').replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="block text-green-600 hover:text-green-700 text-sm">{line}</a>
                        ) : item.instagram ? (
                          <a key={line} href="https://www.instagram.com/qdsltd/" target="_blank" rel="noopener noreferrer" className="block text-sm hover:opacity-80" style={{ color: '#C9A84C' }}>{line}</a>
                        ) : (
                          <div key={line} className="text-gray-500 text-sm">{line}</div>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-2xl p-6" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1B3A6B 100%)' }}>
                <h3 className="text-white font-bold mb-2">Business Hours</h3>
                <div className="text-gray-300 text-sm space-y-1">
                  <div className="flex justify-between"><span>Monday – Friday</span><span>8:00 AM – 5:00 PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span>9:00 AM – 1:00 PM</span></div>
                  <div className="flex justify-between text-gray-500"><span>Sunday</span><span>Closed</span></div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-extrabold mb-8 gold-underline" style={{ color: '#0A1628' }}>
                Send Us a Message
              </h2>
              <form onSubmit={(e) => { e.preventDefault(); alert('Message sent! We\'ll get back to you shortly.') }} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#0A1628' }}>Full Name *</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#0A1628' }}>Company</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#0A1628' }}>Email Address *</label>
                  <input type="email" required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#0A1628' }}>Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none" style={{ borderColor: '#e2e8f0' }} placeholder="+250 ..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#0A1628' }}>Subject *</label>
                  <select required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none bg-white" style={{ borderColor: '#e2e8f0' }}>
                    <option value="">Select topic</option>
                    <option>Recruitment Inquiry</option>
                    <option>Staff Outsourcing</option>
                    <option>HR Consultancy</option>
                    <option>Payroll Management</option>
                    <option>Cleaning Services</option>
                    <option>Training Services</option>
                    <option>General Inquiry</option>
                    <option>Partnership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#0A1628' }}>Message *</label>
                  <textarea rows={5} required className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none resize-none" style={{ borderColor: '#e2e8f0' }} placeholder="Tell us about your needs..." />
                </div>
                <button type="submit" className="w-full py-4 rounded-lg font-bold text-sm transition-all hover:opacity-90" style={{ backgroundColor: '#0A1628', color: 'white' }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
