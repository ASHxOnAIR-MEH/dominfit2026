import { useEffect, useRef, useState } from 'react'
import { cubicBezier, motion, useMotionValue, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { CLINICAL_ROLES } from './content/clinicalRoles'
import { FrameCanvas } from './FrameCanvas'
import { buildContinuousReel, chapters, CHAPTER_SVH_DESKTOP, CHAPTER_SVH_MOBILE, frameSets, type Chapter } from './chapters'

const softOut = cubicBezier(0.25, 0.46, 0.45, 0.94)
const gentleOut = cubicBezier(0.25, 0.1, 0.25, 1)
const softIn = cubicBezier(0.32, 0, 0.67, 0)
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
 */
function useTimelineProgress(ref: React.RefObject<HTMLElement | null>) {
  const progress = useMotionValue(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const measure = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const hdr = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 60
      const stageH = window.innerHeight - hdr
      const runway = Math.max(1, rect.height - stageH)
      const p = Math.max(0, Math.min(1, (hdr - rect.top) / runway))
      if (p !== progress.get()) progress.set(p)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    window.addEventListener('orientationchange', schedule, { passive: true })
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('orientationchange', schedule)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, progress])
  return progress
}

interface Offsets { enterY: number; subY: number; exitY: number }

function Line({
  text,
  p,
  enter,
  exit,
  off,
  i,
  ease,
}: {
  text: string
  p: MotionValue<number>
  enter: [number, number]
  exit: [number, number]
  off: Offsets
  i: number
  ease: (t: number) => number
}) {
  const span = enter[1] - enter[0]
  const s = enter[0] + i * span * 0.2
  const e = i === 0 ? enter[0] + span * 0.85 : Math.max(s + 0.0005, enter[1])
  const [ex0, ex1] = exit
  const y = useTransform(p, [s, e, ex0, ex1], [off.enterY, 0, 0, -off.exitY], {
    ease: [ease, linear, softIn],
    clamp: true,
  })
  const opacity = useTransform(p, [s, e, ex0, ex1], [0, 1, 1, 0], {
    ease: [linear, linear, softIn],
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
  off,
  ease,
  children,
}: {
  p: MotionValue<number>
  sub: [number, number]
  exit: [number, number]
  off: Offsets
  ease: (t: number) => number
  children: React.ReactNode
}) {
  const [s0, s1] = sub
  const [ex0, ex1] = exit
  const y = useTransform(p, [s0, s1, ex0, ex1], [off.subY, 0, 0, -off.exitY], {
    ease: [ease, linear, softIn],
    clamp: true,
  })
  const opacity = useTransform(p, [s0, s1, ex0, ex1], [0, 1, 1, 0], {
    ease: [linear, linear, softIn],
    clamp: true,
  })
  return (
    <motion.div className="support" style={{ y, opacity }}>
      {children}
    </motion.div>
  )
}

function Roles({ show }: { show: boolean }) {
  if (!CLINICAL_ROLES.length) {
    return import.meta.env.DEV ? <p className="roles-gap">Dev note: approved clinical roles not supplied — edit src/content/clinicalRoles.ts.</p> : null
  }
  return (
    <ul className="roles" aria-label="Clinical advisory panel roles" data-show={show}>
      {CLINICAL_ROLES.map((r) => <li key={r}>{r}</li>)}
    </ul>
  )
}

function ChapterOverlay({ c, p, mobile, onBook }: { c: Chapter; p: MotionValue<number>; mobile: boolean; onBook: () => void }) {
  const ease = c.ease === 'gentle' ? gentleOut : softOut
  const off: Offsets = {
    enterY: mobile ? 18 : 44,
    subY: mobile ? 14 : 30,
    exitY: mobile ? 18 : 34,
  }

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
  const heroY = useTransform(p, [ex0, ex1], [0, -off.exitY], { ease: softIn, clamp: true })
  const heroO = useTransform(p, [ex0, ex1], [1, 0], { ease: softIn, clamp: true })

  return (
    <div
      className={`overlay pos-${c.textPos} chapter-${c.id}`}
      style={{ ['--top-bg' as string]: c.fit.topBg }}
    >
      {c.scrim && <motion.div className="scrim" aria-hidden="true" style={{ opacity: scrimOpacity }} />}
      {c.hero ? (
        <motion.div className="copy" style={{ y: heroY, opacity: heroO, pointerEvents: pe }}>
          <h2 className="headline" aria-label={c.title.join(' ')}>
            {c.title.map((t) => <span className="line-static" key={t}>{t}</span>)}
          </h2>
          <div className="support">
            <p>{c.copy}</p>
            {c.cta && <button type="button" className="btn" onClick={onBook}>Book 15 min free Orientation</button>}
          </div>
        </motion.div>
      ) : (
        <motion.div className="copy" style={{ pointerEvents: pe }}>
          <h2 className="headline" aria-label={c.title.join(' ')}>
            {c.title.map((t, i) => (
              <Line key={t} text={t} p={p} enter={c.enter} exit={c.exit} off={off} i={i} ease={ease} />
            ))}
          </h2>
          <SubBlock p={p} sub={c.sub} exit={c.exit} off={off} ease={ease}>
            <p>{c.copy}</p>
            {c.n === 10 && <Roles show />}
          </SubBlock>
        </motion.div>
      )}
    </div>
  )
}

export function StillChapter({ c, onBook }: { c: Chapter; onBook: () => void }) {
  const set = frameSets[c.folder]
  const idx = Math.round(c.still * (set.count - 1))
  const { fit } = c
  return (
    <section
      className={`chapter-still pos-${c.textPos}`}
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
        <div className="frame">
          <img
            className="frame__poster"
            src={set.urls[idx]}
            alt={`${c.title.join(' ')} illustration`}
            width={set.width}
            height={set.height}
            loading={c.n === 1 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      </div>
      {c.scrim && <div className="scrim" aria-hidden="true" />}
      <div className="copy">
        <h2 id={`h-${c.id}`} className="headline">
          {c.title.map((t) => <span className="line-static" key={t}>{t}</span>)}
        </h2>
        <div className="support">
          <p>{c.copy}</p>
          {c.cta && <button type="button" className="btn" onClick={onBook}>Book 15 min free Orientation</button>}
          {c.n === 10 && <Roles show />}
        </div>
      </div>
    </section>
  )
}

export function CinematicExperience({ staticMode, onBook }: { staticMode?: boolean; onBook: () => void }) {
  if (staticMode) {
    return (
      <>
        {chapters.map((c) => <StillChapter key={c.id} c={c} onBook={onBook} />)}
      </>
    )
  }
  return <ContinuousStage onBook={onBook} />
}

function ContinuousStage({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const mobile = useMedia('(max-width: 820px)')
  const progress = useTimelineProgress(ref)
  const [reel] = useState(() => buildContinuousReel())
  const sliceSvh = mobile ? CHAPTER_SVH_MOBILE : CHAPTER_SVH_DESKTOP

  return (
    <div
      ref={ref}
      className="experience"
      style={{
        ['--slice' as string]: sliceSvh,
        ['--chapters' as string]: chapters.length,
        ['--top-bg' as string]: reel.waypoints[0]?.fit.topBg ?? '#fbf1e7',
        ['--bot-bg' as string]: reel.waypoints[0]?.fit.botBg ?? '#f3e3ca',
      }}
    >
      {/* Equal-length navigation & scroll markers (zero visual page-breakers) */}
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

      <div className="stage">
        <div className="art">
          <FrameCanvas
            urls={reel.urls}
            width={reel.width}
            height={reel.height}
            waypoints={reel.waypoints}
            progress={progress}
            sectionRef={ref}
            label="Domain Fit continuous wellness transformation journey"
          />
        </div>
        {chapters.map((c) => (
          <ChapterOverlay key={c.id} c={c} p={progress} mobile={mobile} onBook={onBook} />
        ))}
      </div>
    </div>
  )
}
