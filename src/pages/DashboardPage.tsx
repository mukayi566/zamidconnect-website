import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart3, Key, Shield, Activity, ArrowRight, LogOut, Copy } from 'lucide-react'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [apiKey] = useState('zid_live_ecz_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
  const [showKey, setShowKey] = useState(false)

  const stats = [
    { label: 'Total Queries', value: '12,847', color: '#00C9B1', icon: '🔍' },
    { label: 'Today', value: '234', color: '#FFC107', icon: '⚡' },
    { label: 'Avg Latency', value: '147ms', color: '#00E676', icon: '🚀' },
    { label: 'Success Rate', value: '99.8%', color: '#7C4DFF', icon: '✅' },
  ]

  const recentQueries = [
    { nrc: '123***/**/**', purpose: 'voter_registration', result: 'success', time: '2 min ago', ms: 142 },
    { nrc: '234***/**/**', purpose: 'voter_registration', result: 'success', time: '5 min ago', ms: 189 },
    { nrc: '345***/**/**', purpose: 'identity_check', result: 'not_found', time: '12 min ago', ms: 98 },
    { nrc: '456***/**/**', purpose: 'voter_registration', result: 'success', time: '18 min ago', ms: 201 },
    { nrc: '567***/**/**', purpose: 'voter_registration', result: 'success', time: '25 min ago', ms: 156 },
  ]

  return (
    <div className="min-h-screen bg-navy">
      <div className="flag-stripe" />

      {/* Top bar */}
      <header className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center">
            <span className="text-navy font-black text-sm">Z</span>
          </div>
          <div>
            <div className="text-white font-bold text-sm">ZamID Connect</div>
            <div className="text-xs text-teal/70">Partner Dashboard</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="badge-active text-xs px-3 py-1 rounded-full font-semibold">
            Electoral Commission of Zambia
          </span>
          <button onClick={() => navigate('/')} className="text-blue-300/50 hover:text-white transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-black text-white" style={{ fontFamily: 'DM Serif Display' }}>
            Good morning, ECZ 👋
          </h1>
          <p className="text-blue-300/60 text-sm mt-1">Your integration is active and performing well.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="card-dark rounded-xl p-5">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-2xl font-black mb-1" style={{ color: s.color, fontFamily: 'DM Serif Display' }}>{s.value}</div>
              <div className="text-xs text-blue-300/50 font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* API Key */}
          <div className="card-dark rounded-2xl p-6 glow-border">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-teal/10 rounded-xl flex items-center justify-center">
                <Key size={18} className="text-teal" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Live API Key</div>
                <div className="text-xs text-blue-300/50">Production access</div>
              </div>
            </div>
            <div className="bg-black/40 rounded-xl p-3 border border-teal/10 mb-3">
              <code className="text-xs font-mono text-teal break-all">
                {showKey ? apiKey : apiKey.slice(0, 12) + '•'.repeat(32)}
              </code>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowKey(!showKey)}
                className="flex-1 btn-outline py-2 rounded-lg text-xs">
                {showKey ? 'Hide' : 'Reveal'}
              </button>
              <button onClick={() => { navigator.clipboard.writeText(apiKey); toast.success('Copied!') }}
                className="flex-1 btn-outline py-2 rounded-lg text-xs flex items-center justify-center gap-1">
                <Copy size={12} /> Copy
              </button>
            </div>
          </div>

          {/* Allowed Fields */}
          <div className="card-dark rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                <Shield size={18} className="text-purple-400" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Allowed Fields</div>
                <div className="text-xs text-blue-300/50">What you can access</div>
              </div>
            </div>
            <div className="space-y-2">
              {['nrc', 'full_name', 'date_of_birth', 'province', 'district', 'status', 'biometric_enrolled'].map(f => (
                <div key={f} className="flex items-center gap-2 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                  <span className="font-mono text-teal/80">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="card-dark rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-yellow-500/10 rounded-xl flex items-center justify-center">
                <Activity size={18} className="text-yellow-400" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Quick Actions</div>
                <div className="text-xs text-blue-300/50">What do you need?</div>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: 'View API Docs', path: '/docs' },
                { label: 'Try Playground', path: '/playground' },
                { label: 'View Rate Limits', path: '/docs#errors' },
              ].map(link => (
                <button key={link.label} onClick={() => navigate(link.path)}
                  className="w-full flex items-center justify-between p-3 rounded-xl border border-white/10 hover:border-teal/30 hover:bg-teal/5 transition-all text-sm text-blue-300/60 hover:text-white">
                  {link.label}
                  <ArrowRight size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent queries */}
        <div className="card-dark rounded-2xl overflow-hidden mt-6">
          <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-white font-bold flex items-center gap-2">
              <BarChart3 size={16} className="text-teal" /> Recent Queries
            </h3>
            <span className="text-xs text-blue-300/40">Live · Last 24 hours</span>
          </div>
          <table className="w-full">
            <thead className="bg-black/20">
              <tr>
                {['NRC (masked)', 'Purpose', 'Result', 'Latency', 'Time'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-blue-300/40 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentQueries.map((q, i) => (
                <tr key={i} className="border-t border-white/5 hover:bg-white/2 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs text-blue-200/70">{q.nrc}</td>
                  <td className="px-5 py-3.5 text-xs text-blue-300/60">{q.purpose}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      q.result === 'success' ? 'badge-active' : 'badge-inactive'
                    }`}>{q.result}</span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-blue-300/60 font-mono">{q.ms}ms</td>
                  <td className="px-5 py-3.5 text-xs text-blue-300/40">{q.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
