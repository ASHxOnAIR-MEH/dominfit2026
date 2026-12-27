import frames from './generated/frames.json'

export type Curve = [number, number][]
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
  /** Folder number that holds this chapter's artwork */
  folder: number
  title: string[]
  copy: string
  /** Spacious scroll runway in svh */
  len: number
  /** Headline entrance window [start, end] in chapter scroll progress */
  enter: [number, number]
  /** Supporting line entrance window [start, end] */
  sub: [number, number]
  /** Exit window [start, end] where copy rises and fades out */
  exit: [number, number]
  /** Chapter progress → frame fraction keyframes (flat = hold) */
  curve: Curve
  /** Frame fraction used for the static still view */
  still: number
  ease?: 'soft' | 'gentle'
  bg: string
  textPos: TextPos
  scrim?: boolean
  cta?: boolean
  hero?: boolean
  /** Optional minimum actual canvas frame fraction (0..1) before copy becomes visible */
  minShowFrac?: number
  fit: ArtFit
  anchor?: { id: string; at: number }
}

const std = (a: number, b: number): Curve => [[0, 0], [a, 0], [b, 1], [1, 1]]
const EX: [number, number] = [0.86, 0.98]

export const chapters: Chapter[] = [
  {
    id: 'start',
    n: 1,
    folder: 1,
    title: ['Start where', 'you are'],
    copy: 'A coach, a plan, and support that fits your everyday life.',
    len: 720,
    enter: [0, 0],
    sub: [0, 0],
    exit: [0.78, 0.94],
    curve: std(0.06, 0.72),
    still: 0.9,
    bg: '#faf2e5',
    textPos: 'mid-left',
    cta: true,
    hero: true,
    fit: { wideX: 0.92, portraitX: 0.88, portraitZoom: 1.92, portraitY: 1, splitY: 0.802, topBg: '#faf2e5', botBg: '#f6e4cc', featherTop: 0.09 },
  },
  {
    id: 'orientation-call',
    n: 2,
    folder: 2,
    title: ['Free 15-minute', 'online orientation'],
    copy: 'Meet a counsellor from home and talk through what you want to work on.',
    len: 780,
    enter: [0.40, 0.52],
    sub: [0.45, 0.56],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#f8eee5',
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.94, portraitZoom: 1.48, portraitY: 1, splitY: 0.8, topBg: '#f8eee5', botBg: '#f3e2d0', featherTop: 0.09 },
    anchor: { id: 'programme', at: 0.2 },
  },
  {
    id: 'coaching',
    n: 3,
    folder: 3,
    title: ['One-to-one coaching', 'for your goals'],
    copy: 'Choose a goal with your coach and shape the plan together.',
    len: 780,
    enter: [0.42, 0.54],
    sub: [0.47, 0.58],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#fcf4ea',
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.94, portraitZoom: 1.28, portraitY: 1, splitY: 0.843, topBg: '#fcf4ea', botBg: '#faf0e0', featherTop: 0.09 },
  },
  {
    id: 'workouts',
    n: 4,
    folder: 4,
    title: ['Personalised workouts,', 'five days a week'],
    copy: 'Mobility, cardio and strength, built around your week.',
    len: 780,
    enter: [0.42, 0.54],
    sub: [0.47, 0.58],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#faf0e8',
    textPos: 'mid-left',
    fit: { wideX: 0.9, portraitX: 0.88, portraitZoom: 1.85, portraitY: 1, splitY: 0.8, topBg: '#faf0e8', botBg: '#f3e2d0', featherTop: 0.09 },
  },
  {
    id: 'sanctuary',
    n: 5,
    folder: 5,
    title: ['Weekly Mental', 'Sanctuary'],
    copy: 'Set aside 35 minutes for a guided meditation.',
    len: 640,
    enter: [0.06, 0.20],
    sub: [0.11, 0.24],
    exit: [0.84, 0.96],
    curve: [[0, 0.5], [0.06, 0.5], [0.76, 1], [1, 1]],
    still: 1,
    ease: 'gentle',
    bg: '#fcf2e8',
    textPos: 'mid-left',
    minShowFrac: 0.5,
    fit: { wideX: 0.88, portraitX: 0.85, portraitZoom: 1.82, portraitY: 1, splitY: 0.759, topBg: '#fcf2e8', botBg: '#f8e4d0', featherTop: 0.09 },
  },
  {
    id: 'nutrition',
    n: 6,
    folder: 6,
    title: ['Your kitchen,', 'your nutrition plan'],
    copy: 'Build a customised nutrition plan around the food you prepare at home.',
    len: 800,
    enter: [0.50, 0.62],
    sub: [0.55, 0.66],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#f9ede2',
    textPos: 'mid-left',
    scrim: true,
    minShowFrac: 0.66,
    fit: { wideX: 1, portraitX: 0.72, portraitZoom: 1.38, portraitY: 1, splitY: 0.871, topBg: '#f9ede2', botBg: '#fbeddd', featherTop: 0.14 },
  },
  {
    id: 'habits',
    n: 7,
    folder: 7,
    title: ['Daily habit', 'tracking'],
    copy: 'See the habits you’ve completed, one day at a time.',
    len: 780,
    enter: [0.42, 0.54],
    sub: [0.47, 0.58],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#f9f1e6',
    textPos: 'bot-left',
    scrim: true,
    fit: { wideX: 0.96, portraitX: 0.58, portraitZoom: 1.22, portraitY: 0.94, splitY: 0.8, topBg: '#f9f1e6', botBg: '#f5e5d3', featherTop: 0.08 },
  },
  {
    id: 'follow-ups',
    n: 8,
    folder: 8,
    title: ['Regular follow-ups', 'and feedback'],
    copy: 'When your week changes, you and your coach can adjust the plan.',
    len: 800,
    enter: [0.44, 0.56],
    sub: [0.49, 0.60],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#fcf1e5',
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 0.96, portraitX: 0.94, portraitZoom: 1.18, portraitY: 0.94, splitY: 0.812, topBg: '#fcf1e5', botBg: '#f8e8d5', featherTop: 0.08 },
  },
  {
    id: 'healthy',
    n: 9,
    folder: 9,
    title: ['Healthy', 'and happy'],
    copy: 'Feel more confident in your everyday routine.',
    len: 780,
    enter: [0.42, 0.54],
    sub: [0.47, 0.58],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#fffeef',
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.88, portraitZoom: 1.92, portraitY: 1, splitY: 0.8, topBg: '#fffeef', botBg: '#ecc79e', featherTop: 0.14 },
  },
  {
    id: 'clinical-panel',
    n: 10,
    folder: 10,
    title: ['The clinical', 'advisory panel'],
    copy: 'Meet the clinicians who help guide how Domain Fit supports you.',
    len: 800,
    enter: [0.42, 0.54],
    sub: [0.47, 0.58],
    exit: EX,
    curve: std(0.04, 0.62),
    still: 1,
    bg: '#faedde',
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.95, portraitZoom: 1.32, portraitY: 0.96, splitY: 0.8, topBg: '#faedde', botBg: '#f9ede0', featherTop: 0.09 },
    anchor: { id: 'panel', at: 0.2 },
  },
]

export interface FrameSet { dir: string; width: number; height: number; count: number; urls: string[] }
export const frameSets = frames as unknown as Record<string, FrameSet>
