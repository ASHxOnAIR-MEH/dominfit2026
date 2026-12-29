# Domainfit Website — Comprehensive Architecture, UI/UX & Performance Audit

**Audit Date:** 2026-12-29  
**Repository Commit Audited:** `ae5eb8d` (*"Unify continuous scroll speed, remove chapter breaks, update 3-segment domainfit logo"*)  
**Scope:** Full read-only codebase inspection, multi-viewport visual browser inspection (`360×800`, `390×844`, `430×932`, `1440×900`), interaction/transition/modal/static-mode verification, accessibility & contrast audit, performance & memory baseline.  
**Constraint Compliance:** No application code modified; no animation assets changed; no git commits, pushes, or deployments performed.

---

## Executive Summary

The current `domainfit` site achieves a clean, zero-overflow, unbroken 10-chapter stickman scroll animation driven by a single sticky HTML5 `<canvas>` and 1,149 stitched `1920×1080` JPEG frames. Technical execution on the core canvas loop is stable (`0` console errors, `0` HTTP errors, `0` layout shifts, `0px` horizontal overflow across all four tested viewports, flat `7–8` layout counts during scrolling).

However, **against the objective of becoming a premium international healthcare brand experience**, the current implementation has critical architectural, visual, conversion, accessibility, and mobile-performance gaps:

1. **Severe Bandwidth & Deployment Bloat (P0):** Initial page load eagerly downloads **12.69 MB across 107 requests** before a visitor scrolls a single pixel; scrolling through the site transfers **85 MB** of desktop `1920×1080` JPEGs even on a `360px` phone. Meanwhile, `public/` and `dist/` ship **253.71 MB (4,287 files)** because two unused legacy asset trees (`public/cinematic/` at 94.13 MB and `public/Video 1–10/` at 47.62 MB) remain inside `public/`.
2. **Broken Hero Alignment, Static-Mode Collision & Unpinning Cutoff (P0):** On desktop (`1440×900`), Motion's inline `style={{ y: heroY }}` on `.copy` overwrites CSS `transform: translateY(-50%)`, dropping the hero copy block into the lower-left quadrant (`top: 482px`) with the primary CTA button straddling the floor line. In static mode (`?static=1`), Chapter 10's headline collides with the stickman's head on desktop and renders miniature artwork with hard horizontal rectangle seams on mobile. At `p = 1.0`, Chapter 10's copy never exits (`exit: [1.05, 1.10]` is unreachable), causing text to slide up and slice in half under the header when handing off to `#orientation`.
3. **Jump-Scroll Frame Stall Bug & Smooth-Scroll Lag (P0):** `FrameCanvas.tsx` rejects cached landmark frames whose index exceeds `target` (`fi <= target`), stalling the canvas on stale frames during fast scrubs or anchor jumps (`avgFrameLag: 25–29` frames, `maxFrameLag: 64–74` frames).
4. **Mobile Whitespace Chasm & Touch-Target Failures (P1):** Across `360×800`, `390×844`, and `430×932`, placing compact copy at the top (`top: ~107px`) and wide scenes scaled down to `portraitZoom: 1.18–1.38` at the bottom creates **280–410px (~40–52%) of dead blank beige wall** in the middle of the screen. Chapter 9 displays a stark horizontal color cliff (`#fffeef` vs golden sunlit sky). The sticky mobile header CTA button is only **`30px` tall** (below the 44px touch-target minimum) and repeats the exact hero button label within 260px.
5. **Accessibility & International Healthcare Trust Deficits (P1):** Zero `<h1>` elements exist on the page; all 10 overlay `<h2>` headings remain in the live accessibility tree simultaneously; `BookingModal` lacks a keyboard focus trap (`Tab` escapes to the background); `<MotionConfig reducedMotion="never">` ignores OS `prefers-reduced-motion: reduce`; primary teal `#1b8a82` fails WCAG 2.1 AA contrast (`3.72:1`) on both ivory surfaces and white/ivory button text; `CLINICAL_ROLES` is empty (`[]`); and there is no international phone/timezone flow, clinical authority above the fold, or legal/trust footer.

---

## 1. Codebase Analysis

### 1.1 Application Inventory & Responsibilities

| File | Size / Lines | Role & Key Findings |
|---|---|---|
| `index.html` | 800 B / 17 | Preloads `CreatoDisplay-Black.woff` and `Medium.woff`, but omits `Bold.woff` (used immediately in header logo & CTA buttons). Uses WOFF1 instead of WOFF2. Title uses `"Domain Fit"` while logo renders `"domainfit"`. |
| `src/main.tsx` | 214 B / 7 | Standard React 19 `StrictMode` mount importing `styles.css` and `App`. |
| `src/App.tsx` | 4,459 B / 107 | Inline 3-segment SVG `TriangleOGlyph`, sticky `Header`, `<MotionConfig reducedMotion="never">`, `<CinematicExperience>`, closing `#orientation` section, 2-item `<footer>`, and `BookingModal`. Zero `<h1>` landmark. |
| `src/Chapter.tsx` | 9,859 B / 310 | `useTimelineProgress` (rAF-throttled `getBoundingClientRect`), `ChapterOverlay` (10 simultaneous overlays over one sticky `.stage`), `StillChapter` (`?static=1` fallback). Contains desktop hero `transform` overwrite bug (`L176`), `StillChapter` ID mismatch (`L207`), and unhidden inactive overlays. |
| `src/chapters.ts` | 8,993 B / 261 | Defines `CHAPTER_SVH_DESKTOP = 240`, `CHAPTER_SVH_MOBILE = 185`, 10 chapter definitions, `buildContinuousReel()` (`1,149` frames), and 14 `waypoints` for camera framing & ivory wall/floor tones. |
| `src/FrameCanvas.tsx` | 11,154 B / 322 | DPR-capped (`<= 2`, `<= 2560px`) 2D canvas renderer with linear waypoint interpolation (`resolveFit`), two-band wall/floor fill, four-edge alpha feathering, and `draw()` catch-up stepper. Contains landmark fallback rejection bug (`L221`). |
| `src/frameSequence.ts` | 4,698 B / 152 | Direction-aware `HTMLImageElement` queue (`MAX_ACTIVE = 12`, `AHEAD = 54`, `BEHIND = 18`, `KEEP_AHEAD = 130`, `KEEP_BEHIND = 64`, `KEYFRAME_STEP = 12`, `LANDMARK_STEP = 60`). Retains up to ~215 decoded 1080p images simultaneously. |
| `src/styles.css` | 13,313 B / 301 | Self-hosted `@font-face` (`400/500/700/900`), CSS tokens (`--ivory`, `--ink`, `--muted`, `--teal`), single responsive breakpoint `@media (max-width: 820px)`, portrait media query `(max-aspect-ratio: 21/20)`, and short-height desktop query `(max-height: 520px)`. |
| `src/BookingModal.tsx` | 5,027 B / 152 | Accessible `role="dialog"` popup with `Escape` close, initial focus, scroll lock, and `wa.me` redirect. Missing Tab focus trap, per-field validation, international phone formatting, and fallback if WhatsApp is absent. |
| `src/config.ts` | 677 B / 18 | Hardcoded India WhatsApp number `+91 82819 80653`, `buildWhatsAppBookingUrl`, and unused `LOGO_SRC = ''`. |
| `src/content/clinicalRoles.ts` | 266 B / 7 | Empty array (`CLINICAL_ROLES: string[] = []`). Renders a visible developer note in dev mode and nothing in production. |
| `scripts/build-manifest.mjs` | 2,411 B / 75 | Scans `public/Video N` first (throwing an error if absent!), then overwrites all 10 entries with `public/stickman-v2/scene-NN`, outputting `src/generated/frames.json` (`46.8 KB`, inlined directly into the JS bundle). |
| `package.json` | 671 B | Lists unused font packages `@fontsource-variable/dm-sans` and `@fontsource/instrument-serif` in `dependencies`. |

