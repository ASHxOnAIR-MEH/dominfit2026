# domainfit — Independent QA, Accessibility & Visual Design Review Report

**Date:** 2026-12-29  
**Method:** Live browser verification via Playwright (`playwright-core` + Chromium/Edge headless, DPR-accurate device emulation, CDP Performance instrumentation, visual screenshot inspection across all 13 target viewports, and clean production-bundle preview testing on `dist/`).  
**Scope:** End-to-end responsive, visual, functional, accessibility, and laboratory performance verification of the redesigned **domainfit** website, with direct fixes applied for all confirmed defects while preserving the approved design system and `1,149`-frame linear scroll animation mapping.

---

## 1. Executive Verdict

- **Responsive Matrix:** **13 / 13 viewports PASS** (`7` Mobile, `3` Tablet, `3` Desktop) after fixing **5 confirmed defects** caught during live visual & headline-wrap inspection (`1024×1366` portrait tablet collision & closing whitespace, `768×1024` hero meta/head touch, `320×568` 3-line headline wrap + Hero CTA/Ch 07 overlap, and `1440×900` Ch 08 headline wrap & paragraph proximity).
- **Functional & Accessibility Suite:** **100% PASS** on both `390×844` (mobile) and `1440×900` (desktop) — Header/Hero/Closing CTAs, Booking Modal/Bottom Sheet, inline validation, Escape & backdrop dismissal, Tab/Shift+Tab focus trap, exact focus restoration, background scroll locking, WhatsApp URL construction (verified via `window.open` spy without sending messages), static mode toggle, `prefers-reduced-motion: reduce`, and mid-scroll page reloads (`30%` and `78%`).
- **Errors:** **`0`** console errors, **`0`** uncaught page errors, **`0`** HTTP `>= 400` responses across every viewport and functional test.
- **Production Build:** `npm run build` (`tsc --noEmit && vite build`) exited **`0`** (`dist/index.html 1.09 kB`, `dist/assets/index-DgAP_DXn.css 19.30 kB`, `dist/assets/index-JvfZsFRu.js 443.46 kB`). Not deployed.

---

## 2. Tested Viewports (13 / 13 Matrix)

All 13 viewports were opened live in Playwright Chromium with DPR-accurate scaling (`dpr: 2` mobile/tablet, `dpr: 1` desktop). Every viewport passed with **`0 px` horizontal overflow**, **zero header wrapping**, **zero isolated/multi-line headline wraps**, **exact sticky positioning (`top: 60 px` mobile / `64 px` desktop)**, and **`0` console/network errors**:

| Category | Viewport | DPR | Overflow X | Header H / Gap / Wrap | Hero CTA Visible | Sticky Pin (`p=0.5`) | Headline Wraps (Post-Fix) | Prod Lab LCP / CLS | Prod JS Heap | Visual Status |
|---|---|---:|---:|---|---:|---:|---:|---|---:|---|
| Mobile | `320×568` | 2 | `0 px` | `60 px` / `88 px` / No | Yes (`44 px`) | `60 px` | **`0`** (fixed) | `1,104 ms` *(cold 1st)* / `0.0000` | `5.45 MB` | **PASS** (fixed) |
| Mobile | `360×800` | 2 | `0 px` | `60 px` / `128 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `268 ms` / `0.0000` | `5.17 MB` | **PASS** |
| Mobile | `375×812` | 2 | `0 px` | `60 px` / `143 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `224 ms` / `0.0000` | `5.17 MB` | **PASS** |
| Mobile *(Primary)* | **`390×844`** | 2 | `0 px` | `60 px` / `150 px` / No | Yes (`52 px`) | `60 px` | **`0`** | **`224 ms` / `0.0000`** | **`5.14 MB`** | **PASS** |
| Mobile | `393×852` | 2 | `0 px` | `60 px` / `153 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `180 ms` / `0.0000` | `5.17 MB` | **PASS** |
| Mobile | `412×915` | 2 | `0 px` | `60 px` / `172 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `212 ms` / `0.0000` | `5.15 MB` | **PASS** |
| Mobile | `430×932` | 2 | `0 px` | `60 px` / `190 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `188 ms` / `0.0000` | `5.14 MB` | **PASS** |
| Tablet | `768×1024` | 2 | `0 px` | `60 px` / `528 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `248 ms` / `0.0000` | `5.16 MB` | **PASS** (fixed) |
| Tablet | `820×1180` | 2 | `0 px` | `60 px` / `580 px` / No | Yes (`52 px`) | `60 px` | **`0`** | `200 ms` / `0.0000` | `5.15 MB` | **PASS** |
| Tablet | `1024×1366` | 2 | `0 px` | `64 px` / `626 px` / No | Yes (`52 px`) | `64 px` | **`0`** | `204 ms` / `0.0007` | `5.10 MB` | **PASS** (fixed) |
| Desktop | `1280×720` | 1 | `0 px` | `64 px` / `813 px` / No | Yes (`52 px`) | `64 px` | **`0`** (fixed) | `192 ms` / `0.0028` | `5.08 MB` | **PASS** (fixed) |
| Desktop | **`1440×900`** | 1 | `0 px` | `64 px` / `956 px` / No | Yes (`52 px`) | `64 px` | **`0`** (fixed) | **`192 ms` / `0.0020`** | **`5.11 MB`** | **PASS** (fixed) |
| Desktop | `1920×1080` | 1 | `0 px` | `64 px` / `1402 px` / No | Yes (`52 px`) | `64 px` | **`0`** (fixed) | `216 ms` / `0.0009` | `5.10 MB` | **PASS** (fixed) |

