import manifest from '../generated/cinematic-manifest.json'

export interface ChapterConfig {
  n: number
  id: string
  lines: string[]
  copy?: string
  cta?: { label: string; to: string }
  secondaryCta?: { label: string; to: string }
  align: 'left' | 'right' | 'center'
  focusX: number
  focusY: number
}

export interface SceneManifest {
  id: string
  frameCount: number
  width: number
  height: number
  urls: string[]
}

export const sceneManifest = manifest as unknown as Record<string, SceneManifest>

export const chapters: ChapterConfig[] = [
  {
    n: 1,
    id: 'beginning',
    lines: ['I am in the Right Place.', 'At the Right Time.', 'Doing the Right Thing.'],
    align: 'left',
    focusX: 0.5,
    focusY: 0.45,
  },
  {
    n: 2,
    id: 'orientation',
    lines: ['Every journey begins with a conversation.', 'Your free 15-minute orientation.'],
    cta: { label: 'Book Free Demo', to: '/book-demo' },
    align: 'left',
    focusX: 0.6,
    focusY: 0.45,
  },
  {
    n: 3,
    id: 'assessment',
    lines: ['Understand your body.', 'Build a programme around you.'],
    align: 'left',
    focusX: 0.55,
    focusY: 0.45,
  },
  {
    n: 4,
    id: 'workouts',
    lines: ['35 minutes.', 'Train with purpose.'],
    copy: 'Personalized live workouts designed around your fitness level.',
    align: 'left',
    focusX: 0.55,
    focusY: 0.45,
  },
  {
    n: 5,
    id: 'sanctuary',
    lines: ['A stronger body.', 'A calmer mind.'],
    copy: 'Make time for your mental sanctuary.',
    align: 'left',
    focusX: 0.55,
    focusY: 0.45,
  },
  {
    n: 6,
    id: 'nutrition',
    lines: ['Fuel your body.', 'Nourish your life.'],
    copy: 'Build nutritional habits that fit your lifestyle.',
    align: 'left',
    focusX: 0.55,
    focusY: 0.65,
  },
  {
    n: 7,
    id: 'habits',
    lines: ['Small actions.', 'Consistent progress.'],
    copy: 'Personalized habits that become part of everyday life.',
    align: 'left',
    focusX: 0.55,
    focusY: 0.45,
  },
  {
    n: 8,
    id: 'followup',
    lines: ['You are never on this journey alone.'],
    copy: 'Personal follow-ups. Meaningful progress. Continuous guidance.',
    align: 'left',
    focusX: 0.55,
    focusY: 0.45,
  },
  {
    n: 9,
    id: 'expertise',
    lines: ['Fitness guided by expertise.', 'Health supported by science.'],
    cta: { label: 'Meet Our Expert Panel', to: '/expert-panel' },
    align: 'left',
    focusX: 0.55,
    focusY: 0.45,
  },
  {
    n: 10,
    id: 'transformation',
    lines: ['Become a healthier version of yourself.', 'Your journey starts here.'],
    cta: { label: 'Book Free Demo', to: '/book-demo' },
    secondaryCta: { label: 'Explore Our Programmes', to: '/programmes' },
    align: 'left',
    focusX: 0.5,
    focusY: 0.45,
  },
]
