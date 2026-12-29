# domainfit — Continuous Scroll Animation QA & Performance Audit

**Date:** 2026-12-29  
**Scope:** Verification and surgical optimisation of the redesigned continuous scroll-controlled canvas animation (`src/Chapter.tsx`, `src/FrameCanvas.tsx`, `src/frameSequence.ts`, `src/chapters.ts`, `src/styles.css`).  
**Baseline Preserved:** `1,149` stitched frames, `10` chapters, `CHAPTER_SVH_MOBILE = 185`, `CHAPTER_SVH_DESKTOP = 240`, single sticky `<canvas>`, strict linear `1:1` scroll-to-frame mapping (`round(progress * 1148)`), zero easing in frame progression, unchanged `public/` assets, unchanged typography/copy, unchanged WhatsApp booking and static mode.

---

## 1. Executive Summary

| Verification Pillar | Status | Key Observed Result |
|---|---|---|
| **Linear Scroll-to-Frame Mapping** | **PASS** | `runwayStart = 0 px`, `runwayDeltaPx = 0.0 px` across `360×800`, `390×844`, `430×932`, and `1440×900`; zero easing in frame selection |
| **Uniform Frame Targets (0%–100%)** | **PASS** | `0`-frame error across all 11 checkpoints in **both** forward (`0% → 100%`) and reverse (`100% → 0%`) scrolling |
| **0-Frame Lockstep Smooth Scrolling** | **PASS** | Eliminated 2-rAF pipeline delay and artificial 45% chase damping; slow-scroll lag reduced to **`0.00` avg / `0` max** on mobile & desktop |
| **Mobile Layout & Memory Efficiency** | **PASS** | Mobile scroll layouts reduced **−91.7%** (`346 → 35`); cold-load requests **−50.5%** (`107 → 53`); end JS heap **−46.9%** (`19.45 MB → 10.32 MB`); cache strictly capped (`peak 90 / 112` mobile, `114 / 160` desktop) |
| **Mobile & Desktop Camera Composition** | **PASS** | Refined Ch 02, 03, 04, 06, and 10 portrait framing; zero clipped subjects, zero faded cabinet edges, zero dock-text collisions, zero visible seams |
| **Chapter Transitions & Closing Handoff** | **PASS** | Single sticky stage, `0` blank frames, `0` artificial pauses/snapping, seamless tone-matched handoff into `#orientation` |
| **Production Build** | **PASS** | `npm run build` (`tsc --noEmit && vite build`) exited `0` (`dist/assets/index-DbrqfqOW.css 17.72 kB`, `dist/assets/index-BOxsEddu.js 443.42 kB`) |

---

## 2. Source Media Timing & 1,149-Frame Stitching Audit

Before assuming uniform FPS across the animation reel, all 10 source MP4 containers in `production/stickman-continuous/videos/` (`mvhd`/`mdhd`/`stts` atoms) and all extracted frames in `public/stickman-v2/scene-01`–`scene-10` were inspected directly:

| Scene | Source MP4 Duration | Source Frames | Source FPS | Extracted JPEGs | Avg Frame KB | Folder MB | Reel Slice (`buildContinuousReel`) | Reel Frames | Effective Timing |
|---:|---:|---:|---:|---:|---:|---:|---|---:|---|
| 01 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `76.2 KB` | `9.01 MB` | `18..119` (trims 0.75s idle intro, dedupes seam) | `102` | `24.0 FPS` (`4.250 s`) |
| 02 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `97.4 KB` | `11.51 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 03 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `126.8 KB` | `14.98 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 04 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `92.3 KB` | `10.91 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 05 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `68.9 KB` | `8.14 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 06 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `87.0 KB` | `10.28 MB` | `0..48 step 3` (17f static hold) + `51..119` (69f) | `86` | Static hold `3×` compressed; active kitchen motion `24.0 FPS` |
| 07 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `100.4 KB` | `11.87 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 08 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `88.9 KB` | `10.51 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 09 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `88.5 KB` | `10.45 MB` | `0..119` | `120` | `24.0 FPS` (`5.000 s`) |
| 10 | `5.0417 s` | 121 | `24.000` (CFR) | 121 (`1920×1080`) | `115.7 KB` | `13.67 MB` | `0..120` (inclusive final frame) | `121` | `24.0 FPS` (`5.042 s`) |
| **Total** | **`50.417 s`** | **1,210** | **`24.000` CFR** | **1,210** | **`94.2 KB`** | **`111.33 MB`** | **Continuous 1,149-frame reel (`0..1148`)** | **`1,149`** | **`47.875 s` uniform reel @ 24 FPS** |

