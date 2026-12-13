import { Lock } from 'lucide-react'

export function ResearchOS() {
  return (
    <main className="min-h-screen bg-[#F5F3F3] pt-20 pb-16 text-[#171717]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between border-b border-[#E8E1E3] pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">Layer 4 · Restricted Clinical Research Portal</p>
            <h1 className="mt-1 text-2xl font-semibold">Dr. Ragesh S, MBBS, FSM — Longitudinal Outcomes</h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEEF0] px-3 py-1 text-xs font-medium text-[#800020]">
            <Lock className="h-3.5 w-3.5" /> MFA & Role-Locked
          </span>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E8E1E3] bg-white p-6">
          <h2 className="text-lg font-semibold">Baseline (T0) → Follow-Up (Tn) Cohort Summary</h2>
          <p className="mt-1 text-sm text-[#626262]">
            De-identified longitudinal deltas across BMI, Waist-to-Hip Ratio, HbA1c, Resting Heart Rate, and Fitness Level (1–10).
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E8E1E3] text-xs text-[#626262]">
                <tr><th className="py-2">Cohort Metric</th><th>Baseline (T0)</th><th>Follow-Up (T1)</th><th>Mean Delta</th></tr>
              </thead>
              <tbody className="divide-y divide-[#E8E1E3]">
                <tr><td className="py-3 font-medium">Resting Heart Rate</td><td>78 bpm</td><td>71 bpm</td><td className="text-emerald-700">-7 bpm</td></tr>
                <tr><td className="py-3 font-medium">Waist-to-Hip Ratio</td><td>0.94</td><td>0.89</td><td className="text-emerald-700">-0.05</td></tr>
                <tr><td className="py-3 font-medium">Fitness Level (1–10)</td><td>2.1</td><td>4.3</td><td className="text-emerald-700">+2.2</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}