---

## 3. Screenshot & Artifact Locations

All browser screenshots and machine-readable JSON audit logs are archived under the session scratch directory (outside `public/` and `dist/`):

- **Primary `390×844` Full Visual Inspection Set (18 captures):**  
  `C:\Users\ASHIK\.gemini\antigravity\brain\55c0c224-bc10-4cd3-80a4-c91cf2677530\scratch\qa-shots\`
  - Initial Hero & Chapters 01–10 main poses: `390x844-ch01-hero.png` through `390x844-ch10-clinical.png`
  - Chapter transition points: `390x844-trans-01-02.png`, `390x844-trans-03-04.png`, `390x844-trans-08-09.png`, `390x844-trans-09-10.png`
  - Final animation frame (`frame 1148`): `390x844-final-frame-1148.png`
  - Closing orientation section: `390x844-closing.png`
  - Booking modal & inline validation state: `390x844-modal.png`, `390x844-modal-errors.png`
  - Static mode view: `390x844-static-ch01.png`
- **Remaining 12 Viewports (48 captures — Hero, Ch 07, Ch 10, Closing per viewport):**  
  `C:\Users\ASHIK\.gemini\antigravity\brain\55c0c224-bc10-4cd3-80a4-c91cf2677530\scratch\qa-shots\<viewport>-*.png`
- **Post-Fix Visual Re-Verification Captures (15 captures across `320×568`, `390×844`, `768×1024`, `820×1180`, `1024×1366`, `1440×900`):**  
  `C:\Users\ASHIK\.gemini\antigravity\brain\55c0c224-bc10-4cd3-80a4-c91cf2677530\scratch\qa-shots-fixed\`
- **Raw Audit JSON Reports:**  
  `scratch\qa-audit-results.json`, `scratch\qa-reverify-results.json`

---

## 4. Passed Tests

### Visual Design & Layout Checks (Verified Across Inspected Screenshots)
- **Primary `390×844` experience:** All 10 chapters, 4 transitions, final frame `1148`, closing section (`orientation-slide.jpg`), mobile bottom-sheet modal (default + validation errors), and static mode passed visual inspection with zero text/illustration collisions, zero cropped faces, zero background seams, consistent `Creato Display` rendering (`400`/`500`/`700`/`900` loaded), and clean bottom-dock contrast.
- **Modern phones (`360×800`, `375×812`, `390×844`, `393×852`, `412×915`, `430×932`):** Zero horizontal overflow, balanced 2-line headlines, full Hero CTA + meta clearance above the bench stickman, crisp header bar (`60 px`, `>= 44 px` touch target).
- **Desktop (`1280×720`, `1440×900`, `1920×1080`):** Generous whitespace, sharp DPR-1 canvas, clean side-by-side editorial copy on left with full illustration visibility on right, seamless closing handoff.
- **Post-fix small mobile (`320×568`) & portrait tablets (`768×1024`, `820×1180`, `1024×1366`):** All confirmed responsive collisions and wrapping defects resolved and visually re-confirmed.

### Functional & Accessibility Tests (`390×844` Mobile & `1440×900` Desktop)

| Test Case | `390×844` Mobile | `1440×900` Desktop | Verified Behaviour |
|---|---|---|---|
| **Header CTA** | **PASS** | **PASS** | Opens `role="dialog" aria-modal="true"`, auto-focuses `#booking-name`, applies `inert` to `.page-shell`. |
| **Hero CTA** | **PASS** | **PASS** | Opens dialog cleanly; `52 px` touch target (`44 px` on `<= 640 px` short screens). |
| **Closing CTA** | **PASS** | **PASS** | Opens dialog from `#orientation` section at bottom of page. |
| **Form Validation (Empty)** | **PASS** | **PASS** | Displays all 3 `role="alert"` messages (`#err-name`, `#err-phone`, `#err-address`), sets `aria-invalid="true"`, moves focus to `#booking-name`. |
| **Form Validation (Short Phone `< 8` digits)** | **PASS** | **PASS** | Flags `#err-phone` only and focuses `#booking-phone`. |
| **Escape Key Dismissal** | **PASS** | **PASS** | Closes dialog cleanly, restores `body.style.overflow = ""`, and restores focus to the triggering Header CTA. |
| **Backdrop Dismissal** | **PASS** | **PASS** | Clicking outside `.modal` closes dialog and restores focus to the triggering Hero CTA. |
| **Keyboard Focus Trap (`Tab` / `Shift+Tab`)** | **PASS** | **PASS** | Forward `Tab` from Submit wraps to Close button; `Shift+Tab` wraps back to Submit; focus never leaks into `inert` background. |
| **Background Scroll Locking** | **PASS** | **PASS** | `document.body.style.overflow === "hidden"` while open; wheel scroll produces `0 px` background scroll movement. |
| **WhatsApp URL Construction (No Send)** | **PASS** | **PASS** | Intercepted `window.open` confirmed exact destination `https://wa.me/918281980653?text=...` with URI-encoded Name, Phone, and Location, resets form, closes modal, restores focus to Closing CTA — zero messages sent. |
| **Static Mode Toggle** | **PASS** | **PASS** | Footer button swaps `.experience` for 10 `<section class="chapter-still">` stills (`toggleText` flips to `"Enable scroll animation"`) and cleanly toggles back. |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | **PASS** | **PASS** | Fresh context automatically boots directly into static mode (`10` `.chapter-still` sections, `0` `.experience` scroll rig). |
| **Page Refresh at Mid-Scroll (`30%` & `78%`)** | **PASS** | **PASS** | Reloading at `p = 0.30` (`frame 344`, `chapter-coaching`) and `p = 0.78` (`frame 895`, `chapter-follow-ups`) restores exact `scrollY`, exact frame (`req === drawn`), `data-ready="1"`, and matching active overlay (`aria-hidden="false"`). |
| **Semantic Landmarks & Headings** | **PASS** | **PASS** | Single `<h1>`, 10 `<h2>` headings, `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`, `<a class="skip" href="#main">`, `lang="en"`. |