**Key Timing Findings:**
- All 10 source MP4 clips have **identical constant frame rate (`24.000 FPS`)** and zero variable-frame-rate drift.
- Because `frameIndex = Math.round(progress * 1148)` maps linearly over one unbroken sticky container (`10` equal `chapter-slice` segments), every scroll pixel produces identical reel-frame progression from frame `0` to frame `1,148`:
  - **`390×844`:** `15,614 px / 1,148 intervals = 13.601 px/frame` (`326.4 px` per 24-FPS animation second).
  - **`1440×900`:** `21,600 px / 1,148 intervals = 18.815 px/frame` (`451.6 px` per 24-FPS animation second).
  - **`360×800`:** `14,800 px / 1,148 intervals = 12.892 px/frame` (`309.4 px` per animation second).
  - **`430×932`:** `17,242 px / 1,148 intervals = 15.019 px/frame` (`360.5 px` per animation second).

---

## 3. Task 1 — Scroll Geometry: Original vs. Revised Measurements

### Original Geometry Defect Diagnosed
1. **1 px header overflow & runway mismatch:** `.site-header` combined `.site-header__bar { height: var(--header) }` (`60px` / `64px`) with `border-bottom: 1px solid ...`, making `header.offsetHeight = 61px` (mobile) / `65px` (desktop) while `.stage` pinned at `top: 60px` / `64px` (`runwayStart = 1 px`, `runwayDeltaPx = -1.0 px`).
2. **Per-scroll DOM query & `innerHeight` vs `100svh` drift risk:** `useTimelineProgress` in `src/Chapter.tsx` queried `document.querySelector('.site-header')?.offsetHeight` on every scroll rAF and calculated `stageH = window.innerHeight - hdr` instead of reading the actual `.stage` box (`100svh - var(--header)`). On mobile browsers whose address bar retracts mid-scroll, `window.innerHeight` grows by ~60–90 px while `100svh` stays fixed, causing premature arrival at `p = 1.0`.

### Revised Geometry Measurements
- Replaced `border-bottom: 1px` with `box-shadow: inset 0 -1px 0 var(--df-header-border)` on `.site-header` (visually identical, exact `60px` / `64px` box height).
- Passed `stageRef` into `useTimelineProgress(expRef, stageRef, progress)` to cache `stickyTop = parseFloat(getComputedStyle(stageEl).top)` and `effectiveScrollDistance = Math.max(1, expEl.getBoundingClientRect().height - stageEl.getBoundingClientRect().height)` on mount/resize/ResizeObserver, reading only `expEl.getBoundingClientRect().top` per scroll tick:
  ```ts
  progress = Math.max(0, Math.min(1, (stickyTop - expRectTop) / effectiveScrollDistance))
  // Mathematically equivalent to clamp((scrollY - runwayStart) / effectiveScrollDistance, 0, 1)
  frameIndex = Math.round(progress * (totalFrames - 1)) // totalFrames = 1149
  ```

| Viewport | Metric | Original Baseline | Revised | Delta |
|---|---|---:|---:|---|
| **`390×844` (DPR 2)** | Header height / Sticky top | `61 px` / `60 px` | **`60 px` / `60 px`** | Exact match |
| **`390×844` (DPR 2)** | Stage height / Experience height | `784 px` / `16,398 px` | **`784 px` / `16,398 px`** | Preserved (`CHAPTER_SVH_MOBILE = 185`) |
| **`390×844` (DPR 2)** | `runwayStart` | `1 px` | **`0 px`** | Eliminated 1 px dead scroll |
| **`390×844` (DPR 2)** | `effectiveScrollDistance` vs code runway | `15,614 px` vs `15,615 px` (`-1 px`) | **`15,614 px` vs `15,614 px` (`0 px`)** | Exact `0.0 px` parity |
| **`390×844` (DPR 2)** | Per-chapter slice heights (×10) | `1,561.4 px` × 10 | **`1,561.4 px` × 10** | 100% uniform |
| **`390×844` (DPR 2)** | Canvas resolution / Horizontal overflow | `780×1568` / `0 px` | **`780×1568` / `0 px`** | DPR-2 sharp, zero overflow |
| **`1440×900` (DPR 1)** | Header height / Sticky top | `65 px` / `64 px` | **`64 px` / `64 px`** | Exact match |
| **`1440×900` (DPR 1)** | `runwayStart` / `runwayDeltaPx` | `1 px` / `-1.0 px` | **`0 px` / `0.0 px`** | Exact `0.0 px` parity |
| **`1440×900` (DPR 1)** | `effectiveScrollDistance` / Slices (×10) | `21,600 px` / `2,160.0 px` × 10 | **`21,600 px` / `2,160.0 px` × 10** | 100% uniform |
| **`360×800` (DPR 2)** | Header / Sticky / `runwayStart` / Runway / Overflow | — | **`60` / `60` / `0` / `14,800 px` / `0 px`** | Verified clean |
| **`430×932` (DPR 2)** | Header / Sticky / `runwayStart` / Runway / Overflow | — | **`60` / `60` / `0` / `17,242 px` / `0 px`** | Verified clean |

