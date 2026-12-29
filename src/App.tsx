import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, motion, useMotionValue } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { LOGO_SRC } from './config'
import { BookingModal } from './BookingModal'
import { frameSets } from './chapters'
import { CinematicExperience } from './Chapter'

/** Signature 3-segment rounded-triangle "o" glyph matching the domainfit logo. */
function TriangleOGlyph() {
  return (
    <svg className="brand-o" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        fill="currentColor"
        d="M39 1 C40.4 0.8 41.2 1.6 41.2 3.2 V20.5 C41.2 21.8 40.6 22.8 39.2 23.6 C30 29 23.2 38.5 20.6 56.5 C20.3 58.6 19.6 59.8 18 60.7 L4 68.4 C1.8 69.6 0.4 68.4 0.6 65.5 C1.5 40 15.8 14.5 36.8 1.9 C37.6 1.4 38.3 1.1 39 1 Z"
      />
      <path
        fill="currentColor"
        d="M61 1 C61.7 1.1 62.4 1.4 63.2 1.9 C84.2 14.5 98.5 40 99.4 65.5 C99.6 68.4 98.2 69.6 96 68.4 L82 60.7 C80.4 59.8 79.7 58.6 79.4 56.5 C76.8 38.5 70 29 60.8 23.6 C59.4 22.8 58.8 21.8 58.8 20.5 V3.2 C58.8 1.6 59.6 0.8 61 1 Z"
      />
      <path
        fill="currentColor"
        d="M25.5 77.2 C26.6 76.7 27.8 76.9 29.5 77.7 C36 80.5 42.8 81.5 50 81.5 C57.2 81.5 64 80.5 70.5 77.7 C72.2 76.9 73.4 76.7 74.5 77.2 L87.8 84.8 C89.8 86 89.6 88.2 87.6 89.8 C76.5 97.6 63.5 100 50 100 C36.5 100 23.5 97.6 12.4 89.8 C10.4 88.2 10.2 86 12.2 84.8 Z"
      />
    </svg>
  )
}

function Brand() {
  if (LOGO_SRC) return <img src={LOGO_SRC} alt="domainfit" height={28} />
  return (
    <span className="brand-wordmark" aria-label="domainfit">
      <span>d</span>
      <TriangleOGlyph />
      <span>mainfit</span>
    </span>
  )
}

function Header({
  progress,
  staticMode,
  onBook,
}: {
  progress: MotionValue<number>
  staticMode: boolean
  onBook: () => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [sunlit, setSunlit] = useState(false)

  useEffect(() => {
    const syncFromScroll = () => {
      if (staticMode) {
        setScrolled(window.scrollY > 140)
        setSunlit(false)
        return
      }
      const p = progress.get()
      setScrolled(p > 0.055)
      setSunlit(p >= 0.835 && p <= 0.925)
    }
    syncFromScroll()
    if (staticMode) {
      window.addEventListener('scroll', syncFromScroll, { passive: true })
      return () => window.removeEventListener('scroll', syncFromScroll)
    }
    return progress.on('change', (p) => {
      const nextScrolled = p > 0.055
      const nextSun = p >= 0.835 && p <= 0.925
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled))
      setSunlit((prev) => (prev === nextSun ? prev : nextSun))
    })
  }, [progress, staticMode])

  return (
    <header
      className="site-header"
      data-scrolled={scrolled ? '1' : '0'}
      data-sun={sunlit ? '1' : '0'}
    >
      <div className="site-header__bar">
        <a className="brand" href="#top" aria-label="domainfit home">
          <Brand />
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#programme" className="nav__link">Programme</a>
          <a href="#panel" className="nav__link">Clinical Panel</a>
          <button type="button" onClick={onBook} className="btn btn--header">
            <span className="btn__label-desk">Book Free 15-Min Orientation</span>
            <span className="btn__label-mob">Book Free</span>
          </button>
        </nav>
      </div>
      {!staticMode && (
        <div className="site-header__progress" aria-hidden="true">
          <motion.span className="site-header__progress-fill" style={{ scaleX: progress }} />
        </div>
      )}
    </header>
  )
}

function getInitialStaticMode() {
  if (typeof window === 'undefined') return false
  const param = new URLSearchParams(window.location.search).get('static')
  if (param === '1') return true
  if (param === '0') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const [staticMode, setStaticMode] = useState(getInitialStaticMode)
  const [bookingOpen, setBookingOpen] = useState(false)
  const progress = useMotionValue(0)
  const openBooking = useCallback(() => setBookingOpen(true), [])
  const closeBooking = useCallback(() => setBookingOpen(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell" inert={bookingOpen ? true : undefined}>
        <a className="skip" href="#main">Skip to main story</a>
        <Header progress={progress} staticMode={staticMode} onBook={openBooking} />
        <main id="main">
          <span id="top" />
          <CinematicExperience staticMode={staticMode} progress={progress} onBook={openBooking} />

          <section id="orientation" className="closing" aria-labelledby="closing-h">
            <div className="closing__inner">
              <div className="closing__copy">
                <p className="eyebrow">Take the First Step</p>
                <h2 id="closing-h" className="headline closing__h">
                  Let’s start with a conversation.
                </h2>
                <p className="closing__sub">
                  Speak privately online from home with a domainfit counsellor, talk through your goals, and see whether the programme feels right for&nbsp;you.
                </p>
                <ul className="closing__points">
                  <li>15-minute free online orientation from&nbsp;home</li>
                  <li>One-to-one coaching, guided workouts, nutrition, and weekly&nbsp;meditation</li>
                  <li>Clinical oversight with no obligation or payment&nbsp;required</li>
                </ul>
                <button type="button" className="btn btn--primary closing__cta" onClick={openBooking}>
                  Book Free 15-Min Orientation
                </button>
              </div>
              <div className="closing__media">
                <img
                  className="closing__img"
                  src="/orientation-slide.jpg"
                  alt="Illustration of a domainfit member at home speaking on a laptop with a welcoming counsellor"
                  width={1920}
                  height={1080}
                  loading="eager"
                />
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="footer__inner">
            <div className="footer__brand">
              <a className="brand" href="#top" aria-label="domainfit home"><Brand /></a>
              <p className="footer__meta">Clinically guided personal wellness · An initiative of Heracles Fitness</p>
            </div>
            <div className="footer__actions">
              <a href="#programme" className="footer__link">Programme</a>
              <a href="#panel" className="footer__link">Clinical Panel</a>
              <button type="button" className="motion-toggle" onClick={() => setStaticMode((s) => !s)}>
                {staticMode ? 'Enable scroll animation' : 'Switch to static view'}
              </button>
            </div>
          </div>
        </footer>
      </div>

      <BookingModal open={bookingOpen} onClose={closeBooking} />
      <span hidden data-frames={Object.keys(frameSets).length} />
    </MotionConfig>
  )
}
