import frames from './generated/frames.json'

export type TextPos = 'mid-left' | 'top-left' | 'bot-left'

export interface ArtFit {
  /** Horizontal alignment 0..1 when stage is wider than 16:9 (1 = flush right so left stays open for copy) */
  wideX: number
  /** Horizontal focal point 0..1 on portrait viewports */
  portraitX: number
  /** Scale relative to stage-width `contain` on portrait viewports */
  portraitZoom: number
  /** Vertical placement 0..1 of remaining space on portrait viewports (1 = flush bottom) */
  portraitY: number
  /** Exact wall-to-floor Y fraction (0..1) inside the source frame for seamless two-tone fill */
  splitY: number
  /** Sampled top-wall and bottom-floor ivory colours */
  topBg: string
  botBg: string
  /** Optional top-edge feather fraction when space sits above the artwork */
  featherTop?: number
}

export interface Chapter {
  id: string
  /** Chapter order 1..10 */
  n: number
  /** Folder number that holds this chapter's static still artwork */
  folder: number
  title: string[]
  copy: string
  /** Headline entrance window [start, end] in unified timeline progress 0..1 */
  enter: [number, number]
  /** Supporting line entrance window [start, end] in unified timeline progress 0..1 */
  sub: [number, number]
  /** Exit window [start, end] where copy rises and fades out */
  exit: [number, number]
  /** Frame fraction within folder used for static still view */
  still: number
  ease?: 'soft' | 'gentle'
  textPos: TextPos
  scrim?: boolean
  cta?: boolean
  hero?: boolean
  fit: ArtFit
  anchor?: { id: string; at: number }
}

export interface FitWaypoint {
  p: number
  fit: ArtFit
}

export interface ContinuousReel {
  urls: string[]
  width: number
  height: number
  waypoints: FitWaypoint[]
}

export interface FrameSet { dir: string; width: number; height: number; count: number; urls: string[] }
export const frameSets = frames as unknown as Record<string, FrameSet>

/** Equal scroll runway per chapter (10 equal segments -> 100% consistent scroll-per-second). */
export const CHAPTER_SVH_DESKTOP = 240
export const CHAPTER_SVH_MOBILE = 185

export const chapters: Chapter[] = [
  {
    id: 'start',
    n: 1,
    folder: 1,
    title: ['Start where', 'you are'],
    copy: 'A coach, a plan, and support that fits your everyday life.',
    enter: [0, 0],
    sub: [0, 0],
    exit: [0.078, 0.102],
    still: 0.9,
    textPos: 'mid-left',
    cta: true,
    hero: true,
    fit: { wideX: 0.92, portraitX: 0.88, portraitZoom: 1.92, portraitY: 1, splitY: 0.804, topBg: '#fbf1e7', botBg: '#f3e3ca', featherTop: 0.09 },
  },
  {
    id: 'orientation-call',
    n: 2,
    folder: 2,
    title: ['Free 15-minute', 'online orientation'],
    copy: 'Meet a counsellor from home and talk through what you want to work on.',
    enter: [0.152, 0.170],
    sub: [0.160, 0.176],
    exit: [0.208, 0.224],
    still: 1,
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.94, portraitZoom: 1.48, portraitY: 1, splitY: 0.800, topBg: '#f9f0e7', botBg: '#f9efe6', featherTop: 0.09 },
    anchor: { id: 'programme', at: 0.178 },
  },
  {
    id: 'coaching',
    n: 3,
    folder: 3,
    title: ['One-to-one coaching', 'for your goals'],
    copy: 'Choose a goal with your coach and shape the plan together.',
    enter: [0.256, 0.273],
    sub: [0.263, 0.280],
    exit: [0.300, 0.316],
    still: 1,
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.94, portraitZoom: 1.28, portraitY: 1, splitY: 0.800, topBg: '#fef5ec', botBg: '#fcf0e2', featherTop: 0.09 },
  },
  {
    id: 'workouts',
    n: 4,
    folder: 4,
    title: ['Personalised workouts,', 'five days a week'],
    copy: 'Mobility, cardio and strength, built around your week.',
    enter: [0.358, 0.375],
    sub: [0.365, 0.382],
    exit: [0.402, 0.418],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 0.9, portraitX: 0.88, portraitZoom: 1.85, portraitY: 1, splitY: 0.801, topBg: '#fcefe7', botBg: '#f7e4d5', featherTop: 0.09 },
  },
  {
    id: 'sanctuary',
    n: 5,
    folder: 5,
    title: ['Weekly Mental', 'Sanctuary'],
    copy: 'Set aside 35 minutes for a guided meditation.',
    enter: [0.478, 0.494],
    sub: [0.484, 0.500],
    exit: [0.514, 0.528],
    still: 1,
    ease: 'gentle',
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 0.88, portraitX: 0.85, portraitZoom: 1.82, portraitY: 1, splitY: 0.759, topBg: '#faf0e7', botBg: '#f7e6d4', featherTop: 0.09 },
  },
  {
    id: 'nutrition',
    n: 6,
    folder: 6,
    title: ['Your kitchen,', 'your nutrition plan'],
    copy: 'Build a customised nutrition plan around the food you prepare at home.',
    enter: [0.550, 0.566],
    sub: [0.556, 0.572],
    exit: [0.598, 0.612],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.72, portraitZoom: 1.38, portraitY: 1, splitY: 0.872, topBg: '#f9efe5', botBg: '#fbefe3', featherTop: 0.14 },
  },
  {
    id: 'habits',
    n: 7,
    folder: 7,
    title: ['Daily habit', 'tracking'],
    copy: 'See the habits you’ve completed, one day at a time.',
    enter: [0.642, 0.658],
    sub: [0.648, 0.664],
    exit: [0.700, 0.715],
    still: 1,
    textPos: 'bot-left',
    scrim: true,
    fit: { wideX: 0.96, portraitX: 0.58, portraitZoom: 1.22, portraitY: 0.94, splitY: 0.799, topBg: '#fbf1e8', botBg: '#f6e6d6', featherTop: 0.08 },
  },
  {
    id: 'follow-ups',
    n: 8,
    folder: 8,
    title: ['Regular follow-ups', 'and feedback'],
    copy: 'When your week changes, you and your coach can adjust the plan.',
    enter: [0.754, 0.770],
    sub: [0.760, 0.776],
    exit: [0.805, 0.820],
    still: 1,
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 0.96, portraitX: 0.94, portraitZoom: 1.18, portraitY: 0.94, splitY: 0.811, topBg: '#fbf1e7', botBg: '#f8e8d8', featherTop: 0.08 },
  },
  {
    id: 'healthy',
    n: 9,
    folder: 9,
    title: ['Healthy', 'and happy'],
    copy: 'Feel more confident in your everyday routine.',
    enter: [0.854, 0.870],
    sub: [0.860, 0.876],
    exit: [0.905, 0.920],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.88, portraitZoom: 1.92, portraitY: 1, splitY: 0.798, topBg: '#fffeef', botBg: '#ebc5a1', featherTop: 0.14 },
  },
  {
    id: 'clinical-panel',
    n: 10,
    folder: 10,
    title: ['The clinical', 'advisory panel'],
    copy: 'Meet the clinicians who help guide how Domain Fit supports you.',
    enter: [0.950, 0.965],
    sub: [0.956, 0.971],
    exit: [1.05, 1.10],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.95, portraitZoom: 1.32, portraitY: 0.96, splitY: 0.800, topBg: '#faeee0', botBg: '#fcf0e2', featherTop: 0.09 },
    anchor: { id: 'panel', at: 0.978 },
  },
]