---

## 4. Task 2 — Expected vs. Observed Frame Progression (Forward & Reverse)

Verified on both **`390×844`** (`effectiveScrollDistance = 15,614 px`, `runwayStart = 0`) and **`1440×900`** (`effectiveScrollDistance = 21,600 px`, `runwayStart = 0`) across all 11 checkpoints in **forward (`0% → 100%`)** and **reverse (`100% → 0%`)** directions:

| Progress | Expected Frame | `390×844` `scrollY` | `390×844` Fwd Drawn | `390×844` Rev Drawn | `1440×900` `scrollY` | `1440×900` Fwd Drawn | `1440×900` Rev Drawn | Error (`Δ`) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `0%` | `0` | `0 px` | **`0`** | **`0`** | `0 px` | **`0`** | **`0`** | `0` |
| `10%` | `115` | `1,561 px` | **`115`** | **`115`** | `2,160 px` | **`115`** | **`115`** | `0` |
| `20%` | `230` | `3,123 px` | **`230`** | **`230`** | `4,320 px` | **`230`** | **`230`** | `0` |
| `30%` | `344` | `4,684 px` | **`344`** | **`344`** | `6,480 px` | **`344`** | **`344`** | `0` |
| `40%` | `459` | `6,246 px` | **`459`** | **`459`** | `8,640 px` | **`459`** | **`459`** | `0` |
| `50%` | `574` | `7,807 px` | **`574`** | **`574`** | `10,800 px` | **`574`** | **`574`** | `0` |
| `60%` | `689` | `9,368 px` | **`689`** | **`689`** | `12,960 px` | **`689`** | **`689`** | `0` |
| `70%` | `804` | `10,930 px` | **`804`** | **`804`** | `15,120 px` | **`804`** | **`804`** | `0` |
| `80%` | `918` | `12,491 px` | **`918`** | **`918`** | `17,280 px` | **`918`** | **`918`** | `0` |
| `90%` | `1033` | `14,053 px` | **`1033`** | **`1033`** | `19,440 px` | **`1033`** | **`1033`** | `0` |
| `100%` | `1148` | `15,614 px` | **`1148`** | **`1148`** | `21,600 px` | **`1148`** | **`1148`** | `0` |

- **Maximum error across all 44 measurements (forward + reverse × mobile + desktop):** **`0` frames**.
- **Reverse settle latency (`100% → 0%`):** `13–77 ms` on mobile, `9–84 ms` on desktop (exact frame painted immediately on decode with zero drift).

---

## 5. Task 3 — Rendering Performance: Original vs. Revised Measurements

