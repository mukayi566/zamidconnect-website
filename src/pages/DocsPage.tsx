import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Copy, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'

const SECTIONS = [
  { id: 'quickstart', label: '🚀 Quick Start' },
  { id: 'auth', label: '🔑 Authentication' },
  { id: 'verify', label: '✅ Verify Identity' },
  { id: 'consent', label: '🤝 Consent System' },
  { id: 'ecz', label: '🗳️ ECZ — Voter API' },
  { id: 'zra', label: '💰 ZRA — Tax API' },
  { id: 'moh', label: '🏥 MOH — Health API' },
  { id: 'kyc', label: '🏦 KYC — Banks' },
  { id: 'qr', label: '📱 QR Verification' },
  { id: 'errors', label: '⚠️ Error Codes' },
]

function CodeBlock({ code, lang = 'bash' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    toast.success('Copied!')
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="relative group">
      <div className="code-block rounded-xl p-4 text-xs leading-relaxed overflow-x-auto">
        <pre className="text-green-300">{code}</pre>
      </div>
      <button onClick={copy}
        className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
        {copied ? <CheckCircle2 size={14} className="text-teal" /> : <Copy size={14} className="text-blue-300/50" />}
      </button>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-black text-white mb-6" style={{ fontFamily: 'DM Serif Display' }}>{title}</h2>
      {children}
    </div>
  )
}

