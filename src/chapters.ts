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
  fit: ArtFit
  anchor?: { id: string; at: number }
}

const std = (a: number, b: number): Curve => [[0, 0], [Math.min(a, 0.04), 0], [Math.max(b, 0.94), 1], [1, 1]]
const EN: [number, number] = [0.02, 0.18]
const SUB: [number, number] = [0.08, 0.18]
const EX: [number, number] = [0.65, 0.85]

export const chapters: Chapter[] = [
  {
    id: 'start',
    n: 1,
    folder: 1,
    title: ['Start where', 'you are'],
    copy: 'A coach, a plan, and support that fits your everyday life.',
    len: 520,
    enter: [0, 0],
    sub: [0, 0],
    exit: EX,
    curve: std(0.08, 0.85),
    still: 0.9,
    bg: '#f6ebd4',
    textPos: 'mid-left',
    cta: true,
    hero: true,
    fit: { wideX: 0.92, portraitX: 0.74, portraitZoom: 1.45, portraitY: 0.86, splitY: 0.85, topBg: '#f6ebd4', botBg: '#f4e9d5' },
  },
  {
    id: 'orientation-call',
    n: 2,
    folder: 2,
    title: ['Free 15-minute', 'online orientation'],
    copy: 'Meet a counsellor from home and talk through what you want to work on.',
    len: 560,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: std(0.14, 0.86),
    still: 1,
    bg: '#f8f3df',
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.94, portraitZoom: 1.16, portraitY: 1, splitY: 0.85, topBg: '#f8f3df', botBg: '#f7f2de' },
    anchor: { id: 'programme', at: 0.2 },
  },
  {
    id: 'coaching',
    n: 3,
    folder: 3,
    title: ['One-to-one coaching', 'for your goals'],
    copy: 'Choose a goal with your coach and shape the plan together.',
    len: 560,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: std(0.14, 0.86),
    still: 1,
    bg: '#f8f2df',
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.94, portraitZoom: 1.15, portraitY: 1, splitY: 0.85, topBg: '#f8f2df', botBg: '#f7f1de' },
  },
  {
    id: 'workouts',
    n: 4,
    folder: 4,
    title: ['Personalised workouts,', 'five days a week'],
    copy: 'Mobility, cardio and strength, built around your week.',
    len: 520,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: std(0.12, 0.84),
    still: 0.7,
    bg: '#f6eee2',
    textPos: 'mid-left',
    fit: { wideX: 0.9, portraitX: 0.66, portraitZoom: 1.45, portraitY: 0.86, splitY: 0.853, topBg: '#f6eee2', botBg: '#f1e1ca' },
  },
  {
    id: 'sanctuary',
    n: 5,
    folder: 5,
    title: ['Weekly Mental', 'Sanctuary'],
    copy: 'Set aside 35 minutes for a guided meditation.',
    len: 620,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: std(0.1, 0.82),
    still: 1,
    ease: 'gentle',
    bg: '#f6eee0',
    textPos: 'mid-left',
    fit: { wideX: 0.88, portraitX: 0.64, portraitZoom: 1.45, portraitY: 0.86, splitY: 0.794, topBg: '#f6eee0', botBg: '#f0e1cc' },
  },
  {
    id: 'nutrition',
    n: 6,
    folder: 6,
    title: ['Your kitchen,', 'your nutrition plan'],
    copy: 'Build a customised nutrition plan around the food you prepare at home.',
    len: 580,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: [[0, 0], [0.12, 0], [0.44, 0.5], [0.54, 0.56], [0.86, 1], [1, 1]],
    still: 0.5,
    bg: '#f8eddb',
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.58, portraitZoom: 1.16, portraitY: 0.96, splitY: 0.818, topBg: '#f8eddb', botBg: '#f1dcbf', featherTop: 0.14 },
  },
  {
    id: 'habits',
    n: 7,
    folder: 7,
    title: ['Daily habit', 'tracking'],
    copy: 'See the habits you’ve completed, one day at a time.',
    len: 560,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: [[0, 0], [0.14, 0], [0.85, 0.955], [1, 0.955]],
    still: 0.955,
    bg: '#f8f1df',
    textPos: 'bot-left',
    scrim: true,
    fit: { wideX: 0.96, portraitX: 0.9, portraitZoom: 1.12, portraitY: 0.82, splitY: 0.869, topBg: '#f8f1df', botBg: '#f5e6d3' },
  },
  {
    id: 'follow-ups',
    n: 8,
    folder: 8,
    title: ['Regular follow-ups', 'and feedback'],
    copy: 'When your week changes, you and your coach can adjust the plan.',
    len: 580,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: std(0.14, 0.86),
    still: 1,
    bg: '#f8f1de',
    textPos: 'top-left',
    scrim: true,
    fit: { wideX: 0.96, portraitX: 0.9, portraitZoom: 1.08, portraitY: 0.82, splitY: 0.888, topBg: '#f8f1de', botBg: '#f7e7d7' },
  },
  {
    id: 'healthy',
    n: 9,
    folder: 9,
    title: ['Healthy', 'and happy'],
    copy: 'Feel more confident in your everyday routine.',
    len: 560,
    enter: [0.28, 0.44],
    sub: [0.33, 0.44],
    exit: [0.7, 0.86],
    curve: std(0.04, 0.78),
    still: 1,
    bg: '#f6ddb3',
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.66, portraitZoom: 1.2, portraitY: 0.88, splitY: 0.81, topBg: '#f6ddb3', botBg: '#e6bc8f', featherTop: 0.12 },
  },
  {
    id: 'clinical-panel',
    n: 10,
    folder: 10,
    title: ['The clinical', 'advisory panel'],
    copy: 'Meet the clinicians who help guide how Domain Fit supports you.',
    len: 580,
    enter: EN,
    sub: SUB,
    exit: EX,
    curve: std(0.12, 0.85),
    still: 1,
    bg: '#f8eddb',
    textPos: 'mid-left',
    scrim: true,
    fit: { wideX: 1, portraitX: 0.96, portraitZoom: 1.15, portraitY: 0.9, splitY: 0.85, topBg: '#f8eddb', botBg: '#f8e9d8' },
    anchor: { id: 'panel', at: 0.2 },
  },
]

export interface FrameSet { dir: string; width: number; height: number; count: number; urls: string[] }
export const frameSets = frames as unknown as Record<string, FrameSet>