### Rendering Issues Identified in Baseline Audit
1. **Artificial delayed frame chasing (`src/FrameCanvas.tsx`):** `draw()` restricted immediate cache hits to `abs <= 2 || abs > 24`, forcing normal trackpad/touch deltas (`3..24` frames) to chase `target` at 45% per tick over multiple rAF frames even when `target` was already decoded in memory.
2. **2-rAF pipeline latency between scroll typography and canvas (`src/FrameCanvas.tsx`):** `useTimelineProgress` already coalesced scroll updates onto rAF #1, yet `FrameCanvas.update()` scheduled a second `requestAnimationFrame(draw)` (rAF #2), placing the canvas consistently 1 display frame behind Motion's typography overlays.
3. **Idle 60 FPS rAF busy-loop during uncached waits (`src/FrameCanvas.tsx`):** `if (current !== target) schedule()` re-queued `draw()` every 16 ms while waiting on network/decode even though `seq.onFrame` already notifies on decode completion.
4. **339 layout thrashings on mobile during scrolling (`src/styles.css`):** `.mobile-dock__dots i` animated `transition: width 0.22s ease` without CSS layout containment on `.mobile-dock`, triggering full-document reflows on every animation tick across chapter transitions (`layouts: 7 → 346` on mobile vs `7 → 7` on desktop).
5. **Heavy cold-load prefetch & unbounded desktop cache profile on mobile (`src/frameSequence.ts`):** Hardcoded `AHEAD = 54`, `KEEP_AHEAD = 130`, `KEEP_BEHIND = 64`, and eager reel-wide landmarks at `t = 0` triggered **`107` requests / `12.75 MB`** before the user scrolled a single pixel, and allowed up to `~214` decoded `1920×1080` bitmaps in memory simultaneously.
6. **Non-directional `done()` cache acceptance & empty-src abort hazard (`src/frameSequence.ts`):** `done()` checked `center - KEEP_BEHIND - AHEAD .. center + KEEP_AHEAD + AHEAD` regardless of reverse scroll direction, and `p.img.src = ''` risked spurious empty-src requests instead of clean 1×1 data-URI aborts.
7. **Per-frame hex parsing & redundant chapter overlay re-renders (`src/FrameCanvas.tsx`, `src/Chapter.tsx`):** `resolveFit()` parsed hex colours on every canvas paint, and `ChapterOverlay` / `MobileDock` were unmemoized so all 10 overlays re-rendered on each of the ~17 chapter-boundary `activeN` transitions.

### Original vs. Revised Benchmark Telemetry (Playwright + Chromium CDP)

| Metric | Mobile `390×844` Original | Mobile `390×844` Revised | Desktop `1440×900` Original | Desktop `1440×900` Revised |
|---|---:|---:|---:|---:|
| **First ready canvas (`readyMs`)** | `1,600 ms` | **`1,325 ms`** (−17.2%) | `1,568 ms` | **`1,362 ms`** (−13.1%) |
| **Cold-load requests (before scroll)** | `107 reqs` | **`53 reqs`** (−50.5%) | `107 reqs` | **`61 reqs`** (−43.0%) |
| **Cold-load transfer (before scroll)** | `12.75 MB` | **`8.30 MB`** (−34.9%) | `12.75 MB` | **`8.90 MB`** (−30.2%) |
| **Full multi-pass frame bytes** | `47.44 MB` | **`44.88 MB`** (−5.4%) | `45.59 MB` | **`44.13 MB`** (−3.2%) |
| **Peak decoded frames in cache** | Unbounded (~214 max) | **`90`** (hard cap `112`) | Unbounded (~214 max) | **`114`** (hard cap `160`) |
| **End JS Heap (CDP `JSHeapUsedSize`)** | `19.45 MB` | **`10.32 MB`** (−46.9%) | `14.39 MB` | **`10.23 MB`** (−28.9%) |
| **End DOM Nodes (CDP `Nodes`)** | `770` | **`643`** (−16.5%) | `619` | **`512`** (−17.3%) |
| **Layout count (`start → end`)** | `7 → 346` (+339) | **`7 → 35`** (+28, **−91.7%**) | `7 → 7` (0) | **`7 → 7`** (0) |
| **Style recalcs (`start → end`)** | `6 → 422` | **`6 → 323`** (−23.5%) | `7 → 123` | **`7 → 105`** (−14.6%) |
| **React chapter commits (`0%→100%`)** | 17 (×10 overlays) | **`17`** (`React.memo` isolated; `0` per-frame) | 17 (×10 overlays) | **`17`** (`React.memo` isolated; `0` per-frame) |
| **Slow scroll (`60×28px @ 16ms`) avg / max lag** | `0.73` / `3` frames | **`0.00` / `0` frames** | `0.52` / `2` frames | **`0.00` / `0` frames** |
| **Slow scroll blank canvas frames** | `0` | **`0`** | `0` | **`0`** |
| **Fast flick (`48%` reel in 28 ticks) avg / max lag** | `15.6` / `38` frames | **`5.5` / `12` frames** (−65% / −68%) | `13.6` / `35` frames | **`12.1` / `29` frames** |
| **Fast flick settle time after stop / settled lag** | `143 ms` / `0` | **`17 ms`** (8.4× faster) / **`0`** | `88 ms` / `0` | **`193 ms`** / **`0`** |
| **Cold jump settle (`0.97 / 0.18 / 0.50 / 0.89`)** | `144 / 95 / 98 / 98 ms` | **`135 / 119 / 79 / 102 ms`** | `86 / 145 / 87 / 93 ms` | **`102 / 120 / 85 / 97 ms`** |
| **Console / Page / HTTP errors** | `0` | **`0`** | `0` | **`0`** |

