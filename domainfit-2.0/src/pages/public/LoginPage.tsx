import { Link } from 'react-router-dom'
import { ShieldCheck, Users, Activity, Microscope } from 'lucide-react'

const portals = [
  { title: 'Admin & Manager OS', desc: 'CRM funnel, 35-min batch scheduler, 8-level coach ladder, partner clinics & Fitcoin desk.', to: '/admin', icon: ShieldCheck },
  { title: 'Personal Coach OS', desc: 'Today/Tomorrow queues, batch attendance (+5/+10 Fitcoins), evaluations & red alerts.', to: '/coach', icon: Users },
  { title: 'Domainer OS', desc: 'Weekly schedule, daily habits, progress charts, Fitcoin wallet & consultation folder.', to: '/domainer', icon: Activity },
  { title: 'Restricted Research OS', desc: 'Dr. Ragesh S, MBBS, FSM — longitudinal T0→Tn cohort analytics.', to: '/research', icon: Microscope },
]

export function LoginPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] px-6 pt-24 pb-20 text-[#171717]">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Web Operating System</p>
        <h1 className="mt-2 text-3xl font-semibold">Select Portal</h1>
        <p className="mt-2 text-sm text-[#626262]">
          Interactive OS preview. Role-based Supabase Auth & RLS enforcement will be wired in Phase 7.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {portals.map((p) => {
            const Icon = p.icon
            return (
              <Link key={p.to} to={p.to} className="group rounded-2xl border border-[#E8E1E3] bg-[#F5F3F3]/60 p-6 transition hover:border-[#800020]">
                <Icon className="h-6 w-6 text-[#800020]" />
                <h2 className="mt-4 text-lg font-semibold group-hover:text-[#800020]">{p.title}</h2>
                <p className="mt-1.5 text-sm text-[#626262]">{p.desc}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}
