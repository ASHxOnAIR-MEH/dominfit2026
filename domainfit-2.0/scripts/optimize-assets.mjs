#!/usr/bin/env node
// Stub optimiser: reports per-scene and per-folder sizes and flags oversize frames.
// No image library dependency; actual re-encoding is done with ffmpeg via extract-frames.mjs.
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FRAME_BUDGET_KB = 180; // per-frame warning threshold at 1280px
const SCENE_BUDGET_MB = 25;

function walk(dir) {
  let total = 0;
  let count = 0;
  let big = 0;
  if (!existsSync(dir)) return { total, count, big };
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    const s = statSync(p);
    if (s.isDirectory()) {
      const r = walk(p);
      total += r.total; count += r.count; big += r.big;
    } else {
      total += s.size; count++;
      if (/\.(jpe?g|webp)$/i.test(f) && s.size > FRAME_BUDGET_KB * 1024) big++;
    }
  }
  return { total, count, big };
}

console.log('Asset size report (no files modified)\n');
for (let n = 1; n <= 10; n++) {
  const id = `scene-${String(n).padStart(2, '0')}`;
  const r = walk(join(ROOT, 'public', 'cinematic', id));
  const mb = r.total / 1024 / 1024;
  const flag = mb > SCENE_BUDGET_MB ? '  <-- over scene budget' : '';
  console.log(`${id}: ${r.count} files, ${mb.toFixed(2)} MB, ${r.big} frame(s) > ${FRAME_BUDGET_KB} KB${flag}`);
}
for (const d of ['posters', 'images', 'brand']) {
  const r = walk(join(ROOT, 'public', d));
  console.log(`${d}: ${r.count} files, ${(r.total / 1024 / 1024).toFixed(2)} MB`);
}
console.log('\nTo re-encode, rerun: node scripts/extract-frames.mjs <scene> <video> (fps=24, 1280px, -q:v 3).');