function pushSlice(out: string[], folder: number, start: number, endInclusive: number, step = 1) {
  const urls = frameSets[folder]?.urls
  if (!urls?.length) return
  const hi = Math.min(urls.length - 1, endInclusive)
  for (let i = Math.max(0, start); i <= hi; i += step) out.push(urls[i])
}

/**
 * Stitches scenes 1..10 into one unbroken 1,149-frame reel with balanced chapter slices:
 * - Removes duplicate seam frames (`scene[N][120] === scene[N+1][0]`).
 * - Skips redundant motionless opening frames (`S01[0..17]`) and subsamples the prolonged
 *   static meditation hold (`S06[0..48]` step 3) so every chapter glides smoothly at uniform speed.
 */
export function buildContinuousReel(): ContinuousReel {
  const urls: string[] = []
  pushSlice(urls, 1, 18, 119)
  pushSlice(urls, 2, 0, 119)
  pushSlice(urls, 3, 0, 119)
  pushSlice(urls, 4, 0, 119)
  pushSlice(urls, 5, 0, 119)
  pushSlice(urls, 6, 0, 48, 3)
  pushSlice(urls, 6, 51, 119)
  pushSlice(urls, 7, 0, 119)
  pushSlice(urls, 8, 0, 119)
  pushSlice(urls, 9, 0, 119)
  pushSlice(urls, 10, 0, 120)

  const base = frameSets[1] ?? { width: 1920, height: 1080 }
  const waypoints: FitWaypoint[] = [
    { p: 0.000, fit: chapters[0].fit },
    { p: 0.105, fit: { ...chapters[0].fit, topBg: '#faf0e7', botBg: '#f3e3d0' } },
    { p: 0.185, fit: chapters[1].fit },
    { p: 0.285, fit: chapters[2].fit },
    { p: 0.388, fit: chapters[3].fit },
    { p: 0.495, fit: chapters[4].fit },
    { p: 0.580, fit: chapters[5].fit },
    { p: 0.675, fit: chapters[6].fit },
    { p: 0.785, fit: chapters[7].fit },
    { p: 0.860, fit: { ...chapters[7].fit, topBg: '#fcf4e7', botBg: '#f1d6b8' } },
    { p: 0.895, fit: chapters[8].fit },
    { p: 0.942, fit: { ...chapters[9].fit, topBg: '#faf0e3', botBg: '#f9ecdd' } },
    { p: 0.975, fit: chapters[9].fit },
    { p: 1.000, fit: chapters[9].fit },
  ]

  return { urls, width: base.width, height: base.height, waypoints }
}
