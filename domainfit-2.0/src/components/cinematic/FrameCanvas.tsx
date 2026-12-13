import { useEffect, useRef } from 'react'
import type { MotionValue } from 'motion/react'

interface Props {
  urls: string[]
  progress: MotionValue<number>
  focusX: number
  focusY: number
  priority?: boolean
}

export function FrameCanvas({ urls, progress, focusX, focusY, priority }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !urls.length) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const cache = new Map<number, HTMLImageElement>()
    let raf = 0
    let currentP = progress.get()
    let lastDrawnIdx = -1

    const load = (idx: number) => {
      if (idx < 0 || idx >= urls.length || cache.has(idx)) return
      const img = new Image()
      img.decoding = 'async'
      img.src = urls[idx]
      img.onload = () => {
        if (Math.round(currentP * (urls.length - 1)) === idx) schedule()
      }
      cache.set(idx, img)
    }

    const preloadAround = (idx: number) => {
      const radius = priority ? 24 : 12
      for (let d = 0; d <= radius; d++) {
        load(idx + d)
        if (d > 0) load(idx - d)
      }
    }

    const paint = () => {
      raf = 0
      const cw = canvas.width
      const ch = canvas.height
      if (!cw || !ch) return
      const idx = Math.max(0, Math.min(urls.length - 1, Math.round(currentP * (urls.length - 1))))
      preloadAround(idx)

      let img = cache.get(idx)
      if (!img?.complete || !img.naturalWidth) {
        for (let d = 1; d < 20; d++) {
          const prev = cache.get(idx - d)
          if (prev?.complete && prev.naturalWidth) { img = prev; break }
          const next = cache.get(idx + d)
          if (next?.complete && next.naturalWidth) { img = next; break }
        }
      }
      if (!img?.complete || !img.naturalWidth) return

      const zoom = 1 + currentP * 0.04
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * zoom
      const dw = Math.round(img.naturalWidth * s)
      const dh = Math.round(img.naturalHeight * s)
      const dx = Math.round((cw - dw) * focusX)
      // Bias vertical framing toward the top (0.15) so heads and upper bodies stay visible
      const dy = Math.round((ch - dh) * Math.min(focusY, 0.15))
      ctx.drawImage(img, dx, dy, dw, dh)
      lastDrawnIdx = idx
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      lastDrawnIdx = -1
      schedule()
    }

    resize()
    load(0)
    const unsub = progress.on('change', (v) => {
      currentP = v
      const idx = Math.round(v * (urls.length - 1))
      if (idx !== lastDrawnIdx || true) schedule()
    })
    window.addEventListener('resize', resize)
    return () => {
      unsub()
      window.removeEventListener('resize', resize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [urls, progress, focusX, focusY, priority])

  return <canvas ref={canvasRef} className="h-full w-full block" />
}
