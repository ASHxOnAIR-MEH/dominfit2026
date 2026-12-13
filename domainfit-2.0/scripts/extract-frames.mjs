#!/usr/bin/env node
// Usage: node scripts/extract-frames.mjs <scene-number|scene-NN> <video-file> [--mobile]
// Extracts frames at 24fps, 1280px wide, JPEG q3 into public/cinematic/scene-NN/frame-%04d.jpg,
// writes public/posters/scene-NN.jpg from the first frame, then rebuilds the manifest.
// Uses ffmpeg from env FFMPEG_PATH or PATH.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, copyFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [, , sceneArg, video, ...rest] = process.argv;
if (!sceneArg || !video) {
  console.error('Usage: node scripts/extract-frames.mjs <scene> <video> [--mobile]');
  process.exit(1);
}
if (!existsSync(video)) {
  console.error(`Video not found: ${video}`);
  process.exit(1);
}
const num = Number(String(sceneArg).replace(/\D/g, ''));
if (!num || num < 1 || num > 10) {
  console.error('Scene must be 1..10');
  process.exit(1);
}
const id = `scene-${String(num).padStart(2, '0')}`;
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
const outDir = join(ROOT, 'public', 'cinematic', id);
mkdirSync(outDir, { recursive: true });
// Clear previous frames (placeholders or old renders) so numbering has no stale tail.
for (const f of readdirSync(outDir)) if (/\.(jpe?g|webp)$/i.test(f)) rmSync(join(outDir, f));

function run(args) {
  const r = spawnSync(ffmpeg, args, { stdio: 'inherit' });
  if (r.status !== 0) {
    console.error(`ffmpeg failed (${r.status ?? r.error}). Set FFMPEG_PATH if ffmpeg is not on PATH.`);
    process.exit(1);
  }
}

run(['-y', '-hide_banner', '-loglevel', 'error', '-i', video, '-vf', 'fps=24,scale=1280:-2', '-q:v', '3', join(outDir, 'frame-%04d.jpg')]);

if (rest.includes('--mobile')) {
  const mDir = join(outDir, 'm');
  rmSync(mDir, { recursive: true, force: true });
  mkdirSync(mDir, { recursive: true });
  run(['-y', '-hide_banner', '-loglevel', 'error', '-i', video, '-vf', 'fps=24,scale=720:-2', '-q:v', '4', join(mDir, 'frame-%04d.jpg')]);
}

const postersDir = join(ROOT, 'public', 'posters');
mkdirSync(postersDir, { recursive: true });
copyFileSync(join(outDir, 'frame-0001.jpg'), join(postersDir, `${id}.jpg`));
console.log(`${id}: ${readdirSync(outDir).filter((f) => f.endsWith('.jpg')).length} frames extracted`);

spawnSync(process.execPath, [join(ROOT, 'scripts', 'build-manifest.mjs')], { stdio: 'inherit' });