---

## 5. Failed Tests (Found During Initial Audit) & Fixed Issues

All **5 confirmed defects** discovered during live visual and DOM inspection were fixed directly and re-verified:

| # | Severity | Viewport(s) | Initial Failed Observation | Root Cause | Direct Fix Applied | Post-Fix Verification |
|---|---|---|---|---|---|---|
| **1** | **High** | `1024×1366` (iPad Pro Portrait) | Hero headline (`Better health starts`) collided directly with the stickman's head, and Ch 10 body copy overlapped the left stickman, with ~500 px of empty ceiling above. | `FrameCanvas.tsx` switched to portrait illustration framing at `cw / ch < 1.05`, while `styles.css` only switched `.copy` to the upper editorial zone at `max-width: 820px`. | Added `@media (max-aspect-ratio: 21/20) and (min-width: 821px)` in [src/styles.css](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/styles.css) placing `.copy` in the upper editorial zone with top-down scrim. | **PASS** — Confirmed visually across `1024x1366-ch01-hero.png`, `ch07-habits.png`, `ch10-clinical.png`. |
| **2** | **High** | `320×568` (iPhone SE 1st Gen) | Hero headline wrapped to 3 lines with isolated word `"Better"`, pushing the green Hero CTA directly over the stickman's face; Ch 07 text (`at a time.`) overlapped the 4-checkmark board. | `320px` width inherited `35 px` headline size (`<= 375px` rule), and `508 px` stage height let portrait zoom (`dh = 331 px`, `65.2%` of stage) rise into the upper copy zone. | Added `@media (max-width: 359px)` and `@media (max-width: 820px) and (max-height: 640px)` compact typography/spacing in [src/styles.css](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/styles.css) plus aspect-aware portrait height cap (`0.48` when `cssH < 560`) in [src/FrameCanvas.tsx](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/FrameCanvas.tsx). | **PASS** — Confirmed `wrappedLines: []` and clean separation in `320x568-ch01-hero.png`, `ch07-habits.png`, and `320x568-modal.png`. |
| **3** | **Medium** | `768×1024` (iPad Portrait) | Hero meta text (`No obligation`) touched the top-left curve of the stickman's head. | Portrait tablet aspect ratio (`0.797`) scaled `portraitZoom: 1.84` to `82.5%` of stage height (`795 px` of `964 px`), unlike tall phones (`0.48–0.50` aspect, `51%` of stage height). | Capped portrait artwork height to `60%` of stage height when `aspect > 0.58` in [src/FrameCanvas.tsx](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/FrameCanvas.tsx) (leaves `360–430px` phones pixel-identical since their aspect is `<= 0.50`). | **PASS** — Confirmed generous clearance in `768x1024-ch01-hero.png` and `820x1180-ch01-hero.png` with zero change on `390×844`. |
| **4** | **Medium** | `1440×900` (and `1280×720`) | Ch 08 (`follow-ups`) headline `"when weeks change."` wrapped `"change."` onto an isolated 3rd line; widening the container briefly brought the body line `"you"` within ~4 px of the stickman's head. | `.chapter-follow-ups .copy` (`440 px`) was narrower than the 2nd headline line at `47.5 px`, and `.support` lacked a narrow measure constraint. | Set `.chapter-follow-ups .copy { width: min(35vw, 480px); }`, `.chapter-follow-ups .headline { font-size: clamp(2.25rem, 3vw, 2.9rem); }`, and `.chapter-follow-ups .support { max-width: 24ch; }` in [src/styles.css](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/styles.css). | **PASS** — Confirmed `wrappedLines: []` on `1280×720`, `1440×900`, `1920×1080` and clean head clearance in `1440x900-ch08-followups.png`. |
| **5** | **Low** | `1024×1366` (iPad Pro Portrait) | Closing `#orientation` section had ~440 px of empty vertical padding above and below the content block. | `.closing` inherited desktop `min-height: calc(100svh - var(--header))` (`1,302 px`). | Set `.closing { min-height: auto; padding: 80px var(--pad) 96px; }` inside `@media (max-aspect-ratio: 21/20) and (min-width: 821px)` in [src/styles.css](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/styles.css). | **PASS** — Confirmed balanced closing & footer composition in `1024x1366-closing.png`. |

