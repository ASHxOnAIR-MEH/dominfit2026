import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'

const programmes = [
  {
    slug: 'elegance',
    name: 'Domainfit Elegance',
    tagline: 'Foundational daily movement, habit building & guided orientation.',
    features: ['Mon–Fri 35-min live workouts (max 10/batch)', 'Saturday active recovery & Sunday 35-min meditation', 'Initial fitness evaluation & monthly follow-up', 'Fitcoin rewards (+5 workout / +10 meditation)'],
  },
  {
    slug: 'prime',
    name: 'Domainfit Prime',
    tagline: 'Structured clinical coaching with nutrition & metabolic tracking.',
    features: ['Everything in Elegance', 'Customised home-food nutrition plan', 'Weekly coach follow-ups & WhatsApp habit check-ins', 'Parent-clinic facility coordination'],
  },
  {
    slug: 'advanced',
    name: 'Domainfit Advanced',
    tagline: 'Comprehensive multidisciplinary clinical & athletic progression.',
    features: ['Everything in Prime', 'Priority specialist consultations (9-specialty panel)', 'Serial anthropometric & joint-mobility reassessments', 'Longitudinal clinical progress reporting'],
  },
]

export function ProgrammesPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] px-6 pt-24 pb-20 text-[#171717]">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Programmes</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
          Structured around your body and week
        </h1>
        <p className="mt-3 max-w-2xl text-[#626262]">
          Three tiers designed for sustainable progress. Pricing is shared during your free 15-minute orientation.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programmes.map((p) => (
            <div key={p.slug} className="flex flex-col justify-between rounded-2xl border border-[#E8E1E3] bg-[#F5F3F3]/60 p-6">
              <div>
                <h2 className="text-xl font-semibold text-[#800020]">{p.name}</h2>
                <p className="mt-2 text-sm text-[#626262]">{p.tagline}</p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#800020]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E8E1E3]">
                <p className="text-xs text-[#626262] mb-3">Pricing: Pending customer confirmation</p>
                <Link to="/book-demo" className="block w-full rounded-full bg-[#800020] py-2.5 text-center text-sm font-medium text-white hover:bg-[#B91C35]">
                  Book Free Demo
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