### 1.2 Asset & Font Footprint Audit

| Asset Location | File Count | Disk Size | Status |
|---|---:|---:|---|
| `public/stickman-v2/scene-01..10` | 1,210 | 111.32 MB | **Active** (`1920×1080` JPEG; min 58.2 KB, avg 94.2 KB, max 158.3 KB/frame) |
| `public/cinematic/` | 1,210 | 94.13 MB | **Unused** legacy Higgsfield frames — still copied into `dist/` |
| `public/Video 1..10/` | 1,858 | 47.62 MB | **Unused** legacy stickman v1 frames — still copied into `dist/` (required only by `build-manifest.mjs` guard) |
| `public/orientation-slide.jpg` | 1 | 0.12 MB | **Active** (`1920×1080` JPEG, 126 KB — closing section) |
| `public/fonts/CreatoDisplay-*.woff` | 4 | 0.09 MB | **Active** WOFF1 (`Regular` 24.5 KB, `Medium` 24.1 KB, `Bold` 24.8 KB, `Black` 24.2 KB) |
| `public/favicon.svg` | 1 | 0.001 MB | **Active** 3-segment SVG icon (1,017 B) |
| **Total `public/`** | **4,284** | **253.29 MB** | **141.75 MB (56%) is dead unused baggage** |
| **Total `dist/`** | **4,287** | **253.71 MB** | Slows every Vite build (`vite:prepare-out-dir` takes 14–61s) and bloats deploys |

Per-scene breakdown of active `public/stickman-v2/` frames (each 121 frames, `1920×1080`):
- `scene-01`: 9.01 MB (avg 76.2 KB) | `scene-02`: 11.51 MB (avg 97.4 KB) | `scene-03`: 14.98 MB (avg 126.8 KB) | `scene-04`: 10.91 MB (avg 92.3 KB) | `scene-05`: 8.14 MB (avg 68.9 KB)
- `scene-06`: 10.28 MB (avg 87.0 KB) | `scene-07`: 11.87 MB (avg 100.4 KB) | `scene-08`: 10.51 MB (avg 88.9 KB) | `scene-09`: 10.45 MB (avg 88.5 KB) | `scene-10`: 13.67 MB (avg 115.7 KB)

### 1.3 Responsive Breakpoints & Caching Architecture

- **Breakpoints in `src/styles.css`:** Only ONE width breakpoint (`@media (max-width: 820px)`), one aspect query (`@media (max-aspect-ratio: 21/20)`), and one short desktop query (`@media (max-height: 520px) and (min-width: 821px)`). There is **no dedicated tablet breakpoint (`768px–1100px`)** and **no small-phone tuning (`<= 375px`)** — an iPad portrait (`768×1024`) receives mobile layout while an iPad landscape (`1024×768`) receives desktop `39vw` text positioning that can crowd narrower 16:9 margins.
- **Caching & Preloading (`src/frameSequence.ts`):** Uses `Map<number, HTMLImageElement>` with `MAX_ACTIVE = 12` parallel requests, eager lookahead `AHEAD = 54`, `BEHIND = 18`, retention window `KEEP_AHEAD = 130` / `KEEP_BEHIND = 64`, `KEYFRAME_STEP = 12`, and reel-wide pinned `LANDMARK_STEP = 60` (~20 landmarks permanently pinned). There is no viewport-adaptive cache sizing (`mobile` uses the exact same ~215-frame budget as desktop) and no `createImageBitmap` / OffscreenCanvas scaling or mobile-resolution asset variant.

---

## 2. Evaluation Across All 14 Audit Dimensions