*(Zero unfixed failures remain in the executed test suite.)*

---

## 6. Performance Testing — Laboratory Measurements vs. Real-User Metrics

> **Important Distinction:** All metrics below are **synthetic laboratory measurements** collected in headless Chromium on local loopback (`localhost`), where network RTT is `< 2 ms` and CPU/GPU are desktop-class. They establish clean baselines and catch regressions, but they **do not replace Real-User Metrics (RUM / CrUX)** from field visitors on cellular networks, Safari WebKit, and thermally throttled mobile hardware.

### Production Bundle Laboratory Measurements (`dist/` via `vite preview`, Post-Fix)

| Metric | `390×844` Mobile (DPR 2) | `1440×900` Desktop (DPR 1) | `320×568` Small Mobile | `1024×1366` Portrait Tablet | Lab Threshold |
|---|---:|---:|---:|---:|---|
| **LCP** (`largest-contentful-paint`) | **`224 ms`** (`IMG.frame__poster`) | **`216 ms`** (`IMG.frame__poster`) | `1,136 ms` (`IMG.frame__poster`) | `220 ms` (`IMG.frame__poster`) | Good (`<= 2,500 ms`) |
| **CLS** (`layout-shift`) | **`0.0002`** | **`0.0020`** | **`0.0000`** | **`0.0007`** | Good (`<= 0.10`) |
| **Modal Click-to-Paint Responsiveness** | **`93 ms`** | **`72 ms`** | `297 ms` *(cold first dialog)* | `100 ms` | Good (`<= 200 ms` warm) |
| **Static Mode Toggle Responsiveness** | `142 ms` *(dev)* | `90 ms` *(dev)* | — | — | Good (`<= 200 ms`) |
| **Slow Scroll rAF Avg / p95 Interval** | **`8.7 ms` / `15.9 ms`** | **`8.0 ms` / `8.2 ms`** | — | — | Smooth (`<= 16.7 ms`) |
| **Slow Scroll Frame Lag / Blanks** | **`0.00` avg / `0` max / `0` blanks** | **`0.00` avg / `0` max / `0` blanks** | — | — | 1:1 Lockstep |
| **CDP JS Heap Used (`JSHeapUsedSize`)** | **`6.66 MB`** | **`5.91 MB`** | `5.51 MB` | `5.59 MB` | Low & bounded |
| **CDP DOM Nodes / Layout Count** | `719` / `16` | `584` / `11` | `588` / `13` | `619` / `10` | Minimal reflows |
| **Console / Page / Network Errors** | **`0`** | **`0`** | **`0`** | **`0`** | Zero errors |

