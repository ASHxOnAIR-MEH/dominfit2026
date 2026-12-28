import { useCallback, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { LOGO_SRC } from './config'
import { BookingModal } from './BookingModal'
import { frameSets } from './chapters'
import { CinematicExperience } from './Chapter'

/** Signature 3-segment rounded-triangle "o" glyph matching the updated domainfit logo. */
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
  if (LOGO_SRC) return <img src={LOGO_SRC} alt="domainfit" height={30} />
  return (
    <span className="brand-wordmark" aria-label="domainfit">
      <span>d</span>
      <TriangleOGlyph />
      <span>mainfit</span>
    </span>
  )
}

function Header({ onBook }: { onBook: () => void }) {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a className="brand" href="#top" aria-label="Domain Fit home">
        <Brand />
      </a>
      <nav className="nav" aria-label="Primary">
        <a href="#programme" className="nav__link">Programme</a>
        <a href="#panel" className="nav__link">Clinical panel</a>
        <button type="button" onClick={onBook} className="btn btn--small">Book 15 min free Orientation</button>
      </nav>
    </motion.header>
  )
}

export default function App() {
  const [staticMode, setStaticMode] = useState(() =>
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('static') === '1',
  )
  const [bookingOpen, setBookingOpen] = useState(false)
  const openBooking = useCallback(() => setBookingOpen(true), [])
  const closeBooking = useCallback(() => setBookingOpen(false), [])

  return (
    <MotionConfig reducedMotion="never">
      <a className="skip" href="#main">Skip to content</a>
      <Header onBook={openBooking} />
      <main id="main">
        <span id="top" />
        <CinematicExperience staticMode={staticMode} onBook={openBooking} />
        <section id="orientation" className="closing" aria-labelledby="closing-h">
          <div className="closing__copy">
            <p className="closing__eyebrow">Free Online Session</p>
            <h2 id="closing-h" className="headline closing__h">Book 15 min free Orientation.</h2>
            <p className="closing__sub">
              Meet a friendly counsellor online from home, talk through your goals, and see how Domain Fit fits your week.
            </p>
            <button type="button" className="btn btn--large" onClick={openBooking}>
              Book 15 min free Orientation
            </button>
          </div>
          <div className="closing__media">
            <img
              className="closing__img"
              src="/orientation-slide.jpg"
              alt="Online 15-minute orientation session with a friendly counsellor on a laptop"
              width={1920}
              height={1080}
              loading="eager"
            />
          </div>
        </section>
      </main>
      <footer className="footer">
        <span className="brand"><Brand /></span>
        <button type="button" className="motion-toggle" onClick={() => setStaticMode((s) => !s)}>
          {staticMode ? 'Enable scroll animation' : 'Switch to static stills'}
        </button>
      </footer>
      <BookingModal open={bookingOpen} onClose={closeBooking} />
      <span hidden data-frames={Object.keys(frameSets).length} />
    </MotionConfig>
  )
}