| # | Dimension | Grade | Key Evidence & Diagnosis |
|---|---|---|---|
| 1 | **First Impression** | **C+** | Clean editorial restraint, but opens on a **slumped, frowning character** with zero "scroll to explore" cue, zero chapter progress indicator, zero clinical credibility signals above the fold, and a broken desktop vertical text offset (`top: 482px`, CTA straddling the floor line). |
| 2 | **Brand Identity** | **C** | Strong custom 3-segment `domainfit` logo mark, but identity feels like a warm casual indie wellness sketch rather than an **international clinical healthcare brand**. Naming alternates between `domainfit` (logo) and `Domain Fit` (title, copy, modal). CTA casing is inconsistent (`Book 15 min free Orientation`). Palette lacks clinical authority and semantic depth. |
| 3 | **Typography Quality** | **B-** | `Creato Display` (`900` Black + `500` Medium) gives crisp, geometric character. Weaknesses: `CreatoDisplay-Bold.woff` is not preloaded; WOFF1 used instead of WOFF2; desktop `h2` (`59px`, `line-height: 1.03`) is strong, but Chapter 7 mobile produces orphan words (`"time."`) and closing desktop heading wraps into 3 awkward lines (`Book 15 min / free / Orientation.`). |
| 4 | **Content Readability** | **B** | Ink `#16191b` (`15.67:1`) and muted `#333836` (`10.59:1`) on warm ivory are highly legible. However, teal accent `#1b8a82` (`3.72:1` on ivory and `#f8f1de` on `#1b8a82`) and form placeholders (`~3.01:1`) **fail WCAG 2.1 AA (4.5:1)**. Chapter 5 (`Weekly Mental Sanctuary`) stays at full opacity for only `2.0%` of scroll (`312px` on `390×844`), making it easy to scroll past before reading. |
| 5 | **Visual Hierarchy** | **C+** | Good headline-to-body contrast, but lacks narrative scaffolding: no chapter numbering/eyebrows (e.g., `01 / 10`), no progress rail, no visual distinction between hero H1 and section H2s, and on mobile the header CTA duplicates the hero CTA verbatim within 260px. |
| 6 | **Whitespace Distribution** | **D+** | **Major weakness on mobile and desktop hero.** On `360×800`, `390×844`, and `430×932`, copy finishes around `y = 232–255px` while wide illustrations (`ch06`, `ch07`, `ch08`, `ch10`) sit at the bottom (`y = 550–600px+`), leaving **280–410px (40–52% of viewport height) of empty beige wall**. On desktop hero (`1440×900`), the `translateY` overwrite bug creates a ~418px void above `"Start where you are"`. |
| 7 | **Character Positioning** | **B-** | Characters remain uncropped vertically (`96%` height cap) and centered/right-weighted cleanly on desktop. On mobile, wide ensemble scenes (`ch08` calendar + 2 characters, `ch10` 5-person clinical panel) shrink very small near the bottom edge, and `ch06` clips the kitchen counter/cabinets at both left and right edges. |
| 8 | **Text & Illustration Alignment** | **B-** | Good in scroll mode on Chapters 2–6 and 9–10. **Defects:** Desktop hero CTA crosses the floor line (`1440×900`); Chapter 7 supporting text sits over the floor molding line (`1440×900`); Chapter 8 text brushes near the stickman's head (`1440×900`); **Static mode Chapter 10 headline overlaps the stickman's head** (`1440×900`). |
| 9 | **Animation Smoothness** | **B-** | Zero layout thrashing (`7–8` total layouts) and high rAF responsiveness (`avgFrameMs: 7.3–7.4ms`, `0` frames > 33ms in headless Chromium). However, fast scroll and jump-scrubs exhibit **25–29 frame average lag (64–74 frame max lag)** due to the landmark rejection bug (`fi <= target`) and heavy `1920×1080` image decode latency. |
| 10 | **Scroll Consistency** | **B** | Equal slice heights (`2160px × 10` desktop; `1480 / 1561.4 / 1724.2px × 10` mobile) and continuous linear frame pacing fix the earlier Chapter 1 stall. Remaining inconsistency: **copy hold durations vary nearly 4×** (`7.8%` in Ch 1 vs `2.0%` in Ch 5), and **blank-text dead zones span up to `6.0%`** (`1,296px` desktop / `937px` mobile between Ch 4 and Ch 5). |
| 11 | **Mobile Usability** | **C** | Zero horizontal overflow (`0px`) across `360`, `390`, and `430` widths. Weaknesses: header CTA is only **`30px` tall** (fails 44px touch target); footer toggle is **`32px` tall**; modal close `×` is `38×38px`; mobile hides `Programme` and `Clinical panel` links with **no mobile navigation/chapter jumper**; scrolling `15.6k px` has no progress cue; mobile downloads **85 MB** of 1080p frames. |
| 12 | **Conversion Experience** | **C** | Low-friction WhatsApp modal works cleanly, but conversion design is thin for international healthcare: only one funnel path (WhatsApp to an Indian `+91` number), no international country-code/timezone/slot selection, no trust badges/clinician proof/outcomes near CTAs, no "what happens in the 15-minute call" breakdown, and no fallback if WhatsApp isn't installed. |
| 13 | **Accessibility** | **D+** | **Multiple WCAG 2.1 Level A/AA failures:** `0` `<h1>` elements; 10 live `<h2>` headings mounted simultaneously without `aria-hidden`/`inert`; `BookingModal` fails keyboard focus trap (`Tab` escapes); `prefers-reduced-motion: reduce` is ignored (`MotionConfig reducedMotion="never"`); teal CTA/eyebrow fails 4.5:1 contrast (`3.72:1`); split `<span>` title lines concatenate without whitespace in raw DOM text (`"Start whereyou are"`). |
| 14 | **Website Performance** | **D** | **Critical mobile bottleneck:** Initial load triggers **107 requests / 12.69 MB** (`canvasReadyMs: 1,528–2,522ms` even on localhost!); full scroll triggers **897–931 frame requests / 85 MB** of unoptimized desktop JPEGs; JS bundle is **422 KB raw / 125.8 KB gzip** (includes 46.8 KB inline JSON manifest); `dist/` ships **253.71 MB** of mostly unused files; up to ~215 decoded 1080p bitmaps pose an iOS Safari memory-crash risk. |

---

## 3. Chapter-by-Chapter & Surface Visual Observations

Every observation below was verified directly against the captured baseline screenshots at `360×800`, `390×844`, `430×932`, and `1440×900`.

### Chapter 1 — *Start where you are* (`p: 0.000..0.102`, Reel frames `0..101`)
- **Desktop (`1440×900`):** **Layout bug.** Because `Chapter.tsx:176` renders `<motion.div className="copy" style={{ y: heroY, ... }}>`, Motion injects an inline `transform` that overrides `.pos-mid-left .copy { transform: translateY(-50%) }`. Copy sits low (`top: 482px`, `bottom: 758px`), pushing `"Book 15 min free Orientation"` directly across the floor horizon line and leaving ~418px of blank wall above the headline. Character expression at `p = 0` is visibly sad/slumped with no scroll invitation cue.
- **Mobile (`360×800`, `390×844`, `430×932`):** Framing of the seated bench figure is strong (`portraitZoom: 1.92`). However, the identical `"Book 15 min free Orientation"` CTA appears twice in immediate proximity (sticky header `30px` tall + hero body `48px` tall). On `430×932`, ~145px of empty wall sits between the CTA button and character's head.

### Chapter 2 — *Free 15-minute online orientation* (`p: 0.152..0.224`, Reel frames `102..221`)
- **Desktop (`1440×900`):** Clean composition — top-left copy sits cleanly in open wall above the chair/stickman, laptop counsellor is crisp and readable on the right. Noticeable `5.0%` (`1,080px`) empty-text gap between Ch 1 exit (`0.102`) and Ch 2 enter (`0.152`).
- **Mobile (`360–430px`):** Stickman + laptop + counsellor screen + hanging plant fit nicely at the bottom (`portraitZoom: 1.48`), leaving ~200–250px of quiet wall above the stickman's head. No clipping.

### Chapter 3 — *One-to-one coaching for your goals* (`p: 0.256..0.316`, Reel frames `222..341`)
- **Desktop (`1440×900`):** Well-balanced top-left copy with coach and client around the goal sheet. Note that the goal sheet shows a standard rounded dumbbell (matching original scene-03) while Chapter 4 uses the triangle dumbbell.
- **Mobile (`360–430px`):** `portraitZoom: 1.28` fits both figures cleanly without edge clipping, but increases the mid-screen empty wall gap to ~270–310px on `390×844` / `430×932`.

### Chapter 4 — *Personalised workouts, five days a week* (`p: 0.358..0.418`, Reel frames `342..461`)
- **Desktop (`1440×900`):** Strong visual clarity; triangle-plate dumbbells are distinct; copy vertically centered cleanly (`top: 332..632px`). Notice the headline wraps to 3 lines (`Personalised / workouts, / five days a week`).
- **Mobile (`360–430px`):** Clean figure scale (`portraitZoom: 1.85`), 3-line headline readable, zero overlap. A cropped fragment of the wooden bench peeks in along the right edge (`360×800`, `390×844`, `430×932`).

