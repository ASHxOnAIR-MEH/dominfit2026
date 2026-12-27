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

function hexToRgba(hex: string, alpha: number) {
  const n = parseInt(hex.replace('#', ''), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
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
  drawnFrac?: MotionValue<number>
}

/**
 * Full-stage scroll-controlled JPG playback:
 * - Sizes canvas to the actual stage width AND height (exact stage aspect ratio).
 * - Uses one uniform scale factor `s` that NEVER exceeds `(stageHeight * 0.96) / imageHeight`,
 *   guaranteeing the top and bottom of every illustration are never cut off on wide laptop monitors.
 * - Seamlessly fills surrounding wall/floor ivory tones with two-band edge feathering.
 */
export function FrameCanvas({ urls, width, height, fit, progress, curve, sectionRef, priority, label, drawnFrac }: Props) {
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
    let current = 0
    let lastStepAt = 0
    let lastP = progress.get()
    let dir = 1
    let lastDrawn: HTMLImageElement | undefined
    let drewOnce = false
    const FRAME_STEP_MS = 26 // ~38 fps cap for smooth frame-by-frame motion across 60Hz and 120Hz+ displays

    const indexFor = (p: number) => Math.round(mapCurve(p, curve) * (urls.length - 1))

    const paint = (img: HTMLImageElement) => {
      const cw = canvas.width
      const ch = canvas.height
      if (!cw || !ch) return
      const iw = img.naturalWidth || width
      const ih = img.naturalHeight || height
      const portrait = cw / ch < 1.05

      // Never exceed 96% of stage height so heads, plants, and calendar rings always have top headroom
      const maxHScale = (ch * 0.96) / ih
      const s = portrait
        ? Math.min(maxHScale, (cw / iw) * fit.portraitZoom)
        : Math.min(cw / iw, maxHScale)

      const dw = Math.round(iw * s)
      const dh = Math.round(ih * s)
      const dx = Math.round((cw - dw) * (portrait ? fit.portraitX : fit.wideX))
      const dy = portrait ? Math.round((ch - dh) * fit.portraitY) : ch - dh

      const splitPx = Math.max(0, Math.min(ch, Math.round(dy + dh * fit.splitY)))

      // Fill stage wall (above floor line) and floor (below floor line)
      ctx.fillStyle = fit.topBg
      ctx.fillRect(0, 0, cw, splitPx)
      ctx.fillStyle = fit.botBg
      ctx.fillRect(0, splitPx, cw, ch - splitPx)

      ctx.drawImage(img, dx, dy, dw, dh)

      // Feather top edge into wall ivory if headroom sits above image
      if (dy > 2) {
        const fh = Math.max(8, Math.round(dh * (fit.featherTop ?? 0.05)))
        const g = ctx.createLinearGradient(0, dy, 0, dy + fh)
        g.addColorStop(0, fit.topBg)
        g.addColorStop(1, hexToRgba(fit.topBg, 0))
        ctx.fillStyle = g
        ctx.fillRect(Math.max(0, dx - 1), dy - 1, Math.min(cw, dw + 2), fh + 2)
      }

      // Feather bottom edge into floor ivory if space sits below image (portrait)
      if (dy + dh < ch - 2) {
        const fh = Math.max(8, Math.round(dh * 0.06))
        const g = ctx.createLinearGradient(0, dy + dh - fh, 0, dy + dh)
        g.addColorStop(0, hexToRgba(fit.botBg, 0))
        g.addColorStop(1, fit.botBg)
        ctx.fillStyle = g
        ctx.fillRect(Math.max(0, dx - 1), dy + dh - fh, Math.min(cw, dw + 2), fh + 2)
      }

      // Feather left edge in wall/floor bands when stage is wider than the 16:9 frame
      if (dx > 2) {
        const fw = Math.max(16, Math.round(dw * 0.08))
        const gTop = ctx.createLinearGradient(dx, 0, dx + fw, 0)
        gTop.addColorStop(0, fit.topBg)
        gTop.addColorStop(1, hexToRgba(fit.topBg, 0))
        ctx.fillStyle = gTop
        ctx.fillRect(dx - 1, 0, fw + 2, splitPx)

        const gBot = ctx.createLinearGradient(dx, 0, dx + fw, 0)
        gBot.addColorStop(0, fit.botBg)
        gBot.addColorStop(1, hexToRgba(fit.botBg, 0))
        ctx.fillStyle = gBot
        ctx.fillRect(dx - 1, splitPx, fw + 2, ch - splitPx)
      }

      // Feather right edge if wideX < 1 leaves right margin
      if (dx + dw < cw - 2) {
        const fw = Math.max(16, Math.round(dw * 0.06))
        const rx = dx + dw - fw
        const gTop = ctx.createLinearGradient(rx, 0, dx + dw, 0)
        gTop.addColorStop(0, hexToRgba(fit.topBg, 0))
        gTop.addColorStop(1, fit.topBg)
        ctx.fillStyle = gTop
        ctx.fillRect(rx, 0, fw + 2, splitPx)

        const gBot = ctx.createLinearGradient(rx, 0, dx + dw, 0)
        gBot.addColorStop(0, hexToRgba(fit.botBg, 0))
        gBot.addColorStop(1, fit.botBg)
        ctx.fillStyle = gBot
        ctx.fillRect(rx, splitPx, fw + 2, ch - splitPx)
      }
    }

    const draw = (now = performance.now()) => {
      raf = 0
      const emit = (idx: number) => {
        if (drawnFrac && urls.length > 1) drawnFrac.set(idx / (urls.length - 1))
      }
      if (!drewOnce) {
        const img = seq.get(target) ?? seq.nearest(target, 24)
        if (img) {
          paint(img)
          lastDrawn = img
          current = seq.indexOf(img) >= 0 ? seq.indexOf(img) : target
          canvas.dataset.drawn = String(current)
          emit(current)
          drewOnce = true
          canvas.dataset.ready = '1'
          if (current !== target) schedule()
        }
        return
      }

      const diff = target - current
      if (diff === 0) return

      // Pace frame advances on a consistent ~31 fps cadence across all refresh rates
      if (now - lastStepAt < FRAME_STEP_MS) {
        schedule()
        return
      }

      const abs = Math.abs(diff)
      // Strictly 1 frame at a time during normal scrolling; smooth catch-up on large jumps so text & art stay synced
      const mag = abs > 44 ? 6 : abs > 16 ? 3 : 1
      const step = diff > 0 ? mag : -mag
      const next = diff > 0 ? Math.min(target, current + step) : Math.max(target, current + step)

      const img = seq.get(next)
      if (img) {
        paint(img)
        lastDrawn = img
        current = next
        lastStepAt = now
        canvas.dataset.drawn = String(current)
        emit(current)
      } else {
        // Never stall on an uncached intermediate frame: jump toward the nearest decoded frame closer to `target`
        const fallback = seq.nearest(target, 32) ?? seq.nearest(next, 16)
        if (fallback && fallback !== lastDrawn) {
          const fi = seq.indexOf(fallback)
          if ((diff > 0 && fi > current && fi <= target) || (diff < 0 && fi < current && fi >= target)) {
            paint(fallback)
            lastDrawn = fallback
            current = fi
            lastStepAt = now
            canvas.dataset.drawn = String(current)
            emit(current)
          }
        }
      }

      if (current !== target) schedule()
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
  }, [urls, width, height, fit, progress, curve, sectionRef, drawnFrac])

  const posterIdx = Math.max(0, Math.min(urls.length - 1, Math.round(mapCurve(0, curve) * (urls.length - 1))))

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
        src={urls[posterIdx]}
        alt={label}
        width={width}
        height={height}
        loading="eager"
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
      />
      <canvas ref={canvasRef} className="frame__canvas" aria-hidden="true" />
    </div>
  )
}
