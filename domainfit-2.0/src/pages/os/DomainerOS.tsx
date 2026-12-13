import { useState } from 'react'
import { Flame, Coins, CalendarCheck, FileText } from 'lucide-react'

export function DomainerOS() {
  const [habits, setHabits] = useState([
    { id: 1, title: '3L Water Intake', done: true },
    { id: 2, title: '8,000 Steps', done: true },
    { id: 3, title: 'No Added Sugar', done: false },
    { id: 4, title: '10-Min Post-Dinner Walk', done: false },
    { id: 5, title: '7.5h Sleep Window', done: true },
  ])

  const toggle = (id: number) =>
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)))

  return (
    <main className="min-h-screen bg-[#F5F3F3] pt-20 pb-16 text-[#171717]">
      <div className="mx-auto max-w-4xl px-6">
        <div className="border-b border-[#E8E1E3] pb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Layer 3 · Domainer OS</p>
          <h1 className="mt-1 text-2xl font-semibold">Welcome back, Arjun</h1>
          <p className="text-xs text-[#626262]">Fitness Level 3 · Domainfit Prime · Local Time: IST (UTC+5:30)</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#626262]"><span>Next Session</span><CalendarCheck className="h-4 w-4 text-[#800020]" /></div>
            <div className="mt-2 text-lg font-semibold">Today, 6:30 PM</div>
            <div className="text-xs text-[#626262]">35-Min Live Workout · Coach Adith</div>
          </div>
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#626262]"><span>Fitcoin Wallet</span><Coins className="h-4 w-4 text-[#800020]" /></div>
            <div className="mt-2 text-lg font-semibold">245 Fitcoins</div>
            <div className="text-xs text-[#626262]">Redeemable value: ₹245</div>
          </div>
          <div className="rounded-xl border border-[#E8E1E3] bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#626262]"><span>Weekly Cadence</span><Flame className="h-4 w-4 text-[#800020]" /></div>
            <div className="mt-2 text-lg font-semibold">Mon–Fri · Sat · Sun</div>
            <div className="text-xs text-[#626262]">Workout · Recovery · Meditation</div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E8E1E3] bg-white p-6">
            <h2 className="text-lg font-semibold">Daily Habits (Max 5)</h2>
            <div className="mt-4 space-y-2.5">
              {habits.map((h) => (
                <label key={h.id} className="flex cursor-pointer items-center justify-between rounded-lg border border-[#E8E1E3] p-3 text-sm">
                  <span className={h.done ? 'line-through text-[#626262]' : ''}>{h.title}</span>
                  <input type="checkbox" checked={h.done} onChange={() => toggle(h.id)} />
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#E8E1E3] bg-white p-6">
            <h2 className="text-lg font-semibold flex items-center gap-2"><FileText className="h-4 w-4 text-[#800020]" /> Consultation Notes Folder</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-lg bg-[#F5F3F3] p-3">
                <div className="text-xs font-semibold text-[#800020]">10 Dec 2026 · Clinical Nutritionist (Latest)</div>
                <p className="mt-1 text-xs text-[#626262]">Adjusted dinner protein portion and hydration target to 3L/day.</p>
              </div>
              <div className="rounded-lg bg-[#F5F3F3] p-3">
                <div className="text-xs font-semibold text-[#171717]">01 Dec 2026 · Primary Physician</div>
                <p className="mt-1 text-xs text-[#626262]">Cleared for Level 3 35-minute live workout batch.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
