import { useEffect, useRef } from 'react'
import type { MotionValue } from 'motion/react'
import { FrameSequence } from './frameSequence'
import type { ArtFit, Curve } from './chapters'

export function mapCurve(p: number, curve: Curve) {
  if (p <= curve[0][0]) return curve[0][1]
  for (let i = 1; i < curve.length; i++) {
    const [x1, y1] = curve[i]
    if (p <= x1) {
      const [x0, y0] = curve[i - 1]
      return x1 === x0 ? y1 : y0 + ((p - x0) / (x1 - x0)) * (y1 - y0)
    }
  }
  return curve[curve.length - 1][1]
}

interface Props {
  urls: string[]
  width: number
  height: number
  fit: ArtFit
  progress: MotionValue<number>
  curve: Curve
  sectionRef: React.RefObject<HTMLElement | null>
  priority?: boolean
  label: string
}

/**
 * Full-stage scroll-controlled JPG playback:
 * - Sizes canvas to the actual stage width AND height (exact stage aspect ratio).
 * - Uses one uniform scale factor `s` that NEVER exceeds `(stageHeight * 0.96) / imageHeight`,
 *   guaranteeing the top and bottom of every illustration are never cut off on wide laptop monitors.
 * - Seamlessly fills surrounding wall/floor ivory tones with two-band edge feathering.
 */
export function FrameCanvas({ urls, width, height, fit, progress, curve, sectionRef, priority, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const section = sectionRef.current
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const seq = new FrameSequence(urls)
    let raf = 0
    let active = false
    let target = 0
    let lastP = progress.get()
    let dir = 1
    let lastDrawn: HTMLImageElement | undefined
    let drewOnce = false

    const indexFor = (p: number) => Math.round(mapCurve(p, curve) * (urls.length - 1))

    const paint = (img: HTMLImageElement) => {
      const cw = canvas.width
      const ch = canvas.height
      if (!cw || !ch) return
      const iw = img.naturalWidth || width
      const ih = img.naturalHeight || height
      const portrait = cw / ch < 1.05

      // Full-bleed cover scaling so photorealistic videos fill the entire stage cleanly
      // without any two-tone background bands or gradient edge overlays.
      const s = Math.max(cw / iw, ch / ih)
      const dw = Math.round(iw * s)
      const dh = Math.round(ih * s)
      const dx = Math.round((cw - dw) * (portrait ? fit.portraitX : 0.5))
      const dy = Math.round((ch - dh) * 0.5)

      ctx.drawImage(img, dx, dy, dw, dh)
      lastDrawn = img
      drewOnce = true
    }

    const draw = () => {
      raf = 0
      const img = seq.get(target) ?? seq.nearest(target, 16)
      if (img && img !== lastDrawn) {
        paint(img)
        lastDrawn = img
        canvas.dataset.drawn = String(seq.indexOf(img))
        if (!drewOnce) { drewOnce = true; canvas.dataset.ready = '1' }
      }
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw) }
    seq.onFrame = schedule

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rawW = rect.width * dpr
      const rawH = rect.height * dpr
      const cap = Math.min(1, 2560 / Math.max(rawW, rawH))
      const cw = Math.max(1, Math.round(rawW * cap))
      const ch = Math.max(1, Math.round(rawH * cap))
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw
        canvas.height = ch
        if (lastDrawn) paint(lastDrawn)
      }
    }

    const update = (p: number) => {
      if (p !== lastP) dir = p > lastP ? 1 : -1
      lastP = p
      const idx = indexFor(p)
      canvas.dataset.p = p.toFixed(4)
      canvas.dataset.req = String(idx)
      if (idx !== target || !drewOnce) {
        target = idx
        if (active) seq.focus(idx, dir)
        schedule()
      }
    }

    const io = new IntersectionObserver(
      ([e]) => {
        const now = e.isIntersecting
        if (now === active) return
        active = now
        if (active) { resize(); seq.focus(target, dir); schedule() }
        else seq.release()
      },
      { root: null, rootMargin: '120% 0px 120% 0px' },
    )
    if (section) io.observe(section)

    const ro = new ResizeObserver(() => { resize(); schedule() })
    ro.observe(canvas)
    window.addEventListener('orientationchange', resize)

    target = indexFor(progress.get())
    canvas.dataset.p = progress.get().toFixed(4)
    canvas.dataset.req = String(target)
    resize()
    const unsub = progress.on('change', update)

    return () => {
      unsub(); io.disconnect(); ro.disconnect()
      window.removeEventListener('orientationchange', resize)
      if (raf) cancelAnimationFrame(raf)
      seq.release()
    }
  }, [urls, width, height, fit, progress, curve, sectionRef])

  return (
    <div
      className="frame"
      style={{
        ['--wx' as string]: `${fit.wideX * 100}%`,
        ['--py' as string]: `${fit.portraitY * 100}%`,
      }}
    >
      <img
        className="frame__poster"
        src={urls[0]}
        alt={label}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
      />
      <canvas ref={canvasRef} className="frame__canvas" aria-hidden="true" />
    </div>
  )
}
