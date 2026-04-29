import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Shield, Zap, Globe, Key, ArrowRight, CheckCircle,
  Code2, Lock, Users, BarChart3, Fingerprint, QrCode,
  ChevronDown, ExternalLink, Menu, X
} from 'lucide-react'

const PARTNERS = [
  { name: 'ECZ', full: 'Electoral Commission of Zambia', color: '#00C9B1', icon: '🗳️' },
  { name: 'ZRA', full: 'Zambia Revenue Authority', color: '#FFC107', icon: '💰' },
  { name: 'MOH', full: 'Ministry of Health', color: '#00E676', icon: '🏥' },
  { name: 'ZANACO', full: 'Zambia National Commercial Bank', color: '#7C4DFF', icon: '🏦' },
  { name: 'Airtel', full: 'Airtel Zambia', color: '#FF4081', icon: '📡' },
  { name: 'NHIMA', full: 'National Health Insurance', color: '#FF6D00', icon: '💊' },
]

const ENDPOINTS = [
  { method: 'POST', path: '/v1/partner/verify', desc: 'Verify a citizen identity by NRC', tag: 'Identity' },
  { method: 'POST', path: '/v1/partner/consent/request', desc: 'Request citizen consent for data access', tag: 'Consent' },
  { method: 'GET',  path: '/v1/partner/citizen/{nrc}', desc: 'Retrieve verified citizen profile', tag: 'Identity' },
  { method: 'GET',  path: '/v1/partner/qr/verify', desc: 'Verify a scanned QR code signature', tag: 'QR' },
  { method: 'POST', path: '/v1/partner/voter/register', desc: 'Submit voter registration via ZamID', tag: 'ECZ' },
  { method: 'GET',  path: '/v1/partner/voter/status/{nrc}', desc: 'Get voter registration status', tag: 'ECZ' },
  { method: 'POST', path: '/v1/partner/health/link', desc: 'Link NHIMA number to ZamID', tag: 'Health' },
  { method: 'POST', path: '/v1/partner/tax/verify', desc: 'Verify TPIN against ZamID identity', tag: 'ZRA' },
  { method: 'GET',  path: '/v1/partner/audit/{nrc}', desc: 'Fetch audit trail for a citizen', tag: 'Audit' },
  { method: 'POST', path: '/v1/partner/kyc/verify', desc: 'KYC verification for financial services', tag: 'Finance' },
]

const METHOD_COLORS: Record<string, string> = {
  GET: 'text-teal-400 bg-teal-400/10 border-teal-400/30',
  POST: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  PUT: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
  DELETE: 'text-red-400 bg-red-400/10 border-red-400/30',
}

const TAG_COLORS: Record<string, string> = {
  Identity: 'bg-teal-500/20 text-teal-300',
  Consent: 'bg-purple-500/20 text-purple-300',
  QR: 'bg-blue-500/20 text-blue-300',
  ECZ: 'bg-green-500/20 text-green-300',
  Health: 'bg-pink-500/20 text-pink-300',
  ZRA: 'bg-yellow-500/20 text-yellow-300',
  Finance: 'bg-orange-500/20 text-orange-300',
  Audit: 'bg-gray-500/20 text-gray-300',
}

function NavBar() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy/95 backdrop-blur-xl border-b border-teal/10' : ''}`}>
      <div className="flag-stripe" />
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-teal rounded-lg flex items-center justify-center">
            <span className="text-navy font-black text-lg" style={{ fontFamily: 'DM Serif Display' }}>Z</span>
          </div>
          <div>
            <div className="text-white font-bold text-sm" style={{ fontFamily: 'DM Serif Display' }}>ZamID Connect</div>
            <div className="text-xs text-teal/70">Partner API Portal</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {[['Overview', '#overview'], ['APIs', '#apis'], ['Partners', '#partners'], ['Docs', '/docs']].map(([label, href]) => (
            <a key={label} href={href} className="nav-link">{label}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="btn-outline px-4 py-2 rounded-lg text-sm">Sign In</button>
          <button onClick={() => navigate('/register')} className="btn-primary px-4 py-2 rounded-lg text-sm">Get API Key →</button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-navy/98 border-t border-teal/10 px-6 py-4 space-y-3">
          {[['Overview', '#overview'], ['APIs', '#apis'], ['Partners', '#partners']].map(([label, href]) => (
            <a key={label} href={href} className="block nav-link py-2">{label}</a>
          ))}
          <button onClick={() => navigate('/register')} className="btn-primary w-full px-4 py-2.5 rounded-lg text-sm mt-2">Get API Key</button>
        </div>
      )}
    </nav>
  )
}

