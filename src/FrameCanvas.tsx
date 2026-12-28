import { useEffect, useRef } from 'react'
import type { MotionValue } from 'motion/react'
import { FrameSequence } from './frameSequence'
import type { ArtFit, FitWaypoint } from './chapters'

function parseHex(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function rgbStr(rgb: [number, number, number], alpha = 1) {
  const r = Math.round(rgb[0])
  const g = Math.round(rgb[1])
  const b = Math.round(rgb[2])
  return alpha >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${alpha})`
}

function lerpRgb(a: string, b: string, t: number): [number, number, number] {
  const ca = parseHex(a)
  const cb = parseHex(b)
  return [
    ca[0] + (cb[0] - ca[0]) * t,
    ca[1] + (cb[1] - ca[1]) * t,
    ca[2] + (cb[2] - ca[2]) * t,
  ]
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function resolveFit(waypoints: FitWaypoint[], p: number) {
  if (!waypoints.length) {
    return {
      wideX: 1, portraitX: 0.9, portraitZoom: 1.5, portraitY: 1, splitY: 0.8,
      topRgb: parseHex('#faf2e5'), botRgb: parseHex('#f6e4cc'), featherTop: 0.09,
    }
  }
  if (p <= waypoints[0].p) {
    const f = waypoints[0].fit
    return { ...f, topRgb: parseHex(f.topBg), botRgb: parseHex(f.botBg), featherTop: f.featherTop ?? 0.09 }
  }
  for (let i = 1; i < waypoints.length; i++) {
    const prev = waypoints[i - 1]
    const next = waypoints[i]
    if (p <= next.p) {
      const t = next.p === prev.p ? 1 : (p - prev.p) / (next.p - prev.p)
      const a = prev.fit
      const b = next.fit
      return {
        wideX: lerp(a.wideX, b.wideX, t),
        portraitX: lerp(a.portraitX, b.portraitX, t),
        portraitZoom: lerp(a.portraitZoom, b.portraitZoom, t),
        portraitY: lerp(a.portraitY, b.portraitY, t),
        splitY: lerp(a.splitY, b.splitY, t),
        topRgb: lerpRgb(a.topBg, b.topBg, t),
        botRgb: lerpRgb(a.botBg, b.botBg, t),
        featherTop: lerp(a.featherTop ?? 0.09, b.featherTop ?? 0.09, t),
      }
    }
  }
  const f = waypoints[waypoints.length - 1].fit
  return { ...f, topRgb: parseHex(f.topBg), botRgb: parseHex(f.botBg), featherTop: f.featherTop ?? 0.09 }
}

interface Props {
  urls: string[]
  width: number
  height: number
  waypoints: FitWaypoint[]
  progress: MotionValue<number>
  sectionRef: React.RefObject<HTMLElement | null>
  label: string
}

/**
 * Full-stage continuous scroll-controlled JPG canvas:
 * - Maps timeline progress linearly 1:1 across all frames so scroll-per-second speed is identical
 *   across every section (no FPS cap throttles or uneven hold curves).
 * - Smoothly interpolates ArtFit framing and wall/floor ivory tones between scene waypoints so
 *   camera placement and studio tones never jump or break across transitions.
 */
export function FrameCanvas({ urls, width, height, waypoints, progress, sectionRef, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const section = sectionRef.current
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const seq = new FrameSequence(urls)
    let raf = 0
    let active = true
    let target = 0
    let current = 0
    let lastP = progress.get()
    let dir = 1
    let lastDrawn: HTMLImageElement | undefined
    let drewOnce = false

    const indexFor = (p: number) => Math.max(0, Math.min(urls.length - 1, Math.round(p * (urls.length - 1))))

    const paint = (img: HTMLImageElement, frameIdx: number) => {
      const cw = canvas.width
      const ch = canvas.height
      if (!cw || !ch) return
      const iw = img.naturalWidth || width
      const ih = img.naturalHeight || height
      const portrait = cw / ch < 1.05
      const p = urls.length > 1 ? frameIdx / (urls.length - 1) : 0
      const fit = resolveFit(waypoints, p)

      const maxHScale = (ch * 0.96) / ih
      const s = portrait
        ? Math.min(maxHScale, (cw / iw) * fit.portraitZoom)
        : Math.min(cw / iw, maxHScale)

      const dw = Math.round(iw * s)
      const dh = Math.round(ih * s)
      const dx = Math.round((cw - dw) * (portrait ? fit.portraitX : fit.wideX))
      const dy = portrait ? Math.round((ch - dh) * fit.portraitY) : ch - dh

      const splitPx = Math.max(0, Math.min(ch, Math.round(dy + dh * fit.splitY)))
      const topOpaque = rgbStr(fit.topRgb, 1)
      const topZero = rgbStr(fit.topRgb, 0)
      const botOpaque = rgbStr(fit.botRgb, 1)
      const botZero = rgbStr(fit.botRgb, 0)

      ctx.fillStyle = topOpaque
      ctx.fillRect(0, 0, cw, splitPx)
      ctx.fillStyle = botOpaque
      ctx.fillRect(0, splitPx, cw, ch - splitPx)

      ctx.drawImage(img, dx, dy, dw, dh)

      if (dy > 2) {
        const fh = Math.max(8, Math.round(dh * fit.featherTop))
        const g = ctx.createLinearGradient(0, dy, 0, dy + fh)
        g.addColorStop(0, topOpaque)
        g.addColorStop(1, topZero)
        ctx.fillStyle = g
        ctx.fillRect(Math.max(0, dx - 1), dy - 1, Math.min(cw, dw + 2), fh + 2)
      }

      if (dy + dh < ch - 2) {
        const fh = Math.max(8, Math.round(dh * 0.06))
        const g = ctx.createLinearGradient(0, dy + dh - fh, 0, dy + dh)
        g.addColorStop(0, botZero)
        g.addColorStop(1, botOpaque)
        ctx.fillStyle = g
        ctx.fillRect(Math.max(0, dx - 1), dy + dh - fh, Math.min(cw, dw + 2), fh + 2)
      }

      if (dx > 2) {
        const fw = Math.max(16, Math.round(dw * 0.08))
        const gTop = ctx.createLinearGradient(dx, 0, dx + fw, 0)
        gTop.addColorStop(0, topOpaque)
        gTop.addColorStop(1, topZero)
        ctx.fillStyle = gTop
        ctx.fillRect(dx - 1, 0, fw + 2, splitPx)

        const gBot = ctx.createLinearGradient(dx, 0, dx + fw, 0)
        gBot.addColorStop(0, botOpaque)
        gBot.addColorStop(1, botZero)
        ctx.fillStyle = gBot
        ctx.fillRect(dx - 1, splitPx, fw + 2, ch - splitPx)
      }

      if (dx + dw < cw - 2) {
        const fw = Math.max(16, Math.round(dw * 0.06))
        const rx = dx + dw - fw
        const gTop = ctx.createLinearGradient(rx, 0, dx + dw, 0)
        gTop.addColorStop(0, topZero)
        gTop.addColorStop(1, topOpaque)
        ctx.fillStyle = gTop
        ctx.fillRect(rx, 0, fw + 2, splitPx)

        const gBot = ctx.createLinearGradient(rx, 0, dx + dw, 0)
        gBot.addColorStop(0, botZero)
        gBot.addColorStop(1, botOpaque)
        ctx.fillStyle = gBot
        ctx.fillRect(rx, splitPx, fw + 2, ch - splitPx)
      }
    }

    const draw = () => {
      raf = 0
      if (!drewOnce) {
        const img = seq.get(target) ?? seq.nearest(target, 60)
        if (img) {
          const fi = seq.indexOf(img) >= 0 ? seq.indexOf(img) : target
          paint(img, fi)
          lastDrawn = img
          current = fi
          canvas.dataset.drawn = String(current)
          drewOnce = true
          canvas.dataset.ready = '1'
          if (current !== target) schedule()
        }
        return
      }

      const diff = target - current
      if (diff === 0) return

      // Native-refresh responsive tracking: small deltas snap/step smoothly 1:1; fast scrolls catch up cleanly
      const abs = Math.abs(diff)
      const mag = abs <= 2 ? 1 : Math.max(2, Math.round(abs * 0.45))
      const step = diff > 0 ? mag : -mag
      const next = diff > 0 ? Math.min(target, current + step) : Math.max(target, current + step)

      const img = seq.get(next)
      if (img) {
        paint(img, next)
        lastDrawn = img
        current = next
        canvas.dataset.drawn = String(current)
      } else {
        const fallback = seq.nearest(target, 60) ?? seq.nearest(next, 24)
        if (fallback && fallback !== lastDrawn) {
          const fi = seq.indexOf(fallback)
          if ((diff > 0 && fi > current && fi <= target) || (diff < 0 && fi < current && fi >= target)) {
            paint(fallback, fi)
            lastDrawn = fallback
            current = fi
            canvas.dataset.drawn = String(current)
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
        if (lastDrawn) paint(lastDrawn, current)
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
    seq.focus(target, 1)
    schedule()
    const unsub = progress.on('change', update)

    return () => {
      unsub(); io.disconnect(); ro.disconnect()
      window.removeEventListener('orientationchange', resize)
      if (raf) cancelAnimationFrame(raf)
      seq.release()
    }
  }, [urls, width, height, waypoints, progress, sectionRef])

  const firstFit: ArtFit = waypoints[0]?.fit ?? {
    wideX: 0.92, portraitX: 0.88, portraitZoom: 1.92, portraitY: 1, splitY: 0.804, topBg: '#fbf1e7', botBg: '#f3e3ca',
  }

  return (
    <div
      className="frame"
      style={{
        ['--wx' as string]: `${firstFit.wideX * 100}%`,
        ['--py' as string]: `${firstFit.portraitY * 100}%`,
      }}
    >
      <img
        className="frame__poster"
        src={urls[0]}
        alt={label}
        width={width}
        height={height}
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <canvas ref={canvasRef} className="frame__canvas" aria-hidden="true" />
    </div>
  )
}
