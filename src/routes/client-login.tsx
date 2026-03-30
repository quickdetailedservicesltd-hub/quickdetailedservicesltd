import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/client-login')({
  component: ClientLoginPage,
})

function ClientLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-24" style={{ background: 'linear-gradient(135deg, #060e1a 0%, #0A1628 50%, #1B3A6B 100%)' }}>
      {/* Decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: '#C9A84C' }} />
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full opacity-5" style={{ backgroundColor: '#1B3A6B' }} />
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl font-extrabold text-xl mb-4" style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}>
            QDS
          </div>
          <h1 className="text-2xl font-extrabold text-white mb-2">Client Portal Access</h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
            Secure login for QDS clients. Access your workforce reports, service requests, and account information.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl p-8 shadow-2xl" style={{ backgroundColor: 'rgba(27,58,107,0.3)', border: '1px solid rgba(201,168,76,0.2)', backdropFilter: 'blur(10px)' }}>
          <form onSubmit={(e) => { e.preventDefault(); alert('Portal login coming soon. Please contact your QDS account manager.') }} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Email / Username</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@company.com"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded accent-yellow-400"
                />
                <span className="text-sm text-gray-300">Remember me</span>
              </label>
              <button type="button" className="text-sm transition-colors hover:opacity-80" style={{ color: '#C9A84C' }}>
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg font-bold text-base transition-all hover:opacity-90"
              style={{ backgroundColor: '#C9A84C', color: '#0A1628' }}
            >
              Login to Portal
            </button>
          </form>

          <div className="mt-6 pt-6 border-t text-center" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            <p className="text-gray-400 text-xs leading-relaxed">
              Portal features are being activated in phases. For immediate support, contact your QDS account manager.
            </p>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-8 rounded-2xl p-6" style={{ backgroundColor: 'rgba(10,22,40,0.6)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
            <span className="text-gray-500 text-xs ml-2">QDS Dashboard Preview</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: '👥', label: 'Active Staff Deployed', value: '—' },
              { icon: '📋', label: 'Open Service Requests', value: '—' },
              { icon: '📊', label: 'Pending Reports', value: '—' },
              { icon: '🎫', label: 'Support Tickets', value: '—' },
            ].map((m) => (
              <div key={m.label} className="rounded-xl p-3 text-center" style={{ backgroundColor: 'rgba(27,58,107,0.4)' }}>
                <div className="text-lg mb-1">{m.icon}</div>
                <div className="text-white font-bold text-lg">{m.value}</div>
                <div className="text-gray-500 text-xs leading-tight mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-center">
            <span className="text-xs" style={{ color: '#C9A84C' }}>Login above to access live data</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a href="/" className="text-gray-500 text-sm hover:text-gray-300 transition-colors">← Back to QDS Website</a>
        </div>
      </div>
    </main>
  )
}