export default function LandingPage() {
  const navigate = useNavigate()
  const [activeEndpoint, setActiveEndpoint] = useState(0)

  const sampleResponse = `{
  "verified": true,
  "citizen": {
    "nrc": "123456/78/1",
    "full_name": "Mutale Chanda",
    "date_of_birth": "1990-05-15",
    "province": "Lusaka",
    "status": "active",
    "biometric_enrolled": true,
    "voter_status": "registered",
    "constituency": "Lusaka Central"
  },
  "signature": {
    "valid": true,
    "algorithm": "RSA-2048-SHA256",
    "issued": "2026-04-28T10:30:00Z"
  },
  "query_id": "qry_7f3a9c12bd",
  "timestamp": "2026-04-28T10:30:01Z"
}`

  return (
    <div className="min-h-screen bg-navy relative overflow-hidden">
      <NavBar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-24">
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
        {/* Radial glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,201,177,0.08) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,77,255,0.06) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-teal/10 border border-teal/30 rounded-full px-4 py-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
                <span className="text-teal text-xs font-semibold tracking-wide uppercase">Open for Integration — 2026</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.05] mb-6"
                style={{ fontFamily: 'DM Serif Display' }}>
                Build on <br />
                <span className="gradient-text">Zambia's</span><br />
                Identity Layer
              </h1>

              <p className="text-lg text-blue-200/70 mb-8 max-w-lg leading-relaxed">
                ZamID Connect gives your organisation instant access to verified Zambian citizen identities.
                One API. Every government service. 19 million citizens.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <button onClick={() => navigate('/register')}
                  className="btn-primary px-6 py-3.5 rounded-xl text-base flex items-center gap-2">
                  Get Your API Key <ArrowRight size={16} />
                </button>
                <button onClick={() => navigate('/docs')}
                  className="btn-outline px-6 py-3.5 rounded-xl text-base flex items-center gap-2">
                  <Code2 size={16} /> View Docs
                </button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                {[
                  { label: 'Citizens', value: '19M+' },
                  { label: 'Provinces', value: '10' },
                  { label: 'API Latency', value: '<200ms' },
                  { label: 'Uptime', value: '99.97%' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-2xl font-black gradient-text" style={{ fontFamily: 'DM Serif Display' }}>{s.value}</div>
                    <div className="text-xs text-blue-300/50 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — live API demo card */}
            <div className="animate-slide-up delay-200">
              <div className="card-dark rounded-2xl overflow-hidden glow-border">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-5 py-3 border-b border-teal/10 bg-black/30">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-3 text-xs text-blue-300/50 font-mono">zamid-api.gov.zm/v1/partner/verify</span>
                  <span className="ml-auto badge-active text-xs px-2 py-0.5 rounded-full font-semibold">LIVE</span>
                </div>

                {/* Request */}
                <div className="px-5 py-4 border-b border-teal/10">
                  <div className="text-xs text-blue-300/40 mb-2 font-mono uppercase tracking-wider">Request</div>
                  <pre className="text-xs font-mono leading-relaxed overflow-x-auto" style={{ color: '#00C9B1' }}>{`POST /v1/partner/verify
x-api-key: zid_live_ecz_xxxxxxxxxxxx
Content-Type: application/json

{
  "nrc": "123456/78/1",
  "purpose": "voter_registration",
  "consent_token": "cst_a7f3b9..."
}`}</pre>
                </div>

                {/* Response */}
                <div className="px-5 py-4">
                  <div className="text-xs text-blue-300/40 mb-2 font-mono uppercase tracking-wider">Response — 200 OK · 147ms</div>
                  <pre className="text-xs font-mono leading-relaxed overflow-x-auto" style={{ color: '#00E676' }}>
                    {sampleResponse}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-blue-300/30">
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* Partner logos */}
      <section id="partners" className="py-16 border-y border-teal/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-blue-300/40 text-sm mb-8 uppercase tracking-widest font-semibold">
            Designed for Zambia's Government & Private Sector
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {PARTNERS.map(p => (
              <div key={p.name} className="card-dark rounded-xl p-4 text-center hover:scale-105 transition-transform cursor-pointer">
                <div className="text-3xl mb-2">{p.icon}</div>
                <div className="text-xs font-bold" style={{ color: p.color }}>{p.name}</div>
                <div className="text-xs text-blue-300/30 mt-0.5 leading-tight">{p.full.split(' ').slice(0,2).join(' ')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="overview" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'DM Serif Display' }}>
              How Integration Works
            </h2>
            <p className="text-blue-300/60 max-w-xl mx-auto">
              Your system connects to ZamID once. You get access to Zambia's verified identity infrastructure instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                step: '01',
                title: 'Register as a Partner',
                desc: 'Fill in your organisation details. We verify you are a legitimate government body or licensed institution. Receive your API key within 24 hours.',
                icon: <Key size={24} />, color: '#00C9B1',
              },
              {
                step: '02',
                title: 'Get Citizen Consent',
                desc: 'The citizen approves your access from their ZamID app. They tap "Allow ECZ to access my identity." You receive a one-time consent token.',
                icon: <Fingerprint size={24} />, color: '#FFC107',
              },
              {
                step: '03',
                title: 'Query Verified Identities',
                desc: 'Use your API key + consent token to verify citizens, check voter status, confirm tax compliance, or link health records. All in under 200ms.',
                icon: <Zap size={24} />, color: '#00E676',
              },
            ].map(item => (
              <div key={item.step} className="card-dark rounded-2xl p-7 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-6xl font-black opacity-5" style={{ fontFamily: 'DM Serif Display', color: item.color }}>{item.step}</div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${item.color}18`, color: item.color }}>
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-blue-300/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Architecture diagram */}
          <div className="card-dark rounded-2xl p-8 glow-border">
            <h3 className="text-white font-bold text-lg mb-6 text-center">Integration Architecture</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
              {[
                { label: 'Your System\n(ECZ / ZRA / MOH)', color: '#7C4DFF', icon: '🏛️' },
                { label: 'Kong API\nGateway', color: '#FF6D00', icon: '🛡️' },
                { label: 'ZamID\nBackend API', color: '#00C9B1', icon: '⚙️' },
                { label: 'Supabase\nDatabase', color: '#3B82F6', icon: '🗄️' },
                { label: 'Blockchain\nAudit Ledger', color: '#8B5CF6', icon: '⛓️' },
              ].map((node, i, arr) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 text-2xl"
                      style={{ background: `${node.color}18`, border: `1px solid ${node.color}40` }}>
                      {node.icon}
                    </div>
                    <div className="text-xs font-semibold text-white whitespace-pre-line text-center leading-tight">
                      {node.label}
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="hidden md:flex items-center gap-1 text-teal/40">
                      <div className="w-8 h-px bg-teal/30" />
                      <ArrowRight size={12} className="text-teal/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              {[
                '🔒 All connections TLS 1.3 encrypted',
                '⚡ Average response time: 147ms',
                '🔑 JWT + API Key dual authentication',
                '📋 Every query logged to audit trail',
              ].map(item => (
                <div key={item} className="flex items-center gap-2 text-blue-300/50 bg-black/20 rounded-lg px-3 py-2">
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* API Reference */}
      <section id="apis" className="py-24 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'DM Serif Display' }}>
              API Reference
            </h2>
            <p className="text-blue-300/60 max-w-xl mx-auto">
              10 endpoints covering every integration scenario. All authenticated. All audited. All blazing fast.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {ENDPOINTS.map((ep, i) => (
              <button
                key={i}
                onClick={() => setActiveEndpoint(i)}
                className={`text-left p-5 rounded-xl border transition-all duration-200 ${
                  activeEndpoint === i
                    ? 'border-teal/50 bg-teal/5 shadow-lg shadow-teal/10'
                    : 'border-teal/10 bg-black/20 hover:border-teal/25'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded border font-mono ${METHOD_COLORS[ep.method]}`}>
                    {ep.method}
                  </span>
                  <code className="text-sm text-blue-200/80 font-mono">{ep.path}</code>
                  <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-semibold ${TAG_COLORS[ep.tag]}`}>
                    {ep.tag}
                  </span>
                </div>
                <p className="text-xs text-blue-300/50">{ep.desc}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button onClick={() => navigate('/docs')} className="btn-outline px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2">
              View Full Documentation <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-white mb-6" style={{ fontFamily: 'DM Serif Display' }}>
                Security you can<br />
                <span className="gradient-text">present to Parliament</span>
              </h2>
              <p className="text-blue-300/60 mb-8 leading-relaxed">
                Every integration is governed by consent, audited on a blockchain ledger, and encrypted end-to-end. Citizens remain in full control of who can see their data.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Lock size={18} />, title: 'Citizen Consent Required', desc: 'Partners cannot access any data without explicit citizen approval from the ZamID app.', color: '#00C9B1' },
                  { icon: <Shield size={18} />, title: 'Field-Level Permissions', desc: 'You only receive the fields your organisation is authorised to see. Nothing more.', color: '#FFC107' },
                  { icon: <BarChart3 size={18} />, title: 'Full Audit Trail', desc: 'Every query is logged with timestamp, partner ID, purpose, and citizen ID. Blockchain-anchored.', color: '#00E676' },
                  { icon: <Users size={18} />, title: 'Rate Limited & Monitored', desc: 'Kong Gateway enforces rate limits. Unusual patterns trigger automatic alerts.', color: '#7C4DFF' },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-4 card-dark rounded-xl p-4">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}18`, color: item.color }}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm mb-0.5">{item.title}</div>
                      <div className="text-blue-300/50 text-xs leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Code sample */}
            <div className="code-block rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-teal/10">
                <Code2 size={14} className="text-teal" />
                <span className="text-xs text-blue-300/50 font-mono">Quick Start — ECZ Integration</span>
              </div>
              <pre className="text-xs leading-relaxed overflow-x-auto"><code>{`// 1. Install the ZamID SDK
npm install @zamid/partner-sdk

// 2. Initialise
import { ZamIDPartner } from '@zamid/partner-sdk'

const zamid = new ZamIDPartner({
  apiKey: process.env.ZAMID_API_KEY,
  partner: 'ecz',
  environment: 'production'
})

// 3. Request citizen consent (sends push to their phone)
const consent = await zamid.consent.request({
  nrc: '123456/78/1',
  purpose: 'voter_registration',
  message: 'ECZ needs to verify your identity'
})

// 4. Once citizen approves, verify identity
const citizen = await zamid.identity.verify({
  nrc: '123456/78/1',
  consentToken: consent.token,
  fields: ['full_name', 'dob', 'province', 'status']
})

// 5. Register on your voter roll
if (citizen.verified && citizen.status === 'active') {
  await ecz.voter.register({
    citizenId: citizen.id,
    name: citizen.full_name,
    province: citizen.province
  })
}

// Response:
// {
//   verified: true,
//   full_name: "Mutale Chanda",
//   status: "active",
//   biometric_enrolled: true,
//   query_id: "qry_7f3a9c12bd"
// }`}</code></pre>
            </div>
          </div>
        </div>
      </section>

      {/* Integration cards per org */}
      <section className="py-24 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black text-white mb-4 text-center" style={{ fontFamily: 'DM Serif Display' }}>
            Built for Every Sector
          </h2>
          <p className="text-blue-300/60 text-center max-w-xl mx-auto mb-14">
            Whether you are a government ministry, parastatal, or licensed private institution — ZamID has an integration pathway for you.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                org: 'ECZ', icon: '🗳️', color: '#00C9B1', tag: 'Electoral',
                title: 'Electoral Commission of Zambia',
                desc: 'Verify voter eligibility, auto-populate voter rolls, issue QR-based voting authorisation on election day. Eliminate duplicate registrations with biometric deduplication.',
                features: ['Voter eligibility check', 'Biometric deduplication', 'Election-day QR voting', 'Constituency auto-assign'],
              },
              {
                org: 'ZRA', icon: '💰', color: '#FFC107', tag: 'Tax',
                title: 'Zambia Revenue Authority',
                desc: 'Link TPIN numbers to verified ZamID identities. Enable instant taxpayer verification for refunds, compliance checks, and business registration.',
                features: ['TPIN verification', 'Taxpayer ID linking', 'Compliance status check', 'Business owner verification'],
              },
              {
                org: 'MOH', icon: '🏥', color: '#00E676', tag: 'Health',
                title: 'Ministry of Health',
                desc: 'Verify patient identity at the point of care. Link NHIMA insurance numbers to ZamID. Enable offline patient identity in rural clinics via QR code.',
                features: ['Patient identity at clinic', 'NHIMA number linking', 'Offline QR verification', 'Emergency health profile'],
              },
              {
                org: 'Banks', icon: '🏦', color: '#7C4DFF', tag: 'Finance',
                title: 'Banks & Financial Institutions',
                desc: 'Instant KYC verification for account opening. ZamID-verified identity eliminates days of manual document checking. Compliant with Bank of Zambia guidelines.',
                features: ['KYC in under 2 minutes', 'Document-free onboarding', 'BoZ compliant', 'Credit footprint building'],
              },
              {
                org: 'PASSPORTS', icon: '🛂', color: '#FF4081', tag: 'Immigration',
                title: 'Department of National Registration',
                desc: 'Reuse ZamID biometric data for passport applications. No re-enrolment needed. Citizens apply for passports directly from the ZamID app.',
                features: ['Biometric reuse', 'In-app passport application', 'Identity chain verification', 'Fraud prevention'],
              },
              {
                org: 'TELECOMS', icon: '📡', color: '#FF6D00', tag: 'Telecom',
                title: 'Airtel · MTN · Zamtel',
                desc: 'SIM registration linked to ZamID identity. USSD-based citizen verification. Mobile money account opening with ZamID-verified KYC.',
                features: ['SIM-to-identity linking', 'Mobile money KYC', 'USSD identity check', 'Fraud SIM detection'],
              },
            ].map(card => (
              <div key={card.org} className="card-dark rounded-2xl p-6 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-3xl">{card.icon}</span>
                    <span className="ml-2 text-xs px-2 py-1 rounded-full font-semibold"
                      style={{ background: `${card.color}18`, color: card.color }}>
                      {card.tag}
                    </span>
                  </div>
                </div>
                <h3 className="text-white font-bold text-base mb-2">{card.title}</h3>
                <p className="text-blue-300/55 text-sm leading-relaxed mb-4 flex-1">{card.desc}</p>
                <div className="space-y-1.5">
                  {card.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-blue-300/60">
                      <CheckCircle size={12} style={{ color: card.color }} className="flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="card-dark rounded-3xl p-12 glow-border relative overflow-hidden">
            <div className="absolute inset-0"
              style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,201,177,0.06) 0%, transparent 70%)' }} />
            <div className="relative">
              <div className="text-5xl mb-6">🇿🇲</div>
              <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'DM Serif Display' }}>
                Ready to integrate?
              </h2>
              <p className="text-blue-300/60 mb-8 max-w-xl mx-auto">
                Join Zambia's digital identity ecosystem. Get your API key today and go live in under 48 hours.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <button onClick={() => navigate('/register')}
                  className="btn-primary px-8 py-4 rounded-xl text-base inline-flex items-center gap-2">
                  Apply for API Access <ArrowRight size={16} />
                </button>
                <button onClick={() => navigate('/playground')}
                  className="btn-outline px-8 py-4 rounded-xl text-base inline-flex items-center gap-2">
                  <QrCode size={16} /> Try the Playground
                </button>
              </div>
              <p className="text-blue-300/30 text-xs mt-6">
                Government bodies: 48hr approval · Licensed institutions: 5–7 days · Sandbox available immediately
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-teal/10 py-10">
        <div className="flag-stripe mb-8" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal rounded-md flex items-center justify-center">
                  <span className="text-navy font-black text-sm">Z</span>
                </div>
                <span className="text-white font-bold text-sm">ZamID Connect</span>
              </div>
              <p className="text-blue-300/40 text-xs leading-relaxed">
                Zambia's Unified Digital Identity Platform. Built for the Republic of Zambia.
              </p>
            </div>
            {[
              { title: 'Product', links: ['Overview', 'APIs', 'Playground', 'Status'] },
              { title: 'Developers', links: ['Documentation', 'SDK', 'Changelog', 'Support'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Use', 'Data Policy', 'ZICTA Compliance'] },
            ].map(col => (
              <div key={col.title}>
                <div className="text-white font-semibold text-sm mb-3">{col.title}</div>
                <div className="space-y-2">
                  {col.links.map(l => (
                    <div key={l} className="text-blue-300/40 text-xs hover:text-teal cursor-pointer transition-colors">{l}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-6 border-t border-teal/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-blue-300/30 text-xs">
              © 2026 ZamID Connect · Republic of Zambia · Ministry of Home Affairs & Internal Security
            </p>
            <p className="text-blue-300/30 text-xs">ZAMREN Hackathon 2026 · v2.0</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