*(Note: `mediumFlick` tested three rapid 10-frame steps on cold-returning to frame 0: step 1 hit cached frame 10 with `0` lag; steps 2–3 crossed into uncached frames and settled to `0` lag immediately upon async decode, proving zero artificial chasing when cached and zero stale overwrites when decoding.)*

---

## 6. Task 4 — Camera Composition Audit (`src/chapters.ts`)

All 10 chapters and inter-chapter transitions were visually inspected at `390×844` (plus spot checks at `360×800`, `430×932`, and `1440×900`):

| Ch | Scene | Original Portrait Fit (`zoom / X / Y`) | Revised Portrait Fit (`zoom / X / Y`) | Visual Finding & Resolution |
|---:|---|---|---|---|
| 01 | `start` (Bench Hero) | `1.84 / 0.88 / 0.94` | Unchanged | Clean bench grounding, generous CTA clearance, zero seams. |
| 02 | `orientation-call` | `1.52 / 0.94 / 0.90` (`botBg: #F1DCC5`) | **`1.50 / 0.96 / 0.91`** (`botBg: #F8ECDF`) | Removed dark tan `#F1DCC5` band beneath chair legs; soft linen blend keeps mobile dock text 100% clear of chair outlines. |
| 03 | `coaching` | `1.32 / 0.94 / 0.86` | **`1.30 / 0.92 / 0.91`** | Lowered lifted table/chair legs (`0.86 → 0.91`) while keeping bottom dock completely clear and giving the coach's right shoulder margin. |
| 04 | `workouts` | `1.82 / 0.86 / 0.94` | **`1.80 / 0.92 / 0.94`** | Centered stickman & both triangle dumbbells symmetrically within the `390px` stage. |
| 05 | `sanctuary` | `1.72 / 0.86 / 0.90` | Unchanged | Calm centered posture, full meditation mat, clean floor band. |
| 06 | `nutrition` | `1.34 / 0.70 / 0.86` (`featherTop: 0.08`) | **`1.46 / 0.56 / 0.88`** (`featherTop: 0.05`) | Cropped out half-visible, feathered top-right kitchen cabinet line; frames full cutting board, cucumber, stickman, and salad bowl cleanly while smoothing the Ch 05 → 06 → 07 camera pan (`0.86 → 0.56 → 0.54`). |
| 07 | `habits` | `1.15 / 0.54 / 0.74` | Unchanged | All 4 green checkmarks + stickman fully uncropped at `360–430px`. |
| 08 | `follow-ups` | `1.14 / 0.94 / 0.74` | Unchanged | Both characters + TUE/WED/THU calendar cleanly framed. |
| 09 | `healthy` | `1.84 / 0.88 / 0.94` | Unchanged | 3-stop directional sky gradient (`#FEF6DB → #F7DFBC → #F6DDBF`) blends seamlessly with zero colour cliff. |
| 10 | `clinical-panel` | `1.24 / 0.95 / 0.80` | **`1.20 / 1.00 / 0.80`** | Fixed slight right-edge clipping of the far-right clinician's chair back; all 5 figures fit cleanly at `360×800`, `390×844`, and `430×932`. |

---

## 7. Task 5 — Chapter Transition & Closing Handoff Verification

All transition invariants were verified programmatically and via screenshots (`trans-01-02`, `trans-05-06`, `trans-08-09`, `trans-09-10`, `trans-10-closing`):

- **Single sticky stage:** Confirmed `1` `.experience` container, `1` `.stage` sticky element, `1` `<canvas>` element — zero separate sticky sections.
- **No artificial pauses / snapping / scroll hijacking:** Native browser scroll only; `10` equal `.chapter-slice` tracks (`1,561.4 px` mobile / `2,160.0 px` desktop); zero CSS scroll-snap, zero wheel interception.
- **No blank canvas frames:** `blankCount = 0` across all forward, reverse, slow, fast, and jump tests (`frame__poster` covers initial hydration until `data-ready="1"`, and bidirectional `nearest()` fallback prevents blanks on fast flicks).
- **No delayed chasing or stale overwrites:** Exact cached target paints synchronously in the scroll rAF tick (`slowScroll` lag `0.00`); `draw()` only accepts fallback frames strictly closer to `target` than `current` (`Math.abs(target - fi) < Math.abs(target - current)`).
- **Seamless closing handoff (`#orientation`):** At `scrollY = effectiveScrollDistance + 300 px`:
  - Canvas locks cleanly at `p = 1.0000`, `drawn = 1148` (final Clinical Panel frame).
  - Chapter 10 overlay exits cleanly before handoff (`exit: [0.986, 0.997]`, `aria-hidden="true"`, `inert`).
  - Closing section top background (`#FBEDE0` fading into `#FCF0E2`) matches Chapter 10's bottom floor (`#FBEDE0`) with zero visible seam.

