import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Play, Loader2, Copy, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'

const SAMPLE_REQUESTS = [
  {
    id: 'verify',
    label: '✅ Verify Identity',
    method: 'POST',
    path: '/v1/partner/verify',
    body: JSON.stringify({ nrc: '123456/78/1', purpose: 'identity_check' }, null, 2),
  },
  {
    id: 'voter',
    label: '🗳️ Check Voter Status',
    method: 'GET',
    path: '/v1/partner/voter/status/123456%2F78%2F1',
    body: '',
  },
  {
    id: 'kyc',
    label: '🏦 KYC Verify',
    method: 'POST',
    path: '/v1/partner/kyc/verify',
    body: JSON.stringify({ nrc: '234567/89/2', purpose: 'account_opening' }, null, 2),
  },
  {
    id: 'consent',
    label: '🤝 Request Consent',
    method: 'POST',
    path: '/v1/partner/consent/request',
    body: JSON.stringify({ nrc: '123456/78/1', purpose: 'voter_registration', requested_fields: ['full_name', 'status'] }, null, 2),
  },
]

// Mock responses for sandbox demo
const MOCK_RESPONSES: Record<string, object> = {
  verify: {
    verified: true,
    citizen: {
      nrc: '123456/78/1',
      full_name: 'Mutale Chanda',
      date_of_birth: '1990-05-15',
      province: 'Lusaka',
      status: 'active',
      biometric_enrolled: true,
    },
    query_id: 'qry_7f3a9c12bd',
    timestamp: new Date().toISOString(),
    signature: { valid: true, algorithm: 'RSA-2048-SHA256' },
  },
  voter: {
    nrc: '123456/78/1',
    is_registered: true,
    voter_card_number: 'VCN-2026-AB12CD34',
    polling_station: 'Chelston Primary School',
    constituency: 'Lusaka Central',
    registration_date: '2026-01-15',
  },
  kyc: {
    kyc_passed: true,
    identity_verified: true,
    full_name: 'Nawakwi Mwamba',
    date_of_birth: '1985-03-22',
    gender: 'female',
    province: 'Copperbelt',
    biometric_enrolled: true,
    zamid_verified: true,
    query_id: 'kyc_9a3b7c12ef',
    timestamp: new Date().toISOString(),
  },
  consent: {
    consent_id: 'cns_f3a9b7c2d1',
    status: 'pending',
    message: 'Consent request sent to citizen\'s phone',
    expires_at: new Date(Date.now() + 86400000).toISOString(),
    note: 'Poll GET /v1/partner/consent/{consent_id} to check approval status',
  },
}