### Chapter 5 — *Weekly Mental Sanctuary* (`p: 0.478..0.528`, Reel frames `462..581`)
- **Desktop (`1440×900`):** Visually serene and properly synchronized (meditation lotus pose only, no dumbbells). **Critical pacing defect:** Full-opacity copy hold is only **`2.0%` of scroll (`432px` desktop / `312px` mobile / `296px` on `360px`)**, preceded by a **`6.0%` blank-text gap (`1,296px` desktop / `937px` mobile)** after Chapter 4 exits (`0.418 → 0.478`).
- **Mobile (`360–430px`):** Centered meditation pose looks great (`portraitZoom: 1.82`), with ~200–240px empty wall above head; right-side sunlight rays are very faint.

### Chapter 6 — *Your kitchen, your nutrition plan* (`p: 0.550..0.612`, Reel frames `582..667`)
- **Desktop (`1440×900`):** Crisp kitchen salad framing and balanced copy-left / illustration-right alignment (`top: 362..602px`).
- **Mobile (`360–430px`):** **Visual & framing issues:** `portraitZoom: 1.38` leaves a **~280–340px empty wall void** in the middle of the screen; the kitchen cabinets and utensil jar on the right are sliced in half (with `featherTop: 0.14` noticeably fading the upper cabinet edge into mist), and the striped cloth on the left is clipped at the viewport edge.

### Chapter 7 — *Daily habit tracking* (`p: 0.642..0.715`, Reel frames `668..787`)
- **Desktop (`1440×900`):** `bot-left` placement keeps the 4-checkmark board unobstructed, **but** the supporting sentence (`"See the habits you’ve completed, one day at a time."`) sits directly across the horizontal floor molding line (`top: 578..792px`).
- **Mobile (`360–430px`):** `portraitZoom: 1.22` keeps all 4 checkmarks + stickman visible, **but** creates a **~320–380px empty beige void** in the middle of the phone screen, puts the stickman's back flush against the right edge on `360×800`, and wraps `"time."` as a single orphan word on line 2.

### Chapter 8 — *Regular follow-ups and feedback* (`p: 0.754..0.820`, Reel frames `788..907`)
- **Desktop (`1440×900`):** Clean calendar visibility (`TUE / WED / THU` with green dot). The right edge of the supporting text (`"your"`) sits slightly close above the left stickman's head.
- **Mobile (`360–430px`):** Smallest illustration zoom (`portraitZoom: 1.18`), squeezing the calendar + 2 characters into the bottom ~260px of the viewport and leaving **~340–410px (~48%) of dead empty wall** across the center of the phone screen.

### Chapter 9 — *Healthy and happy* (`p: 0.854..0.920`, Reel frames `908..1027`)
- **Desktop (`1440×900`):** Warm sunlit bench return mirrors Chapter 1 emotionally. However, `topBg: '#fffeef'` with `featherTop: 0.14` creates a visibly pale washed-out strip across the top of the diagonal sunlight beams.
- **Mobile (`360–430px`):** **Severe visual defect.** Because the `16:9` sunlit scene starts halfway down the portrait screen while the upper fill uses cool bright `#fffeef`, `featherTop: 0.14` produces an unmistakable **horizontal white-to-amber cliff across the middle of the screen** on all three mobile widths.

### Chapter 10 — *The clinical advisory panel* (`p: 0.950..1.000`, Reel frames `1028..1148`)
- **Desktop (`1440×900`):** In scroll mode, `.chapter-clinical-panel` correctly narrows `.copy` (`400px`) and headline (`46.08px`) to clear the 5-person illustration. However, `CLINICAL_ROLES` is empty (`[]`), showing a developer note in dev and leaving the panel nameless/roleless in production.
- **Mobile (`360–430px`):** Ensemble of 5 figures is scaled down (`portraitZoom: 1.32`) into the bottom ~220–240px, leaving a large vertical gap below copy and slightly brushing the right clinician's chair/back at `360×800`.

### Inter-Chapter Transitions & Stage-to-Closing Handoff
- **Mid-scene morphs (`tr-01-to-02`, `tr-04-to-05`, `tr-05-to-06`, `tr-07-to-08`, `tr-09-to-10`):** Seamless continuous line-art morphing with zero CSS border seams. However, `tr-07-to-08` exhibits AI-morph wobble (distorted whiteboard morphing into `WED` calendar) — inherent to the source video (which must remain unchanged), meaning **copy should remain absent or subtle during morphs while visual pacing glides smoothly through them**.
- **Jump-scroll staleness confirmed (`1440×900/tr-09-to-10.png`):** Jumping from `p = 0.735` to `0.935` exposed the `FrameCanvas.tsx:221` landmark rejection bug, briefly holding frame `844` on screen while target `1073` fetched.
- **Stage-to-Closing handoff (`tr-10-to-closing.png` at `1440×900` and `390×844`):** Because Chapter 10 sets `exit: [1.05, 1.10]` while `p` clamps to `[0, 1]`, Chapter 10's copy **never fades out**. When the sticky `.stage` unpins at `p = 1.0`, the headline/copy and clinicians' heads scroll up and slice directly under the sticky header, and a slight ivory tone step appears between the bottom of the canvas (`#fcf0e2`) and `.closing`.

### Closing Section (`#orientation`) & Footer
- **Desktop (`1440×900`):** Heading `max-width: 12ch` forces an awkward 3-line break (`Book 15 min / free / Orientation.`). Eyebrow `"FREE ONLINE SESSION"` in `#1b8a82` fails WCAG AA contrast (`3.72:1`). The orientation card (`orientation-slide.jpg`) has ~35% blank left padding inside its own rounded shadow box, detaching it visually from the rest of the page's editorial aesthetic. Footer contains only logo + `"Switch to static stills"` (`32px` tall) — zero legal, contact, or medical-governance links.
- **Mobile (`360–430px`):** Stacks cleanly with media on top (`order: -1`) and full-width `56px` CTA button. Footer toggle (`32px` tall) sits close to the bottom edge with no secondary navigation or trust info.

### Booking Popup (`BookingModal`)
- **All viewports:** Visually clean, centered, `16px` inputs (prevents iOS auto-zoom), fits cleanly inside `360×800` (`590px` tall).
- **Issues:** (1) Primary teal submit button (`#1b8a82` with `#f8f1de` text) fails WCAG AA contrast (`3.72:1`); (2) placeholder contrast fails (`~3.01:1`); (3) close `×` button is `38×38px` (< 44px touch target); (4) keyboard `Tab` escapes behind the modal (`tabEscapedModal: true`); (5) single generic validation error with no per-field `aria-invalid`, phone syntax check, or international country-code / timezone support; (6) no non-WhatsApp fallback option.

