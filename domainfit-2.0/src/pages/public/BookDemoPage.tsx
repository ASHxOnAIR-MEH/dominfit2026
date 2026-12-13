import { useState } from 'react'

export function BookDemoPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [programme, setProgramme] = useState('Domainfit Prime')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !consent) return
    const msg = encodeURIComponent(
      `Hello Domainfit, I would like to book a free 15-minute orientation.\nName: ${name}\nPhone: ${phone}\nCity: ${city || 'N/A'}\nProgramme Interest: ${programme}`
    )
    window.open(`https://wa.me/918281980653?text=${msg}`, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-6 pt-24 pb-20 text-[#171717]">
      <div className="mx-auto max-w-xl rounded-2xl border border-[#E8E1E3] bg-[#F5F3F3]/50 p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Free Orientation</p>
        <h1 className="mt-2 text-3xl font-semibold">Book your 15-minute demo</h1>
        <p className="mt-2 text-sm text-[#626262]">
          Connect with our team on WhatsApp (+91 82819 80653) to schedule your orientation.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Full Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-[#E8E1E3] bg-white px-3.5 py-2.5 text-sm" placeholder="Arjun Nair" />
          </div>
          <div>
            <label className="block text-sm font-medium">Phone / WhatsApp Number *</label>
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded-lg border border-[#E8E1E3] bg-white px-3.5 py-2.5 text-sm" placeholder="+91 98765 43210" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">City</label>
              <input value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 w-full rounded-lg border border-[#E8E1E3] bg-white px-3.5 py-2.5 text-sm" placeholder="Kochi" />
            </div>
            <div>
              <label className="block text-sm font-medium">Programme Interest</label>
              <select value={programme} onChange={(e) => setProgramme(e.target.value)} className="mt-1 w-full rounded-lg border border-[#E8E1E3] bg-white px-3.5 py-2.5 text-sm">
                <option>Domainfit Elegance</option>
                <option>Domainfit Prime</option>
                <option>Domainfit Advanced</option>
              </select>
            </div>
          </div>
          <label className="flex items-start gap-2.5 text-xs text-[#626262]">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
            <span>I consent to Domainfit contacting me via WhatsApp or phone for orientation scheduling.</span>
          </label>
          <button type="submit" className="w-full rounded-full bg-[#800020] py-3 text-sm font-medium text-white hover:bg-[#B91C35]">
            Continue to WhatsApp Booking
          </button>
          {submitted && (
            <p className="rounded-lg bg-[#FCEEF0] p-3 text-xs text-[#650D1D]">
              WhatsApp draft opened. Note: Backend CRM persistence is scheduled for Phase 7.
            </p>
          )}
        </form>
      </div>
    </main>
  )
}
