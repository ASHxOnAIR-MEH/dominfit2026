import { readdirSync, readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const cinematicRoot = join(root, 'public', 'cinematic')
const out = {}

const num = (s) => {
  const m = s.match(/(\d+)(?!.*\d)/)
  return m ? parseInt(m[1], 10) : Number.MAX_SAFE_INTEGER
}

function jpegSize(file) {
  const b = readFileSync(file)
  let i = 2
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue }
    const marker = b[i + 1]
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) }
    }
    i += 2 + b.readUInt16BE(i + 2)
  }
  return { width: 1280, height: 720 }
}

if (existsSync(cinematicRoot)) {
  const dirs = readdirSync(cinematicRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^scene-\d+$/i.test(d.name))
    .sort((a, b) => num(a.name) - num(b.name))

  for (const d of dirs) {
    const n = num(d.name)
    const files = readdirSync(join(cinematicRoot, d.name))
      .filter((f) => /\.(jpe?g|webp)$/i.test(f))
      .sort((a, b) => num(a) - num(b) || a.localeCompare(b))
    if (!files.length) continue
    const { width, height } = jpegSize(join(cinematicRoot, d.name, files[0]))
    out[n] = {
      id: d.name,
      frameCount: files.length,
      width,
      height,
      urls: files.map((f) => `/cinematic/${d.name}/${encodeURIComponent(f)}`),
    }
  }
}

mkdirSync(join(root, 'src', 'generated'), { recursive: true })
writeFileSync(join(root, 'src', 'generated', 'cinematic-manifest.json'), JSON.stringify(out))
console.log(Object.entries(out).map(([k, v]) => `scene ${k}: ${v.frameCount} frames ${v.width}x${v.height}`).join('\n'))
