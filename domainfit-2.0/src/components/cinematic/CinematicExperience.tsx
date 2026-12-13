import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { chapters, sceneManifest, type ChapterConfig } from '../../content/chapters'
import { FrameCanvas } from './FrameCanvas'

function CinematicChapter({ ch }: { ch: ChapterConfig }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scene = sceneManifest[String(ch.n)]

  const textOpacity = useTransform(scrollYProgress, [0, 0.1, 0.72, 0.9], [0, 1, 1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.1, 0.72, 0.9], [28, 0, 0, -24])

  return (
    <section ref={ref} id={ch.id} className="relative h-[340svh] w-full bg-[#171717]">
      <div className="sticky top-16 h-[calc(100svh-4rem)] w-full overflow-hidden">
        {scene?.urls?.length ? (
          <FrameCanvas
            urls={scene.urls}
            progress={scrollYProgress}
            focusX={ch.focusX}
            focusY={ch.focusY}
            priority={ch.n <= 2}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#650D1D] to-[#171717]" />
        )}

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="absolute inset-0 flex items-center px-6 md:px-16"
        >
          <div
            className="max-w-xl text-[#171717]"
            style={{
              WebkitTextStroke: '0.5px rgba(255, 255, 255, 0.7)',
              textShadow: '0 1px 8px rgba(255, 255, 255, 0.55)',
            }}
          >
            <h2 className="text-3xl font-semibold tracking-tight leading-tight md:text-5xl">
              {ch.lines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
            {ch.copy && (
              <p className="mt-4 text-base text-[#171717]/80 md:text-lg">{ch.copy}</p>
            )}
            {(ch.cta || ch.secondaryCta) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {ch.cta && (
                  <Link
                    to={ch.cta.to}
                    className="rounded-full bg-[#800020] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#B91C35]"
                  >
                    {ch.cta.label}
                  </Link>
                )}
                {ch.secondaryCta && (
                  <Link
                    to={ch.secondaryCta.to}
                    className="rounded-full border border-[#171717]/30 bg-white/75 px-6 py-3 text-sm font-medium text-[#171717] backdrop-blur-sm transition hover:bg-white"
                  >
                    {ch.secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function CinematicExperience() {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const s1 = sceneManifest['1']?.urls ?? []
    const s2 = (sceneManifest['2']?.urls ?? []).slice(0, 24)
    const posters = Object.values(sceneManifest)
      .map((s) => s.urls?.[0])
      .filter(Boolean)
    const urls = Array.from(new Set([...s1, ...s2, ...posters]))

    if (!urls.length) {
      setProgress(100)
      setReady(true)
      return
    }

    let loaded = 0
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setProgress(100)
      setTimeout(() => setReady(true), 250)
    }

    const timer = window.setTimeout(finish, 6000)

    urls.forEach((src) => {
      const img = new Image()
      img.decoding = 'async'
      const onDone = () => {
        loaded += 1
        const pct = Math.min(100, Math.round((loaded / urls.length) * 100))
        setProgress(pct)
        if (loaded >= urls.length) {
          window.clearTimeout(timer)
          finish()
        }
      }
      img.onload = onDone
      img.onerror = onDone
      img.src = src
    })

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="w-full">
      <AnimatePresence>
        {!ready && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] px-6 text-[#171717]"
          >
            <span className="text-3xl font-bold tracking-tight text-[#800020]">domainfit</span>
            <p className="mt-2 text-xs font-medium uppercase tracking-widest text-[#626262]">
              Loading cinematic experience · {progress}%
            </p>
            <div className="mt-5 h-1.5 w-56 overflow-hidden rounded-full bg-[#E8E1E3]">
              <div
                className="h-full rounded-full bg-[#800020] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {chapters.map((ch) => (
        <CinematicChapter key={ch.n} ch={ch} />
      ))}
    </div>
  )
}
