#!/usr/bin/env node
// Validates frame sequences: numbering gaps, zero-byte files, JPEG SOI/EOI markers.
// Exit code 1 if any error is found.
import { readdirSync, statSync, existsSync, openSync, readSync, closeSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = join(ROOT, 'public', 'cinematic');
let errors = 0;
let warnings = 0;

function checkJpeg(file, size) {
  const fd = openSync(file, 'r');
  try {
    const head = Buffer.alloc(2);
    const tail = Buffer.alloc(2);
    readSync(fd, head, 0, 2, 0);
    readSync(fd, tail, 0, 2, size - 2);
    return head[0] === 0xff && head[1] === 0xd8 && tail[0] === 0xff && tail[1] === 0xd9;
  } finally {
    closeSync(fd);
  }
}

function checkDir(dir, label) {
  const files = readdirSync(dir).filter((f) => /^frame-\d+\.(jpe?g|webp)$/i.test(f));
  if (files.length === 0) {
    console.warn(`WARN ${label}: no frames`);
    warnings++;
    return;
  }
  const nums = files.map((f) => Number(/\d+/.exec(f)[0])).sort((a, b) => a - b);
  if (nums[0] !== 1) { console.error(`ERR  ${label}: first frame is ${nums[0]}, expected 1`); errors++; }
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1] + 1) { console.error(`ERR  ${label}: gap between ${nums[i - 1]} and ${nums[i]}`); errors++; }
  }
  for (const f of files) {
    const p = join(dir, f);
    const size = statSync(p).size;
    if (size === 0) { console.error(`ERR  ${label}/${f}: zero bytes`); errors++; continue; }
    if (/\.jpe?g$/i.test(f) && !checkJpeg(p, size)) { console.error(`ERR  ${label}/${f}: missing JPEG SOI/EOI markers (truncated?)`); errors++; }
  }
  console.log(`OK   ${label}: ${files.length} frames checked`);
}

if (!existsSync(base)) {
  console.error('public/cinematic not found');
  process.exit(1);
}
for (let n = 1; n <= 10; n++) {
  const id = `scene-${String(n).padStart(2, '0')}`;
  const dir = join(base, id);
  if (!existsSync(dir)) { console.warn(`WARN ${id}: folder missing`); warnings++; continue; }
  checkDir(dir, id);
  if (existsSync(join(dir, 'm'))) checkDir(join(dir, 'm'), `${id}/m`);
}
console.log(`\n${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