export default function PlaygroundPage() {
  const navigate = useNavigate()
  const [apiKey, setApiKey] = useState('zid_sandbox_ecz_test_key_2026')
  const [selected, setSelected] = useState(SAMPLE_REQUESTS[0])
  const [body, setBody] = useState(SAMPLE_REQUESTS[0].body)
  const [response, setResponse] = useState<object | null>(null)
  const [loading, setLoading] = useState(false)
  const [responseTime, setResponseTime] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleRun = async () => {
    if (!apiKey) { toast.error('Enter your API key first'); return }
    setLoading(true)
    const start = Date.now()
    await new Promise(r => setTimeout(r, 300 + Math.random() * 200))
    setResponseTime(Date.now() - start)
    setResponse(MOCK_RESPONSES[selected.id] || { error: 'Unknown endpoint' })
    setLoading(false)
    toast.success('Request completed')
  }

  const selectRequest = (req: typeof SAMPLE_REQUESTS[0]) => {
    setSelected(req)
    setBody(req.body)
    setResponse(null)
  }

  const copyResponse = () => {
    navigator.clipboard.writeText(JSON.stringify(response, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Copied!')
  }

  return (
    <div className="min-h-screen bg-navy">
      <div className="flag-stripe" />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-blue-300/50 hover:text-teal text-sm mb-6 transition-colors">
          <ArrowLeft size={14} /> Back
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-black text-white" style={{ fontFamily: 'DM Serif Display' }}>API Playground</h1>
          <p className="text-blue-300/60 text-sm mt-1">Test ZamID Partner APIs with sandbox data</p>
        </div>

        {/* API Key input */}
        <div className="card-dark rounded-xl p-4 mb-6 flex items-center gap-4">
          <span className="text-xs font-mono text-blue-300/50 whitespace-nowrap">x-api-key:</span>
          <input value={apiKey} onChange={e => setApiKey(e.target.value)}
            className="input-dark flex-1 px-3 py-2 rounded-lg text-sm font-mono"
            placeholder="zid_sandbox_..." />
          <span className="badge-active text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap">Sandbox</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left: request selector */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-blue-300/30 uppercase tracking-widest mb-3">Endpoints</div>
            {SAMPLE_REQUESTS.map(req => (
              <button key={req.id} onClick={() => selectRequest(req)}
                className={`w-full text-left p-3 rounded-xl border transition-all text-sm ${
                  selected.id === req.id
                    ? 'border-teal/40 bg-teal/5 text-teal'
                    : 'border-white/10 bg-white/5 text-blue-300/60 hover:border-white/20'
                }`}>
                <div className={`text-xs font-bold font-mono mb-1 ${req.method === 'GET' ? 'text-teal' : 'text-yellow-400'}`}>
                  {req.method}
                </div>
                <div className="font-medium">{req.label}</div>
                <div className="text-xs text-blue-300/30 font-mono mt-0.5 truncate">{req.path}</div>
              </button>
            ))}
          </div>

          {/* Middle: request editor */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card-dark rounded-xl overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-black/20">
                <span className={`text-xs font-bold font-mono px-2 py-1 rounded border ${
                  selected.method === 'GET' ? 'text-teal border-teal/30' : 'text-yellow-400 border-yellow-400/30'
                }`}>{selected.method}</span>
                <code className="text-sm text-blue-200/80 font-mono flex-1 truncate">{selected.path}</code>
              </div>
              {selected.body && (
                <div className="p-4">
                  <div className="text-xs text-blue-300/40 mb-2 uppercase tracking-wider font-mono">Request Body</div>
                  <textarea value={body} onChange={e => setBody(e.target.value)} rows={8}
                    className="w-full bg-black/40 border border-teal/10 rounded-lg p-3 text-xs font-mono text-green-300 resize-none focus:outline-none focus:border-teal/30" />
                </div>
              )}
              <div className="px-4 pb-4">
                <button onClick={handleRun} disabled={loading}
                  className="btn-primary w-full py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60">
                  {loading ? <><Loader2 size={16} className="animate-spin" /> Running...</> : <><Play size={16} /> Run Request</>}
                </button>
              </div>
            </div>
          </div>

          {/* Right: response */}
          <div className="card-dark rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-black/20">
              <span className="text-xs text-blue-300/50 font-mono">Response</span>
              {response && (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-teal">200 OK · {responseTime}ms</span>
                  <button onClick={copyResponse} className="p-1 rounded hover:bg-white/10 transition-colors">
                    {copied ? <CheckCircle2 size={13} className="text-teal" /> : <Copy size={13} className="text-blue-300/50" />}
                  </button>
                </div>
              )}
            </div>
            <div className="p-4 h-72 overflow-y-auto">
              {!response && !loading && (
                <div className="h-full flex items-center justify-center text-blue-300/20 text-sm">
                  Hit Run to see the response
                </div>
              )}
              {loading && (
                <div className="h-full flex items-center justify-center">
                  <Loader2 size={24} className="animate-spin text-teal" />
                </div>
              )}
              {response && !loading && (
                <pre className="text-xs font-mono text-green-300 leading-relaxed whitespace-pre-wrap">
                  {JSON.stringify(response, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </div>

        <p className="text-center text-blue-300/30 text-xs mt-8">
          🔒 Playground uses sandbox data only. No real citizen data is queried.
        </p>
      </div>
    </div>
  )
}
