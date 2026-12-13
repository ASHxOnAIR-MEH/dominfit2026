import { useState } from 'react'
import { CheckCircle2, AlertCircle, Award, ClipboardList } from 'lucide-react'

export function CoachOS() {
  const [presentIds, setPresentIds] = useState<string[]>([])
  const [queue, setQueue] = useState<'today' | 'tomorrow' | 'future'>('today')

  const roster = [
    { id: 'DF-1042', name: 'Arjun Nair', level: 'Level 3', alert: false },
    { id: 'DF-1088', name: 'Meera Menon', level: 'Level 4', alert: true },
    { id: 'DF-1103', name: 'Rahul Varma', level: 'Level 2', alert: false },
  ]

  return (
    <main className="min-h-screen bg-[#F5F3F3] pt-20 pb-16 text-[#171717]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-[#E8E1E3] pb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Layer 2 · Personal Coach OS</p>
          <h1 className="mt-1 text-2xl font-semibold">Coach Motivation & Batch Workspace</h1>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="text-xs text-[#626262]">Career Level</div>
            <div className="mt-1 text-xl font-semibold text-[#800020]">Level 5 Coach</div>
          </div>
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="text-xs text-[#626262]">Assigned Domainers</div>
            <div className="mt-1 text-xl font-semibold">18</div>
          </div>
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="text-xs text-[#626262]">Retention Rate</div>
            <div className="mt-1 text-xl font-semibold">94%</div>
          </div>
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#626262]">
              <span>Accrued Incentives</span><Award className="h-4 w-4 text-[#800020]" />
            </div>
            <div className="mt-1 text-xl font-semibold">₹4,500</div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#E8E1E3] bg-white p-6">
            <h2 className="text-lg font-semibold">06:30 AM IST Batch · One-Tap Attendance (+5 Fitcoins)</h2>
            <div className="mt-4 space-y-3">
              {roster.map((m) => {
                const present = presentIds.includes(m.id)
                return (
                  <div key={m.id} className="flex items-center justify-between rounded-xl border border-[#E8E1E3] p-4">
                    <div>
                      <div className="flex items-center gap-2 font-medium">
                        {m.name}
                        {m.alert && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEEF0] px-2 py-0.5 text-[11px] text-[#A6192E]">
                            <AlertCircle className="h-3 w-3" /> 2-Day Absence
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#626262]">{m.id} · {m.level}</div>
                    </div>
                    <button
                      onClick={() => setPresentIds((p) => (p.includes(m.id) ? p : [...p, m.id]))}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium ${
                        present ? 'bg-emerald-700 text-white' : 'bg-[#800020] text-white hover:bg-[#B91C35]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {present ? 'Present (+5 FC)' : 'Mark Present'}
                    </button>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-[#E8E1E3] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2"><ClipboardList className="h-4 w-4 text-[#800020]" /> Follow-Up Queues</h2>
              <div className="flex gap-1.5">
                {(['today', 'tomorrow', 'future'] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => setQueue(q)}
                    className={`rounded-full px-3 py-1 text-xs capitalize ${queue === q ? 'bg-[#800020] text-white' : 'bg-[#F5F3F3] text-[#626262]'}`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="rounded-lg bg-[#F5F3F3] p-3">
                <div className="font-medium">Arjun Nair — {queue === 'today' ? 'Weekly Follow-Up Due' : queue === 'tomorrow' ? 'Monthly Reassessment Prep' : 'Level 4 Promotion Check'}</div>
                <div className="text-xs text-[#626262]">5/5 Daily Habits assigned · Parent Clinic: Direct Domainfit</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
