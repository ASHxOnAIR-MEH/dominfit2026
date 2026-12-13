import { useState } from 'react'
import { Users, Calendar, Building2, Coins, AlertTriangle, BarChart3 } from 'lucide-react'

const tabs = [
  { id: 'overview', label: 'Overview & 7 PM Report', icon: BarChart3 },
  { id: 'crm', label: 'CRM Funnel', icon: Users },
  { id: 'batches', label: '35-Min Batches', icon: Calendar },
  { id: 'clinics', label: 'Partner Clinics', icon: Building2 },
  { id: 'fitcoins', label: 'Fitcoin Desk', icon: Coins },
] as const

export function AdminOS() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('overview')
  const [redeemedIds, setRedeemedIds] = useState<string[]>([])

  const kpis = [
    { label: 'Active Domainers', value: '142', note: 'Synthetic preview' },
    { label: 'Active Coaches (L1–L8)', value: '14', note: '8-level ladder' },
    { label: 'Partner Clinics', value: '6', note: 'White-label enabled' },
    { label: '2-Day Absence Alerts', value: '3', note: 'Action required', alert: true },
  ]

  const fitcoinRows = [
    { id: 'DF-1042', name: 'Arjun Nair', balance: 245, status: 'Eligible' },
    { id: 'DF-1088', name: 'Meera Menon', balance: 410, status: 'Eligible' },
    { id: 'DF-1103', name: 'Rahul Varma', balance: 120, status: 'Eligible' },
  ]

  return (
    <main className="min-h-screen bg-[#F5F3F3] pt-20 pb-16 text-[#171717]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E1E3] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Layer 1 · Admin & Manager OS</p>
            <h1 className="mt-1 text-2xl font-semibold">Operations Control</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
                    tab === t.id ? 'bg-[#800020] text-white' : 'bg-white text-[#171717] border border-[#E8E1E3] hover:border-[#800020]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-[#E8E1E3] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#626262]">{k.label}</p>
                {k.alert && <AlertTriangle className="h-4 w-4 text-[#A6192E]" />}
              </div>
              <p className="mt-2 text-2xl font-semibold">{k.value}</p>
              <p className="mt-1 text-xs text-[#626262]">{k.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[#E8E1E3] bg-white p-6">
          {tab === 'overview' && (
            <div>
              <h2 className="text-lg font-semibold">Daily Telecalling & Orientation Report (07:00 PM IST)</h2>
              <p className="mt-1 text-sm text-[#626262]">Enquiry → Discussed → Orientation Booked → Orientation Attended → 1st Payment</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-5">
                {[
                  ['Enquiries', '28'],
                  ['Calls Done', '24'],
                  ['Discussed', '19'],
                  ['Booked', '11'],
                  ['Attended', '9'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-[#F5F3F3] p-4 text-center">
                    <div className="text-xl font-semibold text-[#800020]">{v}</div>
                    <div className="text-xs text-[#626262]">{k}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'crm' && (
            <div>
              <h2 className="text-lg font-semibold">CRM Lifecycle Pipeline</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E8E1E3] text-xs text-[#626262]">
                    <tr><th className="py-2">Lead</th><th>Source</th><th>Stage</th><th>Next Follow-up</th></tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E1E3]">
                    <tr><td className="py-3 font-medium">Arjun Nair</td><td>Instagram</td><td>Active Domainer</td><td>Weekly Review</td></tr>
                    <tr><td className="py-3 font-medium">Sneha Pillai</td><td>Kochi Ortho Clinic</td><td>Orientation Booked</td><td>Today 7:00 PM IST</td></tr>
                    <tr><td className="py-3 font-medium">Vikram Das</td><td>Website Demo</td><td>Discussed</td><td>Tomorrow 11:00 AM IST</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'batches' && (
            <div>
              <h2 className="text-lg font-semibold">35-Minute Mon–Fri Workout Batches (Max 10 / Slot)</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {[
                  { slot: '06:30 AM IST', level: 'Level 3', coach: 'Coach Adith', count: '9 / 10' },
                  { slot: '07:15 AM IST', level: 'Level 5', coach: 'Coach Adith', count: '10 / 10 (Overflow ready)' },
                  { slot: '06:00 PM IST', level: 'Level 2', coach: 'Coach Nithin', count: '7 / 10' },
                ].map((b) => (
                  <div key={b.slot} className="rounded-xl border border-[#E8E1E3] p-4">
                    <div className="text-sm font-semibold text-[#800020]">{b.slot}</div>
                    <div className="mt-1 text-xs text-[#626262]">{b.level} · {b.coach}</div>
                    <div className="mt-2 text-xs font-medium">{b.count}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'clinics' && (
            <div>
              <h2 className="text-lg font-semibold">Partner Clinic Registry & White-Label Split</h2>
              <p className="mt-1 text-sm text-[#626262]">Clinic-tagged Domainers see only their parent clinic branding and use parent-clinic medical/lab facilities first.</p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-lg border border-[#E8E1E3] p-4">
                  <div><span className="font-semibold">Heracles Partner Clinic — Kochi</span><div className="text-xs text-[#626262]">Facilities: Physician, Blood Lab, ECG, Physio</div></div>
                  <span className="rounded-full bg-[#FCEEF0] px-3 py-1 text-xs font-medium text-[#800020]">White-Label Active</span>
                </div>
              </div>
            </div>
          )}

          {tab === 'fitcoins' && (
            <div>
              <h2 className="text-lg font-semibold">Fitcoin Redemption Desk (1 Fitcoin = ₹1)</h2>
              <div className="mt-4 space-y-3">
                {fitcoinRows.map((r) => {
                  const done = redeemedIds.includes(r.id)
                  return (
                    <div key={r.id} className="flex items-center justify-between rounded-lg border border-[#E8E1E3] p-4 text-sm">
                      <div>
                        <span className="font-semibold">{r.name}</span> <span className="text-xs text-[#626262]">({r.id})</span>
                        <div className="text-xs text-[#626262]">Balance: {done ? '0' : r.balance} Fitcoins (₹{done ? '0' : r.balance})</div>
                      </div>
                      <button
                        disabled={done}
                        onClick={() => setRedeemedIds((prev) => [...prev, r.id])}
                        className="rounded-full bg-[#800020] px-4 py-1.5 text-xs font-medium text-white disabled:bg-[#E8E1E3] disabled:text-[#626262]"
                      >
                        {done ? 'Redeemed (Reset to 0)' : 'Mark Redeemed'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
