import { Fragment, memo, useEffect, useRef, useState } from 'react'
import { cubicBezier, motion, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { CLINICAL_ROLES } from './content/clinicalRoles'
import { FrameCanvas, StaticFrameCanvas } from './FrameCanvas'
import { buildContinuousReel, chapters, CHAPTER_SVH_DESKTOP, CHAPTER_SVH_MOBILE, frameSets, type Chapter } from './chapters'

const editorialOut = cubicBezier(0.22, 1, 0.36, 1)
const gentleOut = cubicBezier(0.25, 0.1, 0.25, 1)
const softExit = cubicBezier(0.32, 0, 0.67, 0)
const linear = (t: number) => t

function useMedia(q: string) {
  const [m, setM] = useState(() => (typeof window === 'undefined' ? false : window.matchMedia(q).matches))
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

/**
 * Live sticky-stage scroll progress (0..1) across the entire 10-chapter continuous runway.
 * Computes exact effective scroll distance from the actual sticky stage height and top offset
 * (immune to 1px border mismatch and mobile browser URL-bar innerHeight vs 100svh drift).
 * Avoids DOM queries and layout-thrashing reads on the scroll hot path.
 */
function useTimelineProgress(
  expRef: React.RefObject<HTMLElement | null>,
  stageRef: React.RefObject<HTMLElement | null>,
  progress: MotionValue<number>,
) {
  useEffect(() => {
    const expEl = expRef.current
    const stageEl = stageRef.current
    if (!expEl || !stageEl) return
    let raf = 0
    let stickyTop = 0
    let effectiveScrollDistance = 1

    const syncGeometry = () => {
      const topCss = parseFloat(getComputedStyle(stageEl).top)
      stickyTop = Number.isFinite(topCss) ? topCss : 0
      const stageH = stageEl.getBoundingClientRect().height
      const expH = expEl.getBoundingClientRect().height
      effectiveScrollDistance = Math.max(1, expH - stageH)
    }

    const measure = () => {
      raf = 0
      const rectTop = expEl.getBoundingClientRect().top
      const p = Math.max(0, Math.min(1, (stickyTop - rectTop) / effectiveScrollDistance))
      if (p !== progress.get()) progress.set(p)
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    const onResize = () => {
      syncGeometry()
      schedule()
    }

    syncGeometry()
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onResize, { passive: true })
    const ro = new ResizeObserver(onResize)
    ro.observe(expEl)
    ro.observe(stageEl)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [expRef, stageRef, progress])
}

/** Resolve active visible chapter index (1..10, or 0 during inter-chapter transitions) for a11y & dock. */
function resolveActiveChapter(p: number): number {
  for (const c of chapters) {
    if (c.hero) {
      if (p <= c.exit[1]) return c.n
    } else if (p >= c.enter[0] && p <= c.exit[1]) {
      return c.n
    }
  }
  return 0
}

function Eyebrow({
  text,
  p,
  enter,
  exit,
  ease,
}: {
  text: string
  p: MotionValue<number>
  enter: [number, number]
  exit: [number, number]
  ease: (t: number) => number
}) {
  const s = Math.max(0, enter[0] - 0.004)
  const e = Math.max(s + 0.001, enter[1] - 0.002)
  const [ex0, ex1] = exit
  const y = useTransform(p, [s, e, ex0, ex1], [8, 0, 0, -8], {
    ease: [ease, linear, softExit],
    clamp: true,
  })
  const opacity = useTransform(p, [s, e, ex0, ex1], [0, 1, 1, 0], {
    ease: [linear, linear, softExit],
    clamp: true,
  })
  return (
    <motion.p className="eyebrow" style={{ y, opacity }}>
      {text}
    </motion.p>
  )
}

function Line({
  text,
  p,
  enter,
  exit,
  i,
  ease,
}: {
  text: string
  p: MotionValue<number>
  enter: [number, number]
  exit: [number, number]
  i: number
  ease: (t: number) => number
}) {
  const span = enter[1] - enter[0]
  const s = enter[0] + i * span * 0.18
  const e = i === 0 ? enter[0] + span * 0.85 : Math.max(s + 0.0005, enter[1])
  const [ex0, ex1] = exit
  // Restrained editorial choreography: Headline 12px -> 0 on enter, 0 -> -10px on exit
  const y = useTransform(p, [s, e, ex0, ex1], [12, 0, 0, -10], {
    ease: [ease, linear, softExit],
    clamp: true,
  })
  const opacity = useTransform(p, [s, e, ex0, ex1], [0, 1, 1, 0], {
    ease: [linear, linear, softExit],
    clamp: true,
  })
  return (
    <span className="line">
      <motion.span className="line__inner" style={{ y, opacity }}>{text}</motion.span>
    </span>
  )
}

function SubBlock({
  p,
  sub,
  exit,
  ease,
  children,
}: {
  p: MotionValue<number>
  sub: [number, number]
  exit: [number, number]
  ease: (t: number) => number
  children: React.ReactNode
}) {
  const [s0, s1] = sub
  const [ex0, ex1] = exit
  // Restrained body choreography: 8px -> 0 on enter, 0 -> -8px on exit
  const y = useTransform(p, [s0, s1, ex0, ex1], [8, 0, 0, -8], {
    ease: [ease, linear, softExit],
    clamp: true,
  })
  const opacity = useTransform(p, [s0, s1, ex0, ex1], [0, 1, 1, 0], {
    ease: [linear, linear, softExit],
    clamp: true,
  })
  return (
    <motion.div className="support" style={{ y, opacity }}>
      {children}
    </motion.div>
  )
}

function Roles({ show }: { show: boolean }) {
  if (!CLINICAL_ROLES.length) return null
  return (
    <ul className="roles" aria-label="Clinical advisory panel roles" data-show={show}>
      {CLINICAL_ROLES.map((r) => <li key={r}>{r}</li>)}
    </ul>
  )
}

const ChapterOverlay = memo(function ChapterOverlay({
  c,
  p,
  isActive,
  onBook,
}: {
  c: Chapter
  p: MotionValue<number>
  isActive: boolean
  onBook: () => void
}) {
  const ease = c.ease === 'gentle' ? gentleOut : editorialOut

  const scrimOpacity = useTransform(
    p,
    c.hero ? [0, c.exit[0], c.exit[1]] : [c.enter[0], c.enter[1], c.exit[0], c.exit[1]],
    c.hero ? [1, 1, 0] : [0, 1, 1, 0],
    { clamp: true },
  )

  const pe = useTransform(p, (v) =>
    c.hero
      ? (v <= c.exit[1] ? 'auto' : 'none')
      : (v >= c.enter[0] && v <= c.exit[1] ? 'auto' : 'none'),
  )

  const [ex0, ex1] = c.exit
  const heroY = useTransform(p, [ex0, ex1], [0, -10], { ease: softExit, clamp: true })
  const heroO = useTransform(p, [ex0, ex1], [1, 0], { ease: softExit, clamp: true })
  const scrollHintO = useTransform(p, [0, 0.032], [1, 0], { clamp: true })

  return (
    <div
      className={`overlay pos-${c.textPos} chapter-${c.id}`}
      style={{ ['--top-bg' as string]: c.fit.topBg }}
      aria-hidden={!isActive}
      inert={!isActive ? true : undefined}
    >
      {c.scrim && <motion.div className="scrim" aria-hidden="true" style={{ opacity: scrimOpacity }} />}

      {c.hero ? (
        <>
          {/* Outer .copy handles static CSS positioning; inner motion.div animates exit cleanly without overwriting translateY(-50%) */}
          <div className="copy">
            <motion.div className="copy__inner" style={{ y: heroY, opacity: heroO, pointerEvents: pe }}>
              <p className="eyebrow">{c.eyebrow}</p>
              <h1 className="headline">
                {c.title.map((t, i) => (
                  <Fragment key={t}>
                    {i > 0 && <span className="sr-space">{' '}</span>}
                    <span className="line-static">{t}</span>
                  </Fragment>
                ))}
              </h1>
              <div className="support">
                <p>{c.copy}</p>
                {c.cta && (
                  <div className="hero-actions">
                    <button type="button" className="btn btn--primary" onClick={onBook}>
                      Book Free 15-Min Orientation
                    </button>
                    <p className="hero-meta">Free 15-minute online call from home · No obligation</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
          <motion.div className="scroll-cue" aria-hidden="true" style={{ opacity: scrollHintO }}>
            <span>Scroll to explore</span>
            <span className="scroll-cue__line" />
          </motion.div>
        </>
      ) : (
        <div className="copy">
          <motion.div className="copy__inner" style={{ pointerEvents: pe }}>
            <Eyebrow text={c.eyebrow} p={p} enter={c.enter} exit={c.exit} ease={ease} />
            <h2 className="headline">
              {c.title.map((t, i) => (
                <Fragment key={t}>
                  {i > 0 && <span className="sr-space">{' '}</span>}
                  <Line text={t} p={p} enter={c.enter} exit={c.exit} i={i} ease={ease} />
                </Fragment>
              ))}
            </h2>
            <SubBlock p={p} sub={c.sub} exit={c.exit} ease={ease}>
              <p>{c.copy}</p>
              {c.n === 10 && <Roles show />}
            </SubBlock>
          </motion.div>
        </div>
      )}
    </div>
  )
})

/** Minimal mobile bottom-dock wayfinder — quiet chapter cue + 5-segment progress dots. */
const MobileDock = memo(function MobileDock({ activeN }: { activeN: number }) {
  const ch = chapters.find((c) => c.n === activeN)
  const isSunlit = activeN === 9
  const activeGroup = activeN > 0 ? Math.min(4, Math.floor((activeN - 1) / 2)) : -1
  return (
    <div className={`mobile-dock${isSunlit ? ' mobile-dock--sun' : ''}`} aria-hidden="true" data-show={activeN > 0 ? '1' : '0'}>
      <span className="mobile-dock__cue">
        {ch?.dockCue ?? ''}
        {activeN === 1 && <span className="mobile-dock__dash" />}
      </span>
      <span className="mobile-dock__dots">
        {[0, 1, 2, 3, 4].map((d) => (
          <i key={d} className={d === activeGroup ? 'is-on' : undefined} />
        ))}
      </span>
    </div>
  )
})

export function StillChapter({ c, onBook }: { c: Chapter; onBook: () => void }) {
  const set = frameSets[c.folder]
  const idx = Math.round(c.still * (set.count - 1))
  const { fit } = c
  const Heading = c.hero ? 'h1' : 'h2'

  return (
    <section
      className={`chapter-still pos-${c.textPos} chapter-${c.id}`}
      id={c.anchor?.id ?? c.id}
      aria-labelledby={`h-${c.id}`}
      style={{
        ['--top-bg' as string]: fit.topBg,
        ['--bot-bg' as string]: fit.botBg,
        ['--wx' as string]: `${fit.wideX * 100}%`,
        ['--py' as string]: `${fit.portraitY * 100}%`,
      }}
    >
      <div className="art">
        <StaticFrameCanvas
          src={set.urls[idx]}
          width={set.width}
          height={set.height}
          fit={fit}
          label={`${c.title.join(' ')} illustration`}
          priority={c.n === 1}
        />
      </div>
      {c.scrim && <div className="scrim" aria-hidden="true" />}
      <div className="copy">
        <div className="copy__inner">
          <p className="eyebrow">{c.eyebrow}</p>
          <Heading id={`h-${c.id}`} className="headline">
            {c.title.map((t, i) => (
              <Fragment key={t}>
                {i > 0 && <span className="sr-space">{' '}</span>}
                <span className="line-static">{t}</span>
              </Fragment>
            ))}
          </Heading>
          <div className="support">
            <p>{c.copy}</p>
            {c.cta && (
              <div className="hero-actions">
                <button type="button" className="btn btn--primary" onClick={onBook}>
                  Book Free 15-Min Orientation
                </button>
                <p className="hero-meta">Free 15-minute online call from home · No obligation</p>
              </div>
            )}
            {c.n === 10 && <Roles show />}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CinematicExperience({
  staticMode,
  progress,
  onBook,
}: {
  staticMode?: boolean
  progress: MotionValue<number>
  onBook: () => void
}) {
  useEffect(() => {
    if (staticMode) progress.set(0)
  }, [staticMode, progress])

  if (staticMode) {
    return (
      <>
        {chapters.map((c) => <StillChapter key={c.id} c={c} onBook={onBook} />)}
      </>
    )
  }
  return <ContinuousStage progress={progress} onBook={onBook} />
}

function ContinuousStage({ progress, onBook }: { progress: MotionValue<number>; onBook: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const mobile = useMedia('(max-width: 820px)')
  useTimelineProgress(ref, stageRef, progress)
  const [reel] = useState(() => buildContinuousReel())
  const [activeN, setActiveN] = useState(() => resolveActiveChapter(progress.get()))
  const sliceSvh = mobile ? CHAPTER_SVH_MOBILE : CHAPTER_SVH_DESKTOP

  useEffect(() => {
    setActiveN(resolveActiveChapter(progress.get()))
    return progress.on('change', (v) => {
      const next = resolveActiveChapter(v)
      setActiveN((prev) => (prev === next ? prev : next))
    })
  }, [progress])

  return (
    <div
      ref={ref}
      className="experience"
      style={{
        ['--slice' as string]: sliceSvh,
        ['--chapters' as string]: chapters.length,
        ['--top-bg' as string]: reel.waypoints[0]?.fit.topBg ?? '#FCF3EA',
        ['--bot-bg' as string]: reel.waypoints[0]?.fit.botBg ?? '#F9E7CF',
      }}
    >
      {/* Equal-length scroll slices preserving equal scroll distance per animation second */}
      <div className="slices" aria-hidden="true">
        {chapters.map((c) => (
          <div key={c.id} id={c.id} className="chapter-slice" />
        ))}
      </div>
      {chapters.map((c) =>
        c.anchor ? (
          <span
            key={c.anchor.id}
            id={c.anchor.id}
            className="anchor"
            style={{ top: `calc((100% - var(--stageH)) * ${c.anchor.at})` }}
          />
        ) : null,
      )}

      <div ref={stageRef} className="stage">
        <div className="art">
          <FrameCanvas
            urls={reel.urls}
            width={reel.width}
            height={reel.height}
            waypoints={reel.waypoints}
            progress={progress}
            sectionRef={ref}
            label="domainfit continuous wellness story illustration"
          />
        </div>
        {chapters.map((c) => (
          <ChapterOverlay key={c.id} c={c} p={progress} isActive={activeN === c.n} onBook={onBook} />
        ))}
        <MobileDock activeN={activeN} />
      </div>
    </div>
  )
}
