/**
 * Bounded, direction-aware frame loader. Lives outside React state.
 * - Prioritizes exact target frame first, then frames ahead in travel direction, then coarse keyframes.
 * - Keeps coarse landmarks across the unified reel so anchor jumps (`#programme`, `#panel`) render
 *   immediately, while evicting intermediate distant frames to keep memory bounded.
 */
const MAX_ACTIVE = 12
const AHEAD = 54
const BEHIND = 18
const KEEP_AHEAD = 130
const KEEP_BEHIND = 64
const KEYFRAME_STEP = 12
const LANDMARK_STEP = 60

interface Pending { img: HTMLImageElement; cancelled: boolean }

export class FrameSequence {
  private cache = new Map<number, HTMLImageElement>()
  private pending = new Map<number, Pending>()
  private failed = new Map<number, number>()
  private queue: number[] = []
  private center = 0
  private dir = 1
  private idx = new WeakMap<HTMLImageElement, number>()
  onFrame: () => void = () => {}

  constructor(private urls: string[]) {}

  get count() { return this.urls.length }

  get(i: number) { return this.cache.get(i) }

  indexOf(img: HTMLImageElement) { return this.idx.get(img) ?? -1 }

  private isPinned(i: number) {
    return i === 0 || i === this.urls.length - 1 || i % LANDMARK_STEP === 0
  }

  /** Nearest decoded frame within `radius` so fast scrolling stays fluid while exact target decodes. */
  nearest(i: number, radius: number) {
    for (let d = 0; d <= radius; d++) {
      const a = this.cache.get(i - d)
      if (a) return a
      const b = this.cache.get(i + d)
      if (b) return b
    }
    return undefined
  }

  focus(index: number, dir: number) {
    const n = this.urls.length
    if (!n) return
    this.center = Math.max(0, Math.min(n - 1, index))
    if (dir) this.dir = dir > 0 ? 1 : -1

    const wanted: number[] = [this.center]
    for (let k = 1; k <= Math.max(AHEAD, BEHIND); k++) {
      if (k <= AHEAD) wanted.push(this.center + this.dir * k)
      if (k <= BEHIND) wanted.push(this.center - this.dir * k)
    }

    const hi = Math.min(n - 1, this.center + (this.dir > 0 ? KEEP_AHEAD : KEEP_BEHIND))
    const lo = Math.max(0, this.center - (this.dir > 0 ? KEEP_BEHIND : KEEP_AHEAD))
    for (let k = Math.ceil(lo / KEYFRAME_STEP) * KEYFRAME_STEP; k <= hi; k += KEYFRAME_STEP) {
      wanted.push(k)
    }

    // Add coarse reel-wide landmarks last so jump-scrolls never hit an empty gap
    for (let k = 0; k < n; k += LANDMARK_STEP) wanted.push(k)
    wanted.push(0, n - 1)

    const seen = new Set<number>()
    const ordered: number[] = []
    for (const i of wanted) {
      if (i >= 0 && i < n && !seen.has(i)) {
        seen.add(i)
        ordered.push(i)
      }
    }

    for (const [i, p] of this.pending) {
      if ((i < lo || i > hi) && !this.isPinned(i)) {
        p.cancelled = true
        p.img.src = ''
        this.pending.delete(i)
      }
    }

    for (const i of this.cache.keys()) {
      if (i !== this.center && (i < lo || i > hi) && !this.isPinned(i)) {
        this.cache.delete(i)
      }
    }

    const now = performance.now()
    this.queue = ordered.filter(
      (i) => !this.cache.has(i) && !this.pending.has(i) && now - (this.failed.get(i) ?? -1e9) > 3000,
    )
    this.pump()
  }

  release() {
    for (const p of this.pending.values()) { p.cancelled = true; p.img.src = '' }
    this.pending.clear()
    this.queue = []
    const keep = this.cache.get(this.center) ?? this.cache.get(0)
    const keepIdx = keep ? this.idx.get(keep) : undefined
    this.cache.clear()
    if (keep && keepIdx !== undefined) this.cache.set(keepIdx, keep)
  }

  private pump() {
    while (this.pending.size < MAX_ACTIVE && this.queue.length) {
      const i = this.queue.shift()!
      if (this.cache.has(i) || this.pending.has(i)) continue
      this.load(i)
    }
  }

  private load(i: number) {
    const img = new Image()
    img.decoding = 'async'
    const p: Pending = { img, cancelled: false }
    this.pending.set(i, p)
    let settled = false
    const done = (ok: boolean) => {
      if (settled || p.cancelled) return
      settled = true
      this.pending.delete(i)
      const lo = this.center - KEEP_BEHIND - AHEAD
      const hi = this.center + KEEP_AHEAD + AHEAD
      if (ok && (this.isPinned(i) || (i >= lo && i <= hi))) {
        this.idx.set(img, i)
        this.cache.set(i, img)
        this.onFrame()
      } else if (!ok) {
        this.failed.set(i, performance.now())
      }
      this.pump()
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => done(true), () => done(img.naturalWidth > 0))
      } else {
        done(true)
      }
    }
    img.onerror = () => done(false)
    img.src = this.urls[i]
  }
}