### Static Mode (`?static=1`)
- **Desktop (`1440×900/static-ch10.png`):** **Critical collision bug.** `StillChapter` assigns `id={c.anchor?.id ?? c.id}` (`id="panel"` for Ch 10) and omits `.chapter-clinical-panel`, so `#clinical-panel` overrides do not apply — `"The clinical advisory panel"` renders at `59px` (`560px` wide) and **physically overlaps the stickman's face**.
- **Mobile (`390×844/static-ch01.png`, `static-ch05.png`, `static-ch10.png`):** `StillChapter` bypasses `<FrameCanvas>` and uses raw `<img className="frame__poster">` (`object-fit: contain; object-position: 50% 100%`), resulting in tiny bottom-corner illustrations, ~55% empty vertical space, and **sharp visible rectangular image borders** against the CSS background gradient.

---

## 4. Technical Baseline

### 4.1 Frame Count & Scroll-to-Frame Mapping (`buildContinuousReel`)

- **Raw active frames on disk (`public/stickman-v2/scene-01..10`):** `1,210` frames (`10 × 121`, `1920×1080` JPEG, `111.32 MB`).
- **Stitched continuous reel (`reel.urls.length`):** **`1,149` frames** (indices `0..1148`), mapped linearly `index = round(p * 1148)`.

| Scene | Source Slice | Step | Frames | Reel Indices | Timeline `p` Range | Notes |
|---|---|---:|---:|---|---|---|
| `scene-01` | `18..119` | 1 | 102 | `0..101` | `0.000..0.088` | Trims stationary start (`0..17`) & duplicate seam (`120`) |
| `scene-02` | `0..119` | 1 | 120 | `102..221` | `0.089..0.193` | Bench → laptop orientation |
| `scene-03` | `0..119` | 1 | 120 | `222..341` | `0.193..0.297` | Laptop → 1-to-1 coaching |
| `scene-04` | `0..119` | 1 | 120 | `342..461` | `0.298..0.402` | Coaching → triangle-dumbbell workout |
| `scene-05` | `0..119` | 1 | 120 | `462..581` | `0.402..0.506` | Dumbbells → meditation mat |
| `scene-06` (hold) | `0..48` | 3 | 17 | `582..598` | `0.507..0.521` | Static lotus hold subsampled 3× |
| `scene-06` (action) | `51..119` | 1 | 69 | `599..667` | `0.522..0.581` | Meditation → kitchen salad prep |
| `scene-07` | `0..119` | 1 | 120 | `668..787` | `0.582..0.686` | Kitchen → 4 habit checkmarks |
| `scene-08` | `0..119` | 1 | 120 | `788..907` | `0.686..0.790` | Checkmarks → TUE/WED/THU calendar |
| `scene-09` | `0..119` | 1 | 120 | `908..1027` | `0.791..0.895` | Calendar → sunlit happy bench |
| `scene-10` | `0..120` | 1 | 121 | `1028..1148` | `0.895..1.000` | Bench → clinical advisory panel |

### 4.2 Chapter Boundaries, Hold Windows & Blank-Text Gaps

| Ch | ID | `enter` | `sub` | `exit` | Full-Opacity Hold (`Δp`) | Hold (px @ 1440 / 390) | Preceding Blank-Text Gap (`Δp`) | Anchor |
|---:|---|---|---|---|---:|---|---:|---|
| 1 | `start` | `[0, 0]` | `[0, 0]` | `[0.078, 0.102]` | `0.078` | 1,685 / 1,218 px | — | `#top` |
| 2 | `orientation-call` | `[0.152, 0.170]` | `[0.160, 0.176]` | `[0.208, 0.224]` | `0.038` | 821 / 593 px | `0.050` (1,080 / 781 px) | `#programme` (`0.178`) |
| 3 | `coaching` | `[0.256, 0.273]` | `[0.263, 0.280]` | `[0.300, 0.316]` | `0.027` | 583 / 422 px | `0.032` (691 / 500 px) | — |
| 4 | `workouts` | `[0.358, 0.375]` | `[0.365, 0.382]` | `[0.402, 0.418]` | `0.027` | 583 / 422 px | `0.042` (907 / 656 px) | — |
| 5 | `sanctuary` | `[0.478, 0.494]` | `[0.484, 0.500]` | `[0.514, 0.528]` | **`0.020`** | **432 / 312 px** | **`0.060` (1,296 / 937 px)** | — |
| 6 | `nutrition` | `[0.550, 0.566]` | `[0.556, 0.572]` | `[0.598, 0.612]` | `0.032` | 691 / 500 px | `0.022` (475 / 344 px) | — |
| 7 | `habits` | `[0.642, 0.658]` | `[0.648, 0.664]` | `[0.700, 0.715]` | `0.042` | 907 / 656 px | `0.030` (648 / 468 px) | — |
| 8 | `follow-ups` | `[0.754, 0.770]` | `[0.760, 0.776]` | `[0.805, 0.820]` | `0.035` | 756 / 546 px | `0.039` (842 / 609 px) | — |
| 9 | `healthy` | `[0.854, 0.870]` | `[0.860, 0.876]` | `[0.905, 0.920]` | `0.035` | 756 / 546 px | `0.034` (734 / 531 px) | — |
| 10 | `clinical-panel` | `[0.950, 0.965]` | `[0.956, 0.971]` | `[1.05, 1.10]` | `0.035` (no exit) | 756 / 546 px | `0.030` (648 / 468 px) | `#panel` (`0.978`) |

### 4.3 Scroll Distance, Viewport Geometry & Horizontal Overflow

| Viewport | DPR | Header | Stage Height | Experience Height | Scroll Runway | Per-Slice Height (×10) | Total Doc Height | `px / frame` | Overflow X | Static Doc Height |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `360×800` | 2 | 56 px | 744 px | 15,544 px | 14,800 px | 1,480.0 px | 16,433 px | 12.89 px | **0 px** | — |
| `390×844` | 2 | 56 px | 788 px | 16,402 px | 15,614 px | 1,561.4 px | 17,335 px | 13.60 px | **0 px** | 8,813 px |
| `430×932` | 2 | 56 px | 876 px | 18,118 px | 17,242 px | 1,724.2 px | 19,139 px | 15.02 px | **0 px** | — |
| `1440×900` | 1 | 64 px | 836 px | 22,436 px | 21,600 px | 2,160.0 px | 23,441 px | 18.82 px | **0 px** | 9,365 px |

### 4.4 Current Camera Waypoints (`src/chapters.ts:242-257`)

