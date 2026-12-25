// Builds src/generated/frames.json from the REAL files in public/.
// Folders: "Video N" (any case / spacing). Frames: .jpg/.jpeg (any case), sorted numerically.
import { readdirSync, readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const candidates = [join(root, 'public', 'img'), join(root, 'public')]
const base = candidates.find(
  (p) => existsSync(p) && readdirSync(p, { withFileTypes: true }).some((d) => d.isDirectory() && /^video\s*\d+$/i.test(d.name)),
)
if (!base) throw new Error('No "video N" folders found under public/img or public')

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
  return { width: 16, height: 9 }
}

const publicRoot = join(root, 'public')
const out = {}
const dirs = readdirSync(base, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^video\s*\d+$/i.test(d.name))
  .sort((a, b) => num(a.name) - num(b.name))

for (const d of dirs) {
  const n = num(d.name)
  const files = readdirSync(join(base, d.name))
    .filter((f) => /\.jpe?g$/i.test(f))
    .sort((a, b) => num(a) - num(b) || a.localeCompare(b))
  if (!files.length) continue
  const rel = base.slice(publicRoot.length).replace(/\\/g, '/')
  const prefix = `${rel}/${d.name}`.split('/').filter(Boolean).map(encodeURIComponent).join('/')
  const { width, height } = jpegSize(join(base, d.name, files[0]))
  out[n] = { dir: d.name, width, height, count: files.length, urls: files.map((f) => `/${prefix}/${encodeURIComponent(f)}`) }
}

// Prefer continuous stickman v2 sequences when present (keeps public/Video 1–10 untouched as backup)
const stickmanV2Root = join(publicRoot, 'stickman-v2')
if (existsSync(stickmanV2Root)) {
  const v2Dirs = readdirSync(stickmanV2Root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^scene-\d+$/i.test(d.name))
    .sort((a, b) => num(a.name) - num(b.name))
  for (const d of v2Dirs) {
    const n = num(d.name)
    const files = readdirSync(join(stickmanV2Root, d.name))
      .filter((f) => /\.jpe?g$/i.test(f))
      .sort((a, b) => num(a) - num(b) || a.localeCompare(b))
    if (!files.length) continue
    const { width, height } = jpegSize(join(stickmanV2Root, d.name, files[0]))
    out[n] = {
      dir: `stickman-v2/${d.name}`,
      width,
      height,
      count: files.length,
      urls: files.map((f) => `/stickman-v2/${d.name}/${encodeURIComponent(f)}`),
    }
  }
}

mkdirSync(join(root, 'src', 'generated'), { recursive: true })
writeFileSync(join(root, 'src', 'generated', 'frames.json'), JSON.stringify(out))
console.log(Object.entries(out).map(([k, v]) => `video ${k}: ${v.count} frames ${v.width}x${v.height}`).join('\n'))
