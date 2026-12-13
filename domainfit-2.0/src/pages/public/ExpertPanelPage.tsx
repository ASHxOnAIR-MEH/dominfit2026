import { Link } from 'react-router-dom'
import { Stethoscope } from 'lucide-react'

const specialties = [
  { role: 'Primary Physician', focus: 'Medical clearance, metabolic screening & longitudinal safety', img: '/cinematic/scene-09/frame-0001.jpg' },
  { role: 'Sports Surgeon', focus: 'Joint integrity, ligamentous stability & return-to-load guidance', img: '/cinematic/scene-03/frame-0030.jpg' },
  { role: 'Physical Medicine & Rehabilitation', focus: 'Functional restoration, posture & neuromuscular control', img: '/cinematic/scene-04/frame-0045.jpg' },
  { role: 'Gynaecologist', focus: 'PCOS, perimenopause, postpartum & hormonal fitness support', img: '/cinematic/scene-09/frame-0040.jpg' },
  { role: 'Endocrinologist', focus: 'Glycemic control, thyroid balance & metabolic risk reduction', img: '/cinematic/scene-08/frame-0020.jpg' },
  { role: 'Cardiologist', focus: 'Cardiovascular risk stratification, BP & exertion clearance', img: '/cinematic/scene-09/frame-0070.jpg' },
  { role: 'Physiotherapist', focus: 'Mobility assessment, pain-free range of motion & corrective loading', img: '/cinematic/scene-03/frame-0080.jpg' },
  { role: 'Sports Psychologist', focus: 'Habit adherence, stress resilience & sustainable motivation', img: '/cinematic/scene-05/frame-0050.jpg' },
  { role: 'Clinical Nutritionist', focus: 'Therapeutic meal planning around everyday home food', img: '/cinematic/scene-06/frame-0040.jpg' },
]

export function ExpertPanelPage() {
  const track = [...specialties, ...specialties]

  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-24 pb-20 text-[#171717]">
      <style>{`
        @keyframes df-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .df-marquee-track {
          display: flex;
          width: max-content;
          animation: df-marquee 42s linear infinite;
        }
        .df-marquee-wrap:hover .df-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <section className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#800020]">
          Clinical Advisory Panel
        </p>
        <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-[#171717] md:text-5xl">
          A multidisciplinary team like you have never seen before!
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#626262]">
          Nine clinical specialties collaborating behind your Personal Coach so every workout, nutrition plan, and reassessment is guided by medical science.
        </p>
      </section>

      {/* Auto-scrolling picture cards */}
      <section className="df-marquee-wrap mt-12 overflow-hidden py-4">
        <div className="df-marquee-track gap-6 px-6">
          {track.map((item, idx) => (
            <article
              key={`${item.role}-${idx}`}
              className="w-72 shrink-0 overflow-hidden rounded-2xl border border-[#E8E1E3] bg-[#F5F3F3] shadow-sm transition hover:border-[#800020]/40"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#171717]">
                <img
                  src={item.img}
                  alt={item.role}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#800020]">
                  <Stethoscope className="h-3 w-3" />
                  Clinical Panel
                </span>
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-[#171717]">{item.role}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#626262]">{item.focus}</p>
                <p className="mt-3 text-xs font-medium text-[#800020]">
                  Clinician profile pending approval
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-6">
        <div className="rounded-2xl border border-[#E8E1E3] bg-[#FCEEF0]/60 p-8 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[#171717]">
              Ready for your 15-minute orientation?
            </h2>
            <p className="mt-1 text-sm text-[#626262]">
              Speak with our team and understand how Domainfit fits your health profile.
            </p>
          </div>
          <Link
            to="/book-demo"
            className="mt-4 inline-block rounded-full bg-[#800020] px-6 py-3 text-sm font-medium text-white hover:bg-[#B91C35] md:mt-0"
          >
            Book Free Demo
          </Link>
        </div>
      </section>
    </main>
  )
}
