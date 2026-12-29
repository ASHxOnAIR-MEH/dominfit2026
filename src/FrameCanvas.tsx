import { useEffect, useRef } from 'react'
import type { MotionValue } from 'motion/react'
import { FrameSequence } from './frameSequence'
import type { ArtFit, FitWaypoint } from './chapters'

type RGB = [number, number, number]

interface ResolvedFit {
  wideX: number
  portraitX: number
  portraitZoom: number
  portraitY: number
  splitY: number
  topRgb: RGB
  botRgb: RGB
  skyL: RGB
  skyM: RGB
  skyR: RGB
  featherTop: number
}

function parseHex(hex: string): RGB {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function rgbStr(rgb: RGB, alpha = 1) {
  const r = Math.round(rgb[0])
  const g = Math.round(rgb[1])
  const b = Math.round(rgb[2])
  return alpha >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${alpha})`
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function lerpRgbTuple(a: RGB, b: RGB, t: number): RGB {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
}

function rgbDiff(a: RGB, b: RGB) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])
}

function toResolved(f: ArtFit): ResolvedFit {
  const top = parseHex(f.topBg)
  const sky = f.skyGrad ? f.skyGrad.map(parseHex) : [top, top, top]
  return {
    wideX: f.wideX,
    portraitX: f.portraitX,
    portraitZoom: f.portraitZoom,
    portraitY: f.portraitY,
    splitY: f.splitY,
    topRgb: top,
    botRgb: parseHex(f.botBg),
    skyL: sky[0],
    skyM: sky[1],
    skyR: sky[2],
    featherTop: f.featherTop ?? 0.09,
  }
}

interface ResolvedWaypoint {
  p: number
  fit: ResolvedFit
}

function resolveFit(waypoints: ResolvedWaypoint[], p: number): ResolvedFit {
  if (!waypoints.length) {
    return toResolved({
      wideX: 1, portraitX: 0.9, portraitZoom: 1.5, portraitY: 1, splitY: 0.8,
      topBg: '#FCF3EA', botBg: '#F9E7CF', featherTop: 0.09,
    })
  }
  if (p <= waypoints[0].p) return waypoints[0].fit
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
        topRgb: lerpRgbTuple(a.topRgb, b.topRgb, t),
        botRgb: lerpRgbTuple(a.botRgb, b.botRgb, t),
        skyL: lerpRgbTuple(a.skyL, b.skyL, t),
        skyM: lerpRgbTuple(a.skyM, b.skyM, t),
        skyR: lerpRgbTuple(a.skyR, b.skyR, t),
        featherTop: lerp(a.featherTop, b.featherTop, t),
      }
    }
  }
  return waypoints[waypoints.length - 1].fit
}

/** Shared canvas renderer used by both continuous playback and static-mode stills. */
function paintResolvedFrame(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  width: number,
  height: number,
  fit: ResolvedFit,
) {
  const cw = canvas.width
  const ch = canvas.height
  if (!cw || !ch) return
  const iw = img.naturalWidth || width
  const ih = img.naturalHeight || height
  const aspect = cw / ch
  const portrait = aspect < 1.05

  // Keep tall phones (360–430px, aspect <= 0.58) unchanged while capping portrait artwork height
  // on squarer portrait tablets (768x1024, 1024x1366) and ultra-short phones (320x568) so the
  // upper editorial text and hero CTA never collide with character heads.
  const cssH = canvas.clientHeight || ch
  const portraitMaxH = portrait && aspect > 0.58 ? (cssH < 560 ? 0.48 : 0.60) : 0.96
  const maxHScale = (ch * portraitMaxH) / ih
  const s = portrait
    ? Math.min(maxHScale, (cw / iw) * fit.portraitZoom)
    : Math.min(cw / iw, maxHScale)

  const dw = Math.round(iw * s)
  const dh = Math.round(ih * s)
  const dx = Math.round((cw - dw) * (portrait ? fit.portraitX : fit.wideX))
  const dy = portrait ? Math.round((ch - dh) * fit.portraitY) : ch - dh

  const splitPx = Math.max(0, Math.min(ch, Math.round(dy + dh * fit.splitY)))
  const hasSkyGrad = rgbDiff(fit.skyL, fit.skyR) > 3 || rgbDiff(fit.skyL, fit.skyM) > 3

  const topOpaque = rgbStr(fit.topRgb, 1)
  const topZero = rgbStr(fit.topRgb, 0)
  const botOpaque = rgbStr(fit.botRgb, 1)
  const botZero = rgbStr(fit.botRgb, 0)

  // Wall fill (supports smooth directional sunlight wash for Chapter 09)
  if (hasSkyGrad) {
    const gSky = portrait
      ? ctx.createLinearGradient(0, 0, 0, Math.max(1, splitPx))
      : ctx.createLinearGradient(0, 0, cw, 0)
    gSky.addColorStop(0, rgbStr(fit.skyL, 1))
    const midStop = portrait
      ? Math.max(0.05, Math.min(0.92, dy / Math.max(1, splitPx)))
      : 0.52
    gSky.addColorStop(midStop, rgbStr(fit.skyM, 1))
    gSky.addColorStop(1, rgbStr(fit.skyR, 1))
    ctx.fillStyle = gSky
  } else {
    ctx.fillStyle = topOpaque
  }
  ctx.fillRect(0, 0, cw, splitPx)

  // Floor fill
  ctx.fillStyle = botOpaque
  ctx.fillRect(0, splitPx, cw, ch - splitPx)

  ctx.drawImage(img, dx, dy, dw, dh)

  // Top-edge feathering into wall / sunlit sky
  if (dy > 2) {
    const fh = Math.max(10, Math.round(dh * fit.featherTop))
    if (hasSkyGrad && !portrait) {
      // Sample the horizontal sky gradient across 12 columns so wide sunlit scenes feather with zero color band
      const cols = 12
      const x0 = Math.max(0, dx - 1)
      const totalW = Math.min(cw - x0, dw + 2)
      const colW = totalW / cols
      for (let i = 0; i < cols; i++) {
        const cx = x0 + colW * (i + 0.5)
        const u = Math.max(0, Math.min(1, cx / Math.max(1, cw)))
        const colRgb = u <= 0.52
          ? lerpRgbTuple(fit.skyL, fit.skyM, u / 0.52)
          : lerpRgbTuple(fit.skyM, fit.skyR, (u - 0.52) / 0.48)
        const g = ctx.createLinearGradient(0, dy, 0, dy + fh)
        g.addColorStop(0, rgbStr(colRgb, 1))
        g.addColorStop(1, rgbStr(colRgb, 0))
        ctx.fillStyle = g
        ctx.fillRect(Math.floor(x0 + i * colW), dy - 1, Math.ceil(colW) + 1, fh + 2)
      }
    } else {
      const edgeRgb = hasSkyGrad ? fit.skyM : fit.topRgb
      const g = ctx.createLinearGradient(0, dy, 0, dy + fh)
      g.addColorStop(0, rgbStr(edgeRgb, 1))
      g.addColorStop(1, rgbStr(edgeRgb, 0))
      ctx.fillStyle = g
      ctx.fillRect(Math.max(0, dx - 1), dy - 1, Math.min(cw, dw + 2), fh + 2)
    }
  }

  // Bottom-edge feathering into floor extension (used when portraitY < 1 lifts artwork cleanly)
  if (dy + dh < ch - 2) {
    const fh = Math.max(12, Math.round(dh * 0.08))
    const g = ctx.createLinearGradient(0, dy + dh - fh, 0, dy + dh)
    g.addColorStop(0, botZero)
    g.addColorStop(1, botOpaque)
    ctx.fillStyle = g
    ctx.fillRect(Math.max(0, dx - 1), dy + dh - fh, Math.min(cw, dw + 2), fh + 2)
  }

  // Left-edge feathering when stage is wider than the 16:9 artwork
  if (dx > 2) {
    const fw = Math.max(16, Math.round(dw * 0.08))
    const leftTop = hasSkyGrad ? fit.skyL : fit.topRgb
    const gTop = ctx.createLinearGradient(dx, 0, dx + fw, 0)
    gTop.addColorStop(0, rgbStr(leftTop, 1))
    gTop.addColorStop(1, rgbStr(leftTop, 0))
    ctx.fillStyle = gTop
    ctx.fillRect(dx - 1, 0, fw + 2, splitPx)

    const gBot = ctx.createLinearGradient(dx, 0, dx + fw, 0)
    gBot.addColorStop(0, botOpaque)
    gBot.addColorStop(1, botZero)
    ctx.fillStyle = gBot
    ctx.fillRect(dx - 1, splitPx, fw + 2, ch - splitPx)
  }

  // Right-edge feathering if wideX < 1 leaves right margin
  if (dx + dw < cw - 2) {
    const fw = Math.max(16, Math.round(dw * 0.06))
    const rx = dx + dw - fw
    const rightTop = hasSkyGrad ? fit.skyR : fit.topRgb
    const gTop = ctx.createLinearGradient(rx, 0, dx + dw, 0)
    gTop.addColorStop(0, rgbStr(rightTop, 0))
    gTop.addColorStop(1, rgbStr(rightTop, 1))
    ctx.fillStyle = gTop
    ctx.fillRect(rx, 0, fw + 2, splitPx)

    const gBot = ctx.createLinearGradient(rx, 0, dx + dw, 0)
    gBot.addColorStop(0, botZero)
    gBot.addColorStop(1, botOpaque)
    ctx.fillStyle = gBot
    ctx.fillRect(rx, splitPx, fw + 2, ch - splitPx)
  }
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
 * - Preserves 1,149-frame linear 1:1 scroll-to-frame mapping and FrameSequence loading untouched.
 * - Interpolates ArtFit framing, wall/floor tones, and directional sky wash seamlessly.
 * - Uses bidirectional landmark fallback so jump-scrolls never stall on stale frames.
 */
export function FrameCanvas({ urls, width, height, waypoints, progress, sectionRef, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const section = sectionRef.current
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const seq = new FrameSequence(urls)
    const resolvedWaypoints: ResolvedWaypoint[] = waypoints.map((w) => ({ p: w.p, fit: toResolved(w.fit) }))
    let raf = 0
    let active = true
    let target = 0
    let current = -1
    let lastP = progress.get()
    let dir = 1
    let lastDrawn: HTMLImageElement | undefined
    let drewOnce = false

    const indexFor = (p: number) => Math.max(0, Math.min(urls.length - 1, Math.round(p * (urls.length - 1))))

    const paint = (img: HTMLImageElement, frameIdx: number) => {
      const p = urls.length > 1 ? frameIdx / (urls.length - 1) : 0
      paintResolvedFrame(ctx, canvas, img, width, height, resolveFit(resolvedWaypoints, p))
    }

    const draw = () => {
      raf = 0
      if (!drewOnce) {
        const img = seq.get(target) ?? seq.nearest(target, 96)
        if (img) {
          const fi = seq.indexOf(img) >= 0 ? seq.indexOf(img) : target
          paint(img, fi)
          lastDrawn = img
          current = fi
          canvas.dataset.drawn = String(current)
          canvas.dataset.cache = String(seq.cachedCount)
          drewOnce = true
          canvas.dataset.ready = '1'
        }
        return
      }

      if (target === current) return

      // Direct 1:1 paint on cache hit — zero delayed frame chasing
      const exactImg = seq.get(target)
      if (exactImg) {
        paint(exactImg, target)
        lastDrawn = exactImg
        current = target
        canvas.dataset.drawn = String(current)
        canvas.dataset.cache = String(seq.cachedCount)
        return
      }

      // Exact target still downloading/decoding: paint the nearest decoded frame strictly closer
      // to target (prevents blank frames and stale older-frame overwrites); seq.onFrame will wake
      // draw() the moment target finishes decoding without spinning an idle 60fps rAF loop.
      const fallback = seq.nearest(target, 96)
      if (fallback && fallback !== lastDrawn) {
        const fi = seq.indexOf(fallback)
        if (fi >= 0 && Math.abs(target - fi) < Math.abs(target - current)) {
          paint(fallback, fi)
          lastDrawn = fallback
          current = fi
          canvas.dataset.drawn = String(current)
          canvas.dataset.cache = String(seq.cachedCount)
        }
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
        // Paint directly inside the scroll rAF tick so canvas & typography stay in 0-frame lockstep
        if (raf) {
          cancelAnimationFrame(raf)
          raf = 0
        }
        draw()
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
    wideX: 0.92, portraitX: 0.88, portraitZoom: 1.84, portraitY: 0.94, splitY: 0.798, topBg: '#FCF3EA', botBg: '#F9E7CF',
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

/** Single-frame canvas renderer for static / reduced-motion mode with full visual parity. */
export function StaticFrameCanvas({
  src,
  width,
  height,
  fit,
  label,
  priority,
}: {
  src: string
  width: number
  height: number
  fit: ArtFit
  label: string
  priority?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let cancelled = false
    let loadedImg: HTMLImageElement | null = null
    const resolved = toResolved(fit)

    const render = () => {
      if (!loadedImg || cancelled) return
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cw = Math.max(1, Math.round(rect.width * dpr))
      const ch = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw
        canvas.height = ch
      }
      paintResolvedFrame(ctx, canvas, loadedImg, width, height, resolved)
      canvas.dataset.ready = '1'
    }

    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      loadedImg = img
      render()
    }
    img.src = src

    const ro = new ResizeObserver(render)
    ro.observe(canvas)
    window.addEventListener('orientationchange', render)

    return () => {
      cancelled = true
      ro.disconnect()
      window.removeEventListener('orientationchange', render)
    }
  }, [src, width, height, fit])

  return (
    <div className="frame">
      <img
        className="frame__poster"
        src={src}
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