---

## 8. Summary of Improvements Made

1. **[src/Chapter.tsx](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/Chapter.tsx):** Updated `useTimelineProgress` to measure actual sticky `.stage` height and CSS `top` offset via `stageRef` (cached on mount/resize/ResizeObserver; removes per-scroll `querySelector('.site-header')?.offsetHeight` and fixes `100svh` vs `innerHeight` mobile drift). Wrapped `ChapterOverlay` and `MobileDock` in `React.memo`.
2. **[src/FrameCanvas.tsx](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/FrameCanvas.tsx):** Removed artificial 45% frame chasing so cached targets paint 1:1 immediately; eliminated the 2-rAF pipeline delay by painting inside the scroll rAF tick; removed idle 60 FPS rAF spin during decode waits; pre-resolved hex colour waypoints once per effect instead of per frame.
3. **[src/frameSequence.ts](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/frameSequence.ts):** Implemented viewport/device-memory-aware loader profiles (`maxCache: 112` mobile / `160` desktop with farthest-first eviction), deferred reel-wide landmarks until after first scroll (`initAhead: 24` mobile / `32` desktop), added 2 express slots (`fetchPriority="high"`) for the live target frame, fixed direction-aware `done()` retention bounds for reverse scrolling, and replaced `img.src = ''` with a 1×1 transparent data URI abort.
4. **[src/styles.css](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/styles.css):** Changed `.site-header` divider from `border-bottom: 1px` to `box-shadow: inset 0 -1px 0` (exact `60px`/`64px` height, `runwayStart = 0`, `runwayDeltaPx = 0`). Added `contain: layout style` to `.mobile-dock` and removed animated `width` transition on `.mobile-dock__dots i` (−91.7% mobile scroll layout thrashing).
5. **[src/chapters.ts](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/chapters.ts):** Refined portrait framing for Chapters 02, 03, 04, 06, and 10 without altering copy, timing windows, or the `1,149`-frame reel.

---

## 9. Remaining Limitations

1. **Full-HD JPEG Payload (`1920×1080`, ~94 KB/frame avg):** Because existing `public/` assets were preserved untouched, mobile devices still download desktop-resolution `1920×1080` JPEGs (`~45 MB` across a full multi-pass scroll). If asset regeneration is approved in a future phase, shipping `780–960px`-wide WebP/AVIF mobile variants (`~20–30 KB/frame`) would cut mobile network transfer and GPU decode memory by another **65–75%**.
2. **Scene 06 Static Hold Subsampling:** `buildContinuousReel()` preserves the baseline `1,149`-frame structure, which trims `S01[0..17]` (0.75 s idle intro) and subsamples `S06[0..48]` at `step = 3` (17 frames over a static meditation-to-kitchen transition hold). Active character motion across all 10 chapters plays at uniform `24 FPS`.
3. **Cold Jump Decode Latency on Slow Cellular Networks:** Instant scrollbar/anchor jumps into uncached regions rely on the `step = 60` coarse landmarks (~2.5 s spacing) as immediate progressive fallbacks (~80–135 ms exact settle on localhost; expect ~250–600 ms on 4G depending on RTT and JPEG decode speed).
4. **Headless Browser vs. Physical Device Thermal Throttling:** Benchmarks were measured in headless Chromium (Edge/Chrome) with CDP metrics and DPR 2 emulation. Real low-end mobile GPUs (e.g., older iOS/Android devices with tight WebKit memory pressure) may still experience occasional GC pauses when rapidly scrubbing full `1920×1080` bitmaps, though the new `112`-frame mobile cap substantially reduces OOM risk.

---

*Verification artifacts (JSON telemetry & revised framing/transition screenshots) are archived in the session scratch directory (`anim-baseline.json`, `anim-revised.json`, `anim-qa-shots/`). No changes were committed or deployed.*
