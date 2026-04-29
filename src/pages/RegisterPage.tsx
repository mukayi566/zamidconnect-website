import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Building2, User, Mail, Phone, Globe, FileText, CheckCircle2, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

const ORG_TYPES = [
  { value: 'government', label: '🏛️ Government Ministry / Department' },
  { value: 'parastatal', label: '🏢 Parastatal / Statutory Body' },
  { value: 'financial', label: '🏦 Bank / Financial Institution' },
  { value: 'telecom', label: '📡 Telecommunications Company' },
  { value: 'health', label: '🏥 Healthcare / Insurance Provider' },
  { value: 'other', label: '🔧 Other Licensed Institution' },
]

const FIELD_OPTIONS = [
  { value: 'nrc', label: 'NRC Number' },
  { value: 'full_name', label: 'Full Name' },
  { value: 'date_of_birth', label: 'Date of Birth' },
  { value: 'gender', label: 'Gender' },
  { value: 'province', label: 'Province' },
  { value: 'district', label: 'District' },
  { value: 'status', label: 'Citizen Status (Active/Pending)' },
  { value: 'biometric_enrolled', label: 'Biometric Enrollment Status' },
  { value: 'phone', label: 'Phone Number' },
]

export default function RegisterPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [apiKey, setApiKey] = useState('')

  const [form, setForm] = useState({
    organisation_name: '',
    organisation_type: '',
    contact_name: '',
    contact_email: '',
    contact_phone: '',
    purpose: '',
    website: '',
    zicta_license: '',
    requested_fields: [] as string[],
  })

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  const toggleField = (field: string) => {
    setForm(p => ({
      ...p,
      requested_fields: p.requested_fields.includes(field)
        ? p.requested_fields.filter(f => f !== field)
        : [...p.requested_fields, field]
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.organisation_name || !form.organisation_type || !form.contact_email || !form.purpose) {
      toast.error('Please fill in all required fields')
      return
    }
    setLoading(true)
    try {
      // Call FastAPI backend
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/v1/partner/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Registration failed')
      setApiKey(data.sandbox_api_key)
      setDone(true)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  if (done) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center p-6">
        <div className="card-dark rounded-3xl p-10 max-w-lg w-full text-center glow-border">
          <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-6 border border-teal/30">
            <CheckCircle2 size={40} className="text-teal" />
          </div>
          <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'DM Serif Display' }}>
            Application Submitted!
          </h2>
          <p className="text-blue-300/60 mb-6 text-sm leading-relaxed">
            Your partner application is under review. Meanwhile, use your sandbox API key to start testing.
          </p>

          <div className="bg-black/40 rounded-xl p-4 mb-6 border border-teal/20 text-left">
            <div className="text-xs text-teal/60 mb-2 font-mono uppercase tracking-wider">Your Sandbox API Key</div>
            <div className="font-mono text-sm text-teal break-all">{apiKey}</div>
            <button
              onClick={() => { navigator.clipboard.writeText(apiKey); toast.success('Copied!') }}
              className="mt-3 text-xs text-blue-300/50 hover:text-teal transition-colors"
            >
              Click to copy
            </button>
          </div>

          <div className="text-xs text-blue-300/40 mb-6 bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3">
            ⚠️ Sandbox key is for testing only. Production key issued after approval (48hrs for government, 5-7 days for others).
          </div>

          <div className="space-y-3">
            <button onClick={() => navigate('/docs')} className="btn-primary w-full py-3 rounded-xl text-sm">
              View API Documentation →
            </button>
            <button onClick={() => navigate('/playground')} className="btn-outline w-full py-3 rounded-xl text-sm">
              Try the API Playground
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-navy">
      <div className="flag-stripe" />

      {/* Header */}
      <div className="max-w-3xl mx-auto px-6 py-8">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-blue-300/50 hover:text-teal transition-colors text-sm mb-8">
          <ArrowLeft size={16} /> Back to Home
        </button>

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-teal/10 border border-teal/30 rounded-full px-4 py-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="text-teal text-xs font-semibold tracking-wide uppercase">Partner Registration</span>
          </div>
          <h1 className="text-4xl font-black text-white mb-3" style={{ fontFamily: 'DM Serif Display' }}>
            Apply for API Access
          </h1>
          <p className="text-blue-300/60 max-w-lg mx-auto text-sm leading-relaxed">
            Integrate your organisation with ZamID Connect. Government bodies receive 48-hour approval. Sandbox access is immediate.
          </p>
        </div>

        {/* Progress steps */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {['Organisation', 'Contact', 'Data Access', 'Review'].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i + 1 < step ? 'bg-teal text-navy' :
                i + 1 === step ? 'bg-teal/20 text-teal border border-teal' :
                'bg-white/5 text-blue-300/30 border border-white/10'
              }`}>
                {i + 1 < step ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i + 1 === step ? 'text-teal' : 'text-blue-300/30'}`}>
                {label}
              </span>
              {i < 3 && <div className="w-6 h-px bg-white/10 hidden sm:block" />}
            </div>
          ))}
        </div>

        {/* Form card */}
        <form onSubmit={handleSubmit}>
          <div className="card-dark rounded-2xl p-8 glow-border">

            {/* Step 1 — Organisation */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-teal/10 rounded-xl flex items-center justify-center">
                    <Building2 size={20} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Organisation Details</h3>
                    <p className="text-blue-300/50 text-xs">Tell us about your organisation</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-blue-200/80 mb-2">Organisation Name *</label>
                  <input value={form.organisation_name} onChange={e => set('organisation_name', e.target.value)}
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm" placeholder="e.g. Electoral Commission of Zambia" required />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-blue-200/80 mb-2">Organisation Type *</label>
                  <select value={form.organisation_type} onChange={e => set('organisation_type', e.target.value)}
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm" required>
                    <option value="">Select type...</option>
                    {ORG_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-blue-200/80 mb-2">Purpose of Integration *</label>
                  <textarea value={form.purpose} onChange={e => set('purpose', e.target.value)}
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none" rows={3}
                    placeholder="Describe how you will use ZamID citizen data..." required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-blue-200/80 mb-2">Website</label>
                    <input value={form.website} onChange={e => set('website', e.target.value)}
                      className="input-dark w-full px-4 py-3 rounded-xl text-sm" placeholder="https://..." />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-blue-200/80 mb-2">ZICTA License #</label>
                    <input value={form.zicta_license} onChange={e => set('zicta_license', e.target.value)}
                      className="input-dark w-full px-4 py-3 rounded-xl text-sm" placeholder="If applicable" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 — Contact */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                    <User size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Contact Information</h3>
                    <p className="text-blue-300/50 text-xs">Who should we contact about this integration?</p>
                  </div>
                </div>

                {[
                  { key: 'contact_name', label: 'Full Name *', icon: <User size={16} />, placeholder: 'Technical contact name', type: 'text' },
                  { key: 'contact_email', label: 'Email Address *', icon: <Mail size={16} />, placeholder: 'tech@organisation.zm', type: 'email' },
                  { key: 'contact_phone', label: 'Phone Number *', icon: <Phone size={16} />, placeholder: '+260 97 XXXXXXX', type: 'tel' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-semibold text-blue-200/80 mb-2">{f.label}</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300/40">{f.icon}</span>
                      <input type={f.type} value={(form as Record<string,string>)[f.key]}
                        onChange={e => set(f.key, e.target.value)}
                        className="input-dark w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                        placeholder={f.placeholder} required />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3 — Data fields */}
            {step === 3 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                    <FileText size={20} className="text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Data Access Request</h3>
                    <p className="text-blue-300/50 text-xs">Select only what you need — data minimisation principle</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FIELD_OPTIONS.map(f => (
                    <button type="button" key={f.value}
                      onClick={() => toggleField(f.value)}
                      className={`text-left p-4 rounded-xl border transition-all ${
                        form.requested_fields.includes(f.value)
                          ? 'border-teal/50 bg-teal/5 text-teal'
                          : 'border-white/10 bg-white/5 text-blue-300/60 hover:border-white/20'
                      }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          form.requested_fields.includes(f.value) ? 'border-teal bg-teal' : 'border-white/20'
                        }`}>
                          {form.requested_fields.includes(f.value) && <span className="text-navy text-xs font-bold">✓</span>}
                        </div>
                        <span className="text-sm font-medium">{f.label}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4 text-xs text-yellow-300/70">
                  ⚠️ Your request will be reviewed. You will only receive the fields approved by ZamID admins. Citizen consent is required for each query.
                </div>
              </div>
            )}

            {/* Step 4 — Review */}
            {step === 4 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Review & Submit</h3>
                    <p className="text-blue-300/50 text-xs">Confirm your application details</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    ['Organisation', form.organisation_name],
                    ['Type', form.organisation_type],
                    ['Contact', form.contact_name],
                    ['Email', form.contact_email],
                    ['Phone', form.contact_phone],
                    ['Purpose', form.purpose],
                    ['Requested Fields', form.requested_fields.join(', ') || 'None selected'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between py-3 border-b border-white/5">
                      <span className="text-blue-300/50 text-sm">{label}</span>
                      <span className="text-white text-sm font-medium text-right max-w-xs">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 bg-teal/5 border border-teal/20 rounded-xl p-4 text-xs text-teal/70 leading-relaxed">
                  By submitting, you agree to ZamID Connect's Partner Terms of Service, Data Processing Agreement, and ZICTA compliance requirements. Misuse of the API will result in immediate revocation.
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
              {step > 1 ? (
                <button type="button" onClick={() => setStep(s => s - 1)}
                  className="btn-outline px-5 py-2.5 rounded-xl text-sm">
                  ← Back
                </button>
              ) : <div />}

              {step < 4 ? (
                <button type="button" onClick={() => setStep(s => s + 1)}
                  className="btn-primary px-6 py-2.5 rounded-xl text-sm">
                  Continue →
                </button>
              ) : (
                <button type="submit" disabled={loading}
                  className="btn-primary px-8 py-2.5 rounded-xl text-sm flex items-center gap-2 disabled:opacity-60">
                  {loading ? <><Loader2 size={16} className="animate-spin" /> Submitting...</> : <>Submit Application ✓</>}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