| Waypoint `p` | `wideX` | `portraitX` | `portraitZoom` | `portraitY` | `splitY` | `topBg` | `botBg` | `featherTop` |
|---:|---:|---:|---:|---:|---:|---|---|---:|
| `0.000` | 0.92 | 0.88 | 1.92 | 1.00 | 0.804 | `#fbf1e7` | `#f3e3ca` | 0.09 |
| `0.105` | 0.92 | 0.88 | 1.92 | 1.00 | 0.804 | `#faf0e7` | `#f3e3d0` | 0.09 |
| `0.185` | 1.00 | 0.94 | 1.48 | 1.00 | 0.800 | `#f9f0e7` | `#f9efe6` | 0.09 |
| `0.285` | 1.00 | 0.94 | 1.28 | 1.00 | 0.800 | `#fef5ec` | `#fcf0e2` | 0.09 |
| `0.388` | 0.90 | 0.88 | 1.85 | 1.00 | 0.801 | `#fcefe7` | `#f7e4d5` | 0.09 |
| `0.495` | 0.88 | 0.85 | 1.82 | 1.00 | 0.759 | `#faf0e7` | `#f7e6d4` | 0.09 |
| `0.580` | 1.00 | 0.72 | 1.38 | 1.00 | 0.872 | `#f9efe5` | `#fbefe3` | 0.14 |
| `0.675` | 0.96 | 0.58 | 1.22 | 0.94 | 0.799 | `#fbf1e8` | `#f6e6d6` | 0.08 |
| `0.785` | 0.96 | 0.94 | 1.18 | 0.94 | 0.811 | `#fbf1e7` | `#f8e8d8` | 0.08 |
| `0.860` | 0.96 | 0.94 | 1.18 | 0.94 | 0.811 | `#fcf4e7` | `#f1d6b8` | 0.08 |
| `0.895` | 1.00 | 0.88 | 1.92 | 1.00 | 0.798 | `#fffeef` | `#ebc5a1` | 0.14 |
| `0.942` | 1.00 | 0.95 | 1.32 | 0.96 | 0.800 | `#faf0e3` | `#f9ecdd` | 0.09 |
| `0.975` | 1.00 | 0.95 | 1.32 | 0.96 | 0.800 | `#faeee0` | `#fcf0e2` | 0.09 |
| `1.000` | 1.00 | 0.95 | 1.32 | 0.96 | 0.800 | `#faeee0` | `#fcf0e2` | 0.09 |

### 4.5 Loading Performance, Network & Memory Baseline (Localhost Dev Server)

| Viewport | DCL | Load | FCP | LCP (Poster `frame-019.jpg`) | CLS | Canvas Ready | Initial Reqs / MB | Audit Scroll Frame Reqs / MB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `360×800` | 1,019 ms | 1,023 ms | 1,196 ms | 1,284 ms | 0.00 | 2,522 ms | 107 req / **12.69 MB** | 428 frames / 41.08 MB |
| `390×844` | 418 ms | 421 ms | 564 ms | 588 ms | 0.00 | 1,670 ms | 107 req / **12.69 MB** | 931 frames / **85.41 MB** |
| `430×932` | 361 ms | 364 ms | 488 ms | 524 ms | 0.00 | 1,528 ms | 107 req / **12.69 MB** | 597 frames / 56.52 MB |
| `1440×900` | 385 ms | 388 ms | 532 ms | 616 ms | 0.00 | 1,627 ms | 107 req / **12.69 MB** | 897 frames / **84.99 MB** |

*Note: On localhost (~1 Gbps loopback), initial canvas readiness still took `1.53–2.52s` because 107 parallel requests (12.69 MB) compete on initial mount. On a real 4G mobile link (~10 Mbps), downloading 12.69 MB takes ~10+ seconds and scrolling the reel (~105 MB) consumes ~1.4 minutes of continuous full-bandwidth transfer.*

