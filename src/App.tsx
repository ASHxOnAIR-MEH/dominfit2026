import { useCallback, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { LOGO_SRC } from './config'
import { BookingModal } from './BookingModal'
import { chapters, frameSets } from './chapters'
import { ChapterView } from './Chapter'

/** Signature rounded-triangle "o" glyph matching the supplied Domain Fit reference logo. */
function TriangleOGlyph() {
  return (
    <svg className="brand-o" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M50 8C66 8 79 26 88 46C95 62 97 75 89 84C80 93 65 94 50 94C35 94 20 93 11 84C3 75 5 62 12 46C21 26 34 8 50 8ZM50 31C42 31 35 41 29.5 52C25 61 24 67.5 28.5 72C33 76.5 41.5 77 50 77C58.5 77 67 76.5 71.5 72C76 67.5 75 61 70.5 52C65 41 58 31 50 31Z"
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
        {chapters.map((c) => <ChapterView key={c.id} c={c} staticMode={staticMode} onBook={openBooking} />)}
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
              loading="lazy"
              decoding="async"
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
