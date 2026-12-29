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
  /** Sampled top-wall and bottom-floor linen colours */
  topBg: string
  botBg: string
  /** Optional 3-stop horizontal sunlit sky wash [left, mid, right] for seamless ambient lighting */
  skyGrad?: [string, string, string]
  /** Optional top-edge feather fraction when wall headroom sits above the artwork */
  featherTop?: number
}

export interface Chapter {
  id: string
  /** Chapter order 1..10 */
  n: number
  /** Folder number that holds this chapter's static still artwork */
  folder: number
  /** Editorial chapter eyebrow (e.g. "01 / 10 · Starting Point") */
  eyebrow: string
  /** Explicit two-line balanced headline array (verified 1 line per entry at 360–1440px) */
  title: string[]
  /** Conversational supporting paragraph (15–22 words) */
  copy: string
  /** Headline entrance window [start, end] in unified timeline progress 0..1 */
  enter: [number, number]
  /** Supporting line entrance window [start, end] in unified timeline progress 0..1 */
  sub: [number, number]
  /** Exit window [start, end] where copy rises and fades out */
  exit: [number, number]
  /** Frame fraction within folder used for the static still view */
  still: number
  ease?: 'soft' | 'gentle'
  textPos: TextPos
  scrim?: boolean
  cta?: boolean
  hero?: boolean
  /** Quiet bottom-dock note for mobile orientation */
  dockCue?: string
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
    eyebrow: '01 / 10 · Starting Point',
    title: ['Better health starts', 'where you are.'],
    copy: 'Personal coaching, daily habits, and clinical guidance—shaped calmly around the life you already live.',
    enter: [0, 0],
    sub: [0, 0],
    exit: [0.076, 0.096],
    still: 0.9,
    textPos: 'mid-left',
    cta: true,
    hero: true,
    dockCue: 'Scroll to explore',
    fit: {
      wideX: 0.92,
      portraitX: 0.88,
      portraitZoom: 1.84,
      portraitY: 0.94,
      splitY: 0.798,
      topBg: '#FCF3EA',
      botBg: '#F9E7CF',
      featherTop: 0.09,
    },
  },
  {
    id: 'orientation-call',
    n: 2,
    folder: 2,
    eyebrow: '02 / 10 · First Conversation',
    title: ['Let’s start with', 'a free orientation.'],
    copy: 'Connect online from home for fifteen unhurried minutes with a counsellor who listens to your health, routine, and priorities.',
    enter: [0.148, 0.164],
    sub: [0.154, 0.170],
    exit: [0.208, 0.224],
    still: 1,
    textPos: 'top-left',
    scrim: true,
    dockCue: '15 min · Online from home',
    fit: {
      wideX: 1,
      portraitX: 0.96,
      portraitZoom: 1.50,
      portraitY: 0.91,
      splitY: 0.960,
      topBg: '#FBF1E8',
      botBg: '#FAF0E6',
      featherTop: 0.09,
    },
    anchor: { id: 'programme', at: 0.180 },
  },
  {
    id: 'coaching',
    n: 3,
    folder: 3,
    eyebrow: '03 / 10 · Personal Guidance',
    title: ['Clear goals, shaped', 'with your coach.'],
    copy: 'Understand where your body stands today, talk through what feels realistic, and build your personal programme step by\u00A0step.',
    enter: [0.252, 0.268],
    sub: [0.258, 0.274],
    exit: [0.302, 0.316],
    still: 1,
    textPos: 'top-left',
    scrim: true,
    dockCue: 'One-to-one coaching',
    fit: {
      wideX: 1,
      portraitX: 0.92,
      portraitZoom: 1.30,
      portraitY: 0.91,
      splitY: 0.800,
      topBg: '#FEF5EC',
      botBg: '#FBEFE1',
      featherTop: 0.09,
    },
  },
  {
    id: 'workouts',
    n: 4,
    folder: 4,
    eyebrow: '04 / 10 · Guided Movement',
    title: ['Guided workouts,', 'five days a week.'],
    copy: 'Tailored mobility, cardio, and strength sessions paced around your energy—so regular movement feels sustainable rather than exhausting.',
    enter: [0.354, 0.370],
    sub: [0.360, 0.376],
    exit: [0.402, 0.418],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    dockCue: 'Mobility · Cardio · Strength',
    fit: {
      wideX: 0.90,
      portraitX: 0.92,
      portraitZoom: 1.80,
      portraitY: 0.94,
      splitY: 0.804,
      topBg: '#FCEFE7',
      botBg: '#F7E4D4',
      featherTop: 0.09,
    },
  },
  {
    id: 'sanctuary',
    n: 5,
    folder: 5,
    eyebrow: '05 / 10 · Mindful Living',
    title: ['Make quiet room', 'for a calmer mind.'],
    copy: 'Health is more than physical effort. Set aside thirty-five unhurried minutes each week for guided meditation and mental rest.',
    enter: [0.468, 0.484],
    sub: [0.474, 0.490],
    exit: [0.522, 0.536],
    still: 1,
    ease: 'gentle',
    textPos: 'mid-left',
    scrim: true,
    dockCue: 'Weekly · 35 min guided calm',
    fit: {
      wideX: 0.88,
      portraitX: 0.86,
      portraitZoom: 1.72,
      portraitY: 0.90,
      splitY: 0.759,
      topBg: '#FBF0E6',
      botBg: '#F6E5D0',
      featherTop: 0.09,
    },
  },
  {
    id: 'nutrition',
    n: 6,
    folder: 6,
    eyebrow: '06 / 10 · Everyday Nutrition',
    title: ['Nourishing food from', 'your own kitchen.'],
    copy: 'No rigid fad diets or unfamiliar menus—just practical nutrition shaped around the everyday meals you already cook at\u00A0home.',
    enter: [0.550, 0.566],
    sub: [0.556, 0.572],
    exit: [0.600, 0.614],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    dockCue: 'Real home meals',
    fit: {
      wideX: 1,
      portraitX: 0.56,
      portraitZoom: 1.46,
      portraitY: 0.88,
      splitY: 0.867,
      topBg: '#FCF0E7',
      botBg: '#FBEFDF',
      featherTop: 0.05,
    },
  },
  {
    id: 'habits',
    n: 7,
    folder: 7,
    eyebrow: '07 / 10 · Healthy Habits',
    title: ['Small daily habits', 'that quietly add up.'],
    copy: 'Focus on a few clear actions each day—sleep, hydration, and movement—so steady routines take root one day at a\u00A0time.',
    enter: [0.642, 0.658],
    sub: [0.648, 0.664],
    exit: [0.700, 0.714],
    still: 1,
    textPos: 'bot-left',
    scrim: true,
    dockCue: 'One day at a time',
    fit: {
      wideX: 0.96,
      portraitX: 0.54,
      portraitZoom: 1.15,
      portraitY: 0.74,
      splitY: 0.798,
      topBg: '#FDF3EA',
      botBg: '#F7E7D7',
      featherTop: 0.07,
    },
  },
  {
    id: 'follow-ups',
    n: 8,
    folder: 8,
    eyebrow: '08 / 10 · Real-Life Flexibility',
    title: ['Care that adapts', 'when weeks change.'],
    copy: 'Busy workdays and unexpected detours are normal. Through regular check-ins, you and your coach adjust your schedule without guilt.',
    enter: [0.752, 0.768],
    sub: [0.758, 0.774],
    exit: [0.806, 0.820],
    still: 1,
    textPos: 'top-left',
    scrim: true,
    dockCue: 'Regular check-ins',
    fit: {
      wideX: 0.96,
      portraitX: 0.94,
      portraitZoom: 1.14,
      portraitY: 0.74,
      splitY: 0.811,
      topBg: '#FDF3E9',
      botBg: '#F8E9D9',
      featherTop: 0.07,
    },
  },
  {
    id: 'healthy',
    n: 9,
    folder: 9,
    eyebrow: '09 / 10 · Lasting Wellbeing',
    title: ['Healthy, steady, and', 'quietly confident.'],
    copy: 'When movement, rest, and nourishment work together, wellbeing stops feeling forced—and becomes your natural everyday rhythm.',
    enter: [0.854, 0.870],
    sub: [0.860, 0.876],
    exit: [0.906, 0.920],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    dockCue: 'Sustainable progress',
    fit: {
      wideX: 1,
      portraitX: 0.88,
      portraitZoom: 1.84,
      portraitY: 0.94,
      splitY: 0.798,
      topBg: '#F7DFBC',
      botBg: '#E9C4A0',
      skyGrad: ['#FEF6DB', '#F7DFBC', '#F6DDBF'],
      featherTop: 0.16,
    },
  },
  {
    id: 'clinical-panel',
    n: 10,
    folder: 10,
    eyebrow: '10 / 10 · Clinical Oversight',
    title: ['Personal coaching,', 'clinically guided.'],
    copy: 'Behind your coach stands a multidisciplinary clinical advisory panel, quietly guiding how domainfit supports your care safely.',
    enter: [0.946, 0.960],
    sub: [0.952, 0.966],
    exit: [0.986, 0.997],
    still: 1,
    textPos: 'mid-left',
    scrim: true,
    dockCue: 'Multidisciplinary oversight',
    fit: {
      wideX: 1,
      portraitX: 1.00,
      portraitZoom: 1.20,
      portraitY: 0.80,
      splitY: 0.800,
      topBg: '#FAEEE0',
      botBg: '#FBEDE0',
      featherTop: 0.08,
    },
    anchor: { id: 'panel', at: 0.972 },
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
 * - Preserves all 1,149 frames and linear 1:1 scroll-to-frame mapping untouched.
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
    { p: 0.105, fit: { ...chapters[0].fit, topBg: '#FCF2E9', botBg: '#F5E4D0' } },
    { p: 0.185, fit: chapters[1].fit },
    { p: 0.285, fit: chapters[2].fit },
    { p: 0.388, fit: chapters[3].fit },
    { p: 0.495, fit: chapters[4].fit },
    { p: 0.580, fit: chapters[5].fit },
    { p: 0.675, fit: chapters[6].fit },
    { p: 0.785, fit: chapters[7].fit },
    { p: 0.842, fit: { ...chapters[7].fit, topBg: '#FBF0DD', botBg: '#F1D4B5', skyGrad: ['#FDF6E3', '#FBF0DD', '#F9E7CB'] } },
    { p: 0.895, fit: chapters[8].fit },
    { p: 0.942, fit: { ...chapters[9].fit, topBg: '#FAEEE0', botBg: '#FBEDE0' } },
    { p: 0.975, fit: chapters[9].fit },
    { p: 1.000, fit: chapters[9].fit },
  ]

  return { urls, width: base.width, height: base.height, waypoints }
}