*(Refer to [ANIMATION_QA.md](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/ANIMATION_QA.md) for the full multi-pass forward/reverse 11-checkpoint frame accuracy and cache occupancy telemetry: `0`-frame error across all 44 checkpoints, peak cache capped at `90/112` mobile and `114/160` desktop.)*

### Real-User Metrics (RUM) — Not Yet Measured
- No production deployment or RUM beacon (`web-vitals` / CrUX / Vercel Speed Insights) is active in this phase.
- Real-world mobile **LCP**, **INP**, and **4G frame decode latency** will be higher than loopback lab numbers because `public/stickman-v2/` serves full-HD `1920×1080` JPEGs (`~94 KB/frame` avg; `~8.3 MB` initial burst on mobile).

---

## 7. Untested Conditions

The following real-world environments could not be exercised inside headless Windows Chromium and should be verified on physical devices before public launch:

1. **Physical iOS Safari (WebKit) & Android Chrome:** Dynamic browser address-bar show/hide height transitions, rubber-band overscroll bounce, momentum touch flicks, and iOS safe-area notch/Dynamic Island insets (`env(safe-area-inset-top/bottom)`).
2. **Real Touch Virtual Keyboard & Viewport Resize (`visualViewport`):** Opening the Booking bottom sheet on physical iOS/Android with the software keyboard raised to verify smooth input scrolling and no obscured Submit button.
3. **Throttled Cellular Networks (Slow 4G / 3G / Packet Loss):** Frame prefetch catch-up latency and progressive landmark fallback feel when downloading `~94 KB` frames over high-RTT connections.
4. **Assistive Technologies & Screen Readers:** Live announcement cadence with VoiceOver (iOS/macOS), TalkBack (Android), and NVDA/JAWS (Windows) — especially `aria-hidden`/`inert` chapter transitions and `role="alert"` form errors.
5. **End-to-End WhatsApp App Deep-Link Handoff:** Actual OS app-switcher handoff from `https://wa.me/918281980653?text=...` into native WhatsApp on iOS and Android (intentionally stubbed in automated tests so no message was sent).
6. **Populated `CLINICAL_ROLES` Layout:** `src/content/clinicalRoles.ts` currently holds an empty array `[]` pending verified clinical advisory roles; Chapter 10 multi-column `.roles` clearance should be re-checked once roles are populated.
7. **Landscape Phone Orientations (e.g., `844×390`):** Landscape mobile viewports were outside the 13-viewport test matrix.

---

## 8. Remaining Limitations

1. **Full-HD Mobile Frame Payload (`1920×1080` JPEGs):** Preserving `public/` assets untouched means mobile devices download `1920×1080` frames (`~8.3 MB` cold load, `~44.9 MB` across a full multi-pass scroll). Shipping responsive `~780–960px` WebP/AVIF mobile variants in a future asset-pipeline phase would substantially improve real-world 4G load time and low-end mobile GPU memory headroom.
2. **Background Scroll Lock Scrollbar Shift on Classic Windows Scrollbars:** `document.body.style.overflow = 'hidden'` locks background scroll reliably (`0 px` wheel movement), though on desktop OS configurations with non-overlay scrollbars, hiding the scrollbar can cause a subtle ~15 px horizontal shift while the modal is open (`scrollbar-gutter: stable` or padding compensation can eliminate this if desired).
3. **`CLINICAL_ROLES` Placeholder State:** Chapter 10 cleanly omits the role list until verified clinical advisory panel roles are supplied in [src/content/clinicalRoles.ts](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/content/clinicalRoles.ts).
4. **Uncommitted Working Tree:** All redesign, animation QA, and QA fixes remain local and uncommitted/undeployed per phase instructions.

---

## 9. Final Production Build Verification

```text
> domain-fit@1.0.0 build
> tsc --noEmit && vite build

✓ 453 modules transformed.
dist/index.html                   1.09 kB │ gzip:   0.52 kB
dist/assets/index-DgAP_DXn.css   19.30 kB │ gzip:   4.66 kB
dist/assets/index-JvfZsFRu.js   443.46 kB │ gzip: 133.39 kB
✓ built in 7.97s
```
