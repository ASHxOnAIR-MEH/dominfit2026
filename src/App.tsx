import { useCallback, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { LOGO_SRC } from './config'
import { BookingModal } from './BookingModal'
import { chapters, frameSets } from './chapters'
import { ChapterView } from './Chapter'

function Header({ onBook }: { onBook: () => void }) {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a className="brand" href="#top" aria-label="Domain Fit home">
        {LOGO_SRC ? <img src={LOGO_SRC} alt="Domain Fit" height={28} /> : <span className="wordmark">Domain Fit</span>}
      </a>
      <nav className="nav" aria-label="Primary">
        <a href="#programme" className="nav__link">Programme</a>
        <a href="#panel" className="nav__link">Clinical panel</a>
        <button type="button" onClick={onBook} className="btn btn--small">Book free orientation</button>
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
          <h2 id="closing-h" className="headline closing__h">Start with a free 15-minute orientation.</h2>
          <button type="button" className="btn btn--large" onClick={openBooking}>Book free orientation</button>
        </section>
      </main>
      <footer className="footer">
        <span className="wordmark">Domain Fit</span>
        <button type="button" className="motion-toggle" onClick={() => setStaticMode((s) => !s)}>
          {staticMode ? 'Enable scroll animation' : 'Switch to static stills'}
        </button>
      </footer>
      <BookingModal open={bookingOpen} onClose={closeBooking} />
      <span hidden data-frames={Object.keys(frameSets).length} />
    </MotionConfig>
  )
}