export default function DocsPage() {
  const navigate = useNavigate()
  const [active, setActive] = useState('quickstart')
  const BASE = 'https://api.zamid.gov.zm'

  return (
    <div className="min-h-screen bg-navy">
      <div className="flag-stripe" />
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 h-screen sticky top-0 border-r border-white/5 p-6 overflow-y-auto">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-blue-300/50 hover:text-teal transition-colors text-sm mb-8">
            <ArrowLeft size={14} /> Home
          </button>
          <div className="text-xs font-bold text-blue-300/30 uppercase tracking-widest mb-4">Documentation</div>
          <nav className="space-y-1">
            {SECTIONS.map(s => (
              <a key={s.id} href={`#${s.id}`} onClick={() => setActive(s.id)}
                className={`block px-3 py-2 rounded-lg text-sm transition-all ${
                  active === s.id ? 'bg-teal/10 text-teal' : 'text-blue-300/50 hover:text-white'
                }`}>
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 max-w-3xl mx-auto px-6 py-10 overflow-y-auto">
          <h1 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'DM Serif Display' }}>
            API Reference
          </h1>
          <p className="text-blue-300/60 mb-10 text-sm">ZamID Connect Partner API — v2.0 · FastAPI + Python</p>

          {/* Quick Start */}
          <Section title="🚀 Quick Start">
            <p className="text-blue-300/60 text-sm mb-4">Get up and running in 3 steps.</p>
            <div className="space-y-4">
              <div>
                <div className="text-sm font-semibold text-white mb-2">1. Register and get your sandbox key</div>
                <CodeBlock code={`curl -X POST ${BASE}/v1/partner/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "organisation_name": "Electoral Commission of Zambia",
    "organisation_type": "government",
    "contact_name": "Tech Team",
    "contact_email": "tech@elections.org.zm",
    "contact_phone": "+260211253244",
    "purpose": "Voter registration verification",
    "requested_fields": ["nrc","full_name","date_of_birth","province","status"]
  }'`} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white mb-2">2. Request citizen consent</div>
                <CodeBlock code={`curl -X POST ${BASE}/v1/partner/consent/request \\
  -H "x-api-key: zid_sandbox_your_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{"nrc":"123456/78/1","purpose":"voter_registration","requested_fields":["full_name","status"]}'`} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white mb-2">3. Verify the citizen</div>
                <CodeBlock code={`curl -X POST ${BASE}/v1/partner/verify \\
  -H "x-api-key: zid_sandbox_your_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{"nrc":"123456/78/1","purpose":"voter_registration","consent_token":"cst_abc123"}'`} />
              </div>
            </div>
          </Section>

          {/* Auth */}
          <Section title="🔑 Authentication">
            <p className="text-blue-300/60 text-sm mb-4">All partner API endpoints require your API key in the <code className="text-teal">x-api-key</code> header.</p>
            <CodeBlock code={`# All partner endpoints
curl -H "x-api-key: zid_live_your_key_here" ${BASE}/v1/partner/...

# Admin/Citizen endpoints use JWT Bearer
curl -H "Authorization: Bearer eyJhbGci..." ${BASE}/v1/citizens/...`} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { key: 'zid_sandbox_...', desc: 'Sandbox key — test data only, no rate limit', color: 'text-yellow-400' },
                { key: 'zid_live_...', desc: 'Production key — real citizen data, rate limited', color: 'text-teal' },
              ].map(k => (
                <div key={k.key} className="card-dark rounded-xl p-4">
                  <code className={`text-xs font-mono ${k.color}`}>{k.key}</code>
                  <p className="text-xs text-blue-300/50 mt-2">{k.desc}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Verify */}
          <Section title="✅ POST /v1/partner/verify">
            <p className="text-blue-300/60 text-sm mb-4">Verify a citizen identity by NRC. Returns only the fields your organisation is authorised to access.</p>
            <CodeBlock code={`POST ${BASE}/v1/partner/verify
x-api-key: zid_live_xxxx

{
  "nrc": "123456/78/1",
  "purpose": "voter_registration",
  "consent_token": "cst_a7f3b9..."
}

# Response 200
{
  "verified": true,
  "citizen": {
    "nrc": "123456/78/1",
    "full_name": "Mutale Chanda",
    "date_of_birth": "1990-05-15",
    "province": "Lusaka",
    "status": "active",
    "biometric_enrolled": true
  },
  "query_id": "qry_7f3a9c12bd",
  "timestamp": "2026-04-28T10:30:01Z",
  "signature": {
    "valid": true,
    "algorithm": "RSA-2048-SHA256"
  }
}`} />
          </Section>

          {/* Consent */}
          <Section title="🤝 Consent System">
            <p className="text-blue-300/60 text-sm mb-4">Citizens must approve your access before you can query their data.</p>
            <CodeBlock code={`# Step 1: Request consent (sends SMS to citizen)
POST ${BASE}/v1/partner/consent/request
{"nrc":"123456/78/1","purpose":"voter_registration","requested_fields":["full_name","status"]}

# Response — citizen gets SMS, approves from ZamID app
{"consent_id":"cns_abc123","status":"pending","expires_at":"2026-04-29T10:00:00Z"}

# Step 2: Poll for approval
GET ${BASE}/v1/partner/consent/cns_abc123
{"status":"approved","token":"cst_a7f3b9...","expires_at":"..."}

# Step 3: Use token in verify call
POST ${BASE}/v1/partner/verify
{"nrc":"123456/78/1","consent_token":"cst_a7f3b9..."}`} />
          </Section>

          {/* ECZ */}
          <Section title="🗳️ ECZ — Electoral Commission">
            <CodeBlock code={`# Register a voter
POST ${BASE}/v1/partner/voter/register
x-api-key: zid_live_ecz_key
{"nrc":"123456/78/1","consent_token":"cst_abc"}

# Response
{"success":true,"voter_card_number":"VCN-2026-AB12CD34",
 "constituency":"Lusaka Central","polling_station":"Chelston Primary School",
 "registration_date":"2026-04-28"}

# Check voter status
GET ${BASE}/v1/partner/voter/status/123456%2F78%2F1
{"nrc":"123456/78/1","is_registered":true,
 "voter_card_number":"VCN-2026-AB12CD34",
 "polling_station":"Chelston Primary School",
 "constituency":"Lusaka Central"}`} />
          </Section>

          {/* ZRA */}
          <Section title="💰 ZRA — Tax Authority">
            <CodeBlock code={`# Verify TPIN against ZamID
POST ${BASE}/v1/partner/tax/verify
x-api-key: zid_live_zra_key
{"nrc":"123456/78/1","tpin":"1000234567","consent_token":"cst_abc"}

# Response
{"verified":true,"nrc":"123456/78/1","full_name":"Mutale Chanda",
 "tpin_linked":true,"tax_compliance_status":"compliant"}`} />
          </Section>

          {/* MOH */}
          <Section title="🏥 MOH — Ministry of Health">
            <CodeBlock code={`# Link NHIMA number to ZamID
POST ${BASE}/v1/partner/health/link
x-api-key: zid_live_moh_key
{"nrc":"123456/78/1","nhima_number":"NHIMA-2026-00123"}

# Response
{"success":true,"message":"NHIMA number linked to ZamID for Mutale Chanda"}`} />
          </Section>

          {/* KYC */}
          <Section title="🏦 KYC — Banks & Financial">
            <CodeBlock code={`# Instant KYC verification
POST ${BASE}/v1/partner/kyc/verify
x-api-key: zid_live_bank_key
{"nrc":"123456/78/1","purpose":"account_opening","consent_token":"cst_abc"}

# Response
{"kyc_passed":true,"identity_verified":true,"full_name":"Mutale Chanda",
 "date_of_birth":"1990-05-15","gender":"male","province":"Lusaka",
 "biometric_enrolled":true,"zamid_verified":true,
 "query_id":"kyc_7f3a9c12","timestamp":"2026-04-28T10:30:01Z"}`} />
          </Section>

          {/* QR */}
          <Section title="📱 QR Code Verification">
            <CodeBlock code={`# Verify a scanned QR code (works OFFLINE with local public key)
POST ${BASE}/v1/citizens/verify-qr
{"qr_data": "{\"payload\":\"{...}\",\"signature\":\"RSA...\",\"version\":\"2.0\"}"}

# Response
{"valid":true,"data":{"id":"...","nrc":"123456/78/1","name":"Mutale Chanda",
 "dob":"1990-05-15","province":"Lusaka","status":"active","issued":"2026-01-15T..."}}

# Invalid/tampered QR
{"valid":false,"reason":"Invalid signature — QR may be tampered"}`} />
          </Section>

          {/* Errors */}
          <Section title="⚠️ Error Codes">
            <div className="space-y-2">
              {[
                ['401', 'Unauthorized', 'Invalid or missing API key'],
                ['403', 'Forbidden', 'No consent token or insufficient permissions'],
                ['404', 'Not Found', 'Citizen NRC not found in database'],
                ['409', 'Conflict', 'Already registered (voter, TPIN, etc.)'],
                ['422', 'Validation Error', 'Invalid request body (NRC format, etc.)'],
                ['429', 'Rate Limited', 'Too many requests — back off and retry'],
                ['500', 'Server Error', 'Internal error — contact support'],
              ].map(([code, title, desc]) => (
                <div key={code} className="flex items-start gap-4 p-3 card-dark rounded-xl">
                  <span className={`text-xs font-bold font-mono px-2 py-1 rounded border ${
                    code.startsWith('2') ? 'text-teal border-teal/30 bg-teal/10' :
                    code.startsWith('4') ? 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10' :
                    'text-red-400 border-red-400/30 bg-red-400/10'
                  }`}>{code}</span>
                  <div>
                    <div className="text-white text-sm font-semibold">{title}</div>
                    <div className="text-blue-300/50 text-xs">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </main>
      </div>
    </div>
  )
}