**Memory & DOM Behaviour (CDP `Performance.getMetrics` across `p = 0.00 → 1.00`):**
- **`390×844`:** `JSHeapUsedSize`: `5.91 MB → 6.29 MB` (flat; `perf.memory`: `12.11 → 12.49 MB`); `Nodes`: `428 → 692` (+264 detached `HTMLImageElement` cache nodes); `LayoutCount`: **`8` (constant — zero reflows during scroll)**; `RecalcStyleCount`: `53 → 57`.
- **`1440×900`:** `JSHeapUsedSize`: `6.01 MB → 6.40 MB`; `Nodes`: `428 → 715` (+287 nodes); `LayoutCount`: **`7` (constant)**; `RecalcStyleCount`: `45 → 49`.
- **Unmeasured GPU/Bitmap Risk:** V8 JS heap does **not** report Skia/GPU decoded RGBA image buffers. Each decoded `1920×1080` image occupies `1920 × 1080 × 4 = 8.29 MB` uncompressed. Retaining `KEEP_AHEAD (130) + KEEP_BEHIND (64) + ~20 pinned landmarks = ~214 images` creates a worst-case decoded bitmap footprint of **~1.77 GB** (and even with browser eviction, sustained pressure easily exceeds iOS Safari's ~300–500 MB per-tab Jetsam crash limit).

### 4.6 Existing Production Build Status

- **TypeScript (`npx tsc --noEmit`):** **PASS** (exit code `0`, strict mode enabled).
- **Existing `dist/` bundle (built at commit `ae5eb8d`, verified on disk):**
  - `dist/index.html`: `0.89 KB` (`0.46 KB` gzip)
  - `dist/assets/index-6CWFH47J.css`: `10.52 KB` raw (`3.03 KB` gzip)
  - `dist/assets/index-aPZMj6-v.js`: **`422.07 KB` raw (`125.81 KB` gzip)** — includes `46.8 KB` inline `frames.json` and full `motion/react`.
  - `dist/` total footprint: **4,287 files / 253.71 MB** (includes 141.75 MB of unused legacy `cinematic/` and `Video 1–10/` files).

---

## 5. Summary of Current Design Weaknesses & Technical Risks

### 5.1 Design & UX Weaknesses
1. **Desktop Hero Vertical Collapse (`Chapter.tsx:176`):** Motion's `style={{ y: heroY }}` wipes out `.pos-mid-left .copy` `translateY(-50%)`, pushing hero copy low and colliding the CTA button with the floor line.
2. **Mobile 40–52% Blank Middle Chasm:** Fixed top copy (`top: ~107px`) paired with small bottom-anchored wide illustrations (`portraitZoom: 1.18–1.38`) breaks visual tension between words and art on `360/390/430px` screens.
3. **Chapter 9 Mobile Color Cliff:** `topBg: '#fffeef'` clashes sharply with the warm peach-amber sunlit frame (`scene-09`), creating a harsh horizontal seam across mobile viewports.
4. **Static-Mode Visual Breakdown:** Chapter 10 headline overlaps the stickman's head on `1440×900`; mobile static mode shows tiny unzoomed images with visible rectangular seams.
5. **Chapter 10 Unpinning Cutoff:** Unreachable `exit: [1.05, 1.10]` leaves Chapter 10 copy pinned while scrolling off-screen under the header into `#orientation`.
6. **Zero Scroll Affordance & Wayfinding:** No "Scroll to explore" cue on load, no chapter indicator (`01 / 10`), no progress bar, and mobile hides all section navigation links.
7. **Unbalanced Copy Dwell Times:** Chapter 5 (`Weekly Mental Sanctuary`) holds full opacity for only `312px` on mobile after a `937px` blank-text stretch.
8. **Brand Credibility & Copy Polish Gaps:** Inconsistent naming (`domainfit` vs `Domain Fit`), awkward CTA capitalization (`Book 15 min free Orientation`), awkward 3-line closing heading break (`Book 15 min / free / Orientation.`), empty `CLINICAL_ROLES`, no clinical proof above the fold, and a bare 2-item footer with no privacy/terms/contact info.

### 5.2 Technical & Engineering Risks
1. **[P0 — Crash/Bandwidth Risk] Unbounded Mobile Data & Bitmap Pressure:** Loading 12.69 MB eagerly on landing and 85–105 MB of `1920×1080` JPEGs during scrolling (caching up to ~214 decoded bitmaps) risks **iOS Safari tab crashes (OOM)** and high bounce rates on 4G/cellular networks.
2. **[P0 — Deployment Bloat] 141.75 MB of Dead Assets in `public/`:** Every build copies 3,068 unused files into `dist/`, slowing builds (`14–61s`) and risking Vercel/static-host deployment size or file-count limits.
3. **[P0 — Rendering Bug] `FrameCanvas.tsx:221` Rejects Valid Landmarks:** Guard `(diff > 0 && fi > current && fi <= target)` discards `seq.nearest(target, 60)` whenever the closest pinned landmark lies slightly ahead of `target`, stalling jump-scrolls and driving `maxFrameLag` to `64–74` frames.
4. **[P1 — WCAG Compliance Risk] Multiple Accessibility Violations:** Missing `<h1>`, 10 active simultaneous `<h2>` headings in the accessibility tree, missing focus trap in `BookingModal`, forced motion ignoring `prefers-reduced-motion: reduce`, failing contrast (`3.72:1`) on `#1b8a82` CTAs/eyebrows, and undersized mobile touch targets (`30px` header CTA, `32px` footer toggle, `38px` modal close).
5. **[P1 — Font & Bundle Waste] Unpreloaded Bold Font & Unused Deps:** Missing preload for `CreatoDisplay-Bold.woff` (used above the fold in logo + CTA), WOFF1 instead of WOFF2, unused `@fontsource` deps in `package.json`, and 46.8 KB of redundant JSON URL strings inlined into `index.js`.
6. **[P2 — Maintainability] Brittle Manifest Script:** `scripts/build-manifest.mjs` hard-fails if legacy `public/Video N` folders are removed even though `stickman-v2/` overwrites them.

---

## 6. Prioritised Improvement Opportunities

### P0 — Critical Fixes (Stability, Performance & Broken Layouts)
1. **Fix Desktop Hero `translateY` Overwrite (`Chapter.tsx`):** Wrap hero children in an inner `<motion.div style={{ y: heroY, opacity: heroO }}>` inside a plain `<div className="copy">` (or center via flex/grid on `.overlay`) so CSS vertical centering is never clobbered by Motion.
2. **Fix Landmark Fallback & Smooth Catch-Up (`FrameCanvas.tsx`):** Select the nearest decoded frame to `target` without discarding landmarks ahead of `target` (or search both directions independently), and snap immediately to `target` when cached so jump-scrolls/anchor clicks render in 1 frame.
3. **Fix Chapter 10 Exit & Handoff (`chapters.ts`):** Set Chapter 10 copy exit to finish cleanly inside `p <= 0.995` (or crossfade smoothly with the unpinning stage) so text never slices under the header into `#orientation`.
4. **Fix Static-Mode Collision & Mobile Seam (`Chapter.tsx`, `styles.css`):** Apply `chapter-${c.id}` class on `StillChapter` (restoring `#clinical-panel` narrow column rules) and render static chapters through a lightweight single-frame `<canvas>` (or matched portrait focal zoom + tone background) so mobile static stills match animated framing cleanly.
5. **Re-architect Mobile Frame Delivery & Memory Budget (Without Changing Video Assets):**
   - Generate responsive WebP/AVIF derivatives (or `960×540` mobile / `1280×720` desktop WebP build-time outputs derived directly from the unchanged `stickman-v2` master frames — **zero visual/content changes to the animation**, reducing per-frame size from ~94 KB JPEG to ~15–28 KB WebP, cutting total scroll transfer by **~70–80%**!).
   - Reduce initial eager prefetch on landing to first `18–24` frames (~400 KB instead of 12.69 MB) and defer reel landmarks until after idle (`requestIdleCallback`), cutting mobile LCP & initial bytes dramatically.
   - Make `FrameSequence` cache bounds viewport-aware (`KEEP_AHEAD: 40`, `KEEP_BEHIND: 20` on mobile/touch devices, plus `ImageBitmap.close()` via `createImageBitmap` where supported) to prevent iOS Safari GPU OOM crashes.
6. **Archive Dead Assets Out of `public/`:** Move unused `public/cinematic/` (94.13 MB) and `public/Video 1–10/` (47.62 MB) out of `public/` into `production/archive/` and update `scripts/build-manifest.mjs` to read directly from `public/stickman-v2/` (shrinking `dist/` by **~56%** immediately and cutting build time to ~2–3s).

### P1 — High-Impact UX, Brand Elevation & Accessibility
7. **Elevate Visual & Brand Identity to International Healthcare Standard:**
   - Standardize brand naming (`domainfit` wordmark, consistent prose naming, refined CTA copy like `"Book Free 15-Min Orientation"`).
   - Introduce a high-contrast clinical accent token (darken `--teal` from `#1b8a82` to `#0f6b64` or `#0d625c` -> **>= 5.6:1 WCAG AA/AAA contrast** on ivory and for white button labels) alongside refined hairline surfaces and restrained clinical metadata badges.
   - Add immediate clinical trust cues in the Hero (e.g., concise eyebrow `"Clinically Guided Preventive Care"` + subtle `"Scroll to explore"` indicator) and populate `src/content/clinicalRoles.ts` once approved roles are confirmed.
8. **Solve Mobile Whitespace Balance & Chapter 9 Color Cliff:**
   - Re-balance mobile stage composition: gently elevate `portraitY` (`0.78–0.88`) or shift copy downward slightly (`top: clamp(32px, 8svh, 68px)`) with a subtle chapter eyebrow (`01 · Assessment`) and bottom progress pill so the mid-screen void drops from ~400px to balanced breathing room.
   - Fix Chapter 9 `topBg` / feathering on mobile: sample the actual upper-center peach-warm gradient of `scene-09` (or draw a subtle linear sky continuation gradient matching the sunlit top rows of the frame) to eliminate the `#fffeef` horizontal cliff.
9. **Harmonize Chapter Copy Pacing (`chapters.ts`):**
   - Extend Chapter 5 (`Weekly Mental Sanctuary`) hold window from `0.020` to `>= 0.036` (utilizing the safe post-mat frames cleanly) and tighten excessive `0.050–0.060` blank-text stretches where narrative transitions allow.
10. **Remediate All WCAG 2.1 AA Accessibility Defects:**
    - Promote Hero headline to `<h1>` (`Chapter 1`), keep Chapters 2–10 + Closing as `<h2>`, and insert a screen-reader space between stacked `<span className="line">`.
    - Toggle `aria-hidden` / `inert` on inactive `ChapterOverlay` layers (or expose one clean accessible chapter region / aria-live landmark) so assistive technologies aren't flooded by 10 invisible stacked sections.
    - Respect OS `prefers-reduced-motion: reduce` by defaulting `staticMode` to `true` when reduced motion is preferred (while preserving the `"Enable scroll animation"` opt-in toggle in both header/floating pill and footer!).
    - Add a proper keyboard focus trap + background `inert` to `BookingModal`, increase close button to `44×44px`, mobile header CTA to `>= 40–44px` height, and footer toggle to `>= 44px` height.

### P2 — Conversion Experience, Wayfinding & Performance Polish
11. **Add Unobtrusive Wayfinding & Mobile Navigation:**
    - Add a hairline top or side chapter progress rail (`01..10`) clickable on desktop and tappable/expandable as a minimal chapter drawer on mobile so users can jump straight to *Orientation*, *Workouts*, *Mental Sanctuary*, or *Clinical Panel* without scrolling 15,614px.
    - Deduplicate the mobile Hero CTA (e.g., show the header CTA only after scrolling past Chapter 1 `p > 0.08`, freeing the `360px` header to breathe on first paint!).
12. **Upgrade International Booking & Closing Flow:**
    - Enrich `#orientation` with a concise 3-bullet "What happens in your 15-minute call" clinical checklist and a cleaner borderless/framed editorial presentation of `/orientation-slide.jpg` (removing awkward 3-line heading wrap).
    - Upgrade `BookingModal` with international country-code phone support, timezone/preferred-time field, per-field inline validation (`aria-invalid` + `aria-describedby`), and a fallback direct email/call link for visitors without WhatsApp.
    - Build a proper international healthcare footer (brand descriptor, navigation links, clinical advisory disclaimer, Privacy Policy & Terms links, contact details, and motion preference toggle).
13. **Font & Bundle Optimization:**
    - Convert `CreatoDisplay-*.woff` to `.woff2` (~30–40% smaller), add `<link rel="preload">` for `CreatoDisplay-Bold.woff2`, remove unused `@fontsource` packages from `package.json`, and replace the 46.8 KB inline `frames.json` with a compact deterministic URL template (`scene-${s}/frame-${n}`) saving ~45 KB of JS parse/download overhead.

---

## 7. Recommended Implementation Strategy

To transform the site into a flagship international healthcare experience **without touching or regenerating the existing animation videos**, execute in four tightly verified phases:

### Phase 1 — Infrastructure, Performance & Bug Hardening (No Visual Risk)
- Archive unused `public/cinematic/` and `public/Video 1–10/` out of `public/`; simplify `build-manifest.mjs` and replace the 46.8 KB inline URL array with compact frame count metadata.
- Build a lossless/high-quality WebP optimization script (`scripts/optimize-frames.mjs`) generating responsive `desktop (1280w)` and `mobile (720w)` WebP frame sets from the untouched `stickman-v2` masters, keeping `stickman-v2` as source of truth.
- Fix `FrameCanvas.tsx` landmark lookup, make `FrameSequence` prefetch progressive (hero-first, idle landmarks) and mobile-memory-bounded, and fix `Chapter.tsx` hero centering, Ch 10 exit, and `StillChapter` ID/layout bugs.
- **Gate:** Re-run Playwright baseline: target `< 1.2 MB` initial load, `< 20 MB` full mobile scroll transfer, `maxFrameLag < 10`, `dist/ < 45 MB`.

### Phase 2 — Premium Brand System, Typography & Mobile Composition
- Convert fonts to WOFF2, preload Bold/Black/Medium, refine `--teal` (`>= 5.6:1` contrast) and clinical palette tokens, unify `domainfit` brand copy, and eliminate Chapter 9's mobile color cliff via matched top-gradient blending.
- Re-tune mobile stage layout (`360/390/430px`) and add tablet breakpoint (`768–1080px`) to close the 300–400px vertical dead zones while preserving uncropped framing.
- Re-balance chapter copy windows (especially Ch 5 dwell time) and add a minimal scroll-to-explore cue + hairline chapter progress rail.
- **Gate:** Visual screenshot review across all 4 viewports (`360×800`, `390×844`, `430×932`, `1440×900`) + tablet `768×1024`.

### Phase 3 — Accessibility & International Conversion Upgrade
- Implement single `<h1>`, active-only overlay accessibility, `prefers-reduced-motion` default respect, `>= 44px` touch targets, and full focus trap in `BookingModal`.
- Reveal sticky header CTA post-hero on mobile; upgrade `BookingModal` for international visitors (country code, timezone, field-level validation, non-WhatsApp fallback); populate approved `CLINICAL_ROLES`; expand `#orientation` and `<footer>` with clinical trust architecture and legal links.
- **Gate:** Full WCAG 2.1 AA automated + manual keyboard/screen-reader audit with `0` critical/serious violations.

### Phase 4 — Cross-Device QA & Production Verification
- Verify Lighthouse (Performance, Accessibility, Best Practices, SEO), throttled 4G mobile load test, real iOS Safari / Android Chrome memory stability, and production `npm run build` verification prior to deployment.

---

## 8. Baseline Screenshot & Telemetry Locations

All baseline captures and raw JSON telemetry are stored under:  
`C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/`

### Summary Contact Sheets & Raw Telemetry
- **Raw Multi-Viewport Telemetry JSON:** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/telemetry.json`
- **`360×800` Contact Sheet:** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/sheet-360x800.png`
- **`390×844` Contact Sheet (incl. Modal Error & Static Mode):** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/sheet-390x844.png`
- **`430×932` Contact Sheet:** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/sheet-430x932.png`
- **`1440×900` Contact Sheet (incl. Modal & Static Mode):** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/sheet-1440x900.png`
- **`390×844` Transitions Sheet:** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/sheet-transitions-390x844.png`
- **`1440×900` Transitions Sheet:** `C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/audit-baseline/sheet-transitions-1440x900.png`

### Full-Resolution Individual Captures by Viewport

Each viewport folder (`360x800/`, `390x844/`, `430x932/`, `1440x900/`) contains:
- **All 10 Chapters + Hero End Pose:** `ch01-hero-load.png`, `ch01-endpose.png`, `ch02-orientation.png`, `ch03-coaching.png`, `ch04-workouts.png`, `ch05-sanctuary.png`, `ch06-nutrition.png`, `ch07-habits.png`, `ch08-followups.png`, `ch09-healthy.png`, `ch10-clinical-panel.png`
- **Closing Section & Footer:** `closing-footer.png`
- **Booking Popup:** `booking-modal.png` (plus `390x844/booking-modal-error.png`)
- **Inter-Chapter Transitions (`390x844/` & `1440x900/`):** `tr-01-to-02.png`, `tr-04-to-05.png`, `tr-05-to-06.png`, `tr-07-to-08.png`, `tr-09-to-10.png`, `tr-10-to-closing.png`
- **Static Mode (`?static=1`, `390x844/` & `1440x900/`):** `static-ch01.png`, `static-ch05.png`, `static-ch10.png`
