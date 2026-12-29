# domainfit — Design System Specification (v1.0)

**Status:** Specification & Isolated Preview Complete (Zero Production Code Modified)  
**Grounded In:** [AUDIT.md](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/AUDIT.md) (commit `ae5eb8d`), multi-viewport baseline captures, and mathematical sampling of 30 live `stickman-v2` animation frames (`scene-01` through `scene-10`, frames `001`, `061`, `121`, plus chapter hero poses).  
**Isolated Visual Preview:** [design-preview/index.html](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/design-preview/index.html) (uses real existing `public/fonts/CreatoDisplay-*.woff` and `public/stickman-v2/` assets; completely outside `src/` and `dist/`).  
**Asset Constraint:** Existing animated video frames remain 100% unchanged.

---

## 1. Design Philosophy & Creative Direction

### 1.1 Brand Posture
`domainfit` is a clinically guided, human-first preventive healthcare initiative. It should feel like **entering a quiet, sunlit private clinic designed by an architect** — never a loud fitness app, SaaS template, or cluttered medical portal.

| Brand Attribute | Design Expression |
|---|---|
| **Quiet confidence** | Generous linen negative space, minimal copy (`<= 34ch`), single primary action per viewport, no shouting badges or popups. |
| **Human connection** | Warm organic studio tones calibrated to the stickman illustrations; calm, plain-language copy addressing the reader directly. |
| **Scientific credibility** | Deep botanical forest accent (`#234F3D`), disciplined `tabular-nums` chapter indexing (`01 / 10`), hairline structural rules, transparent clinical advisory panel & footer governance. |
| **Emotional warmth** | Warm linen (`#FCF3EA`) and sandstone (`#F6EBE0`) surfaces paired with rounded-geometric `Creato Display` letterforms and espresso-toned line art harmony. |
| **Intentional simplicity** | One visual idea per screen, zero decorative cards over the scroll stage, zero glassmorphism stacks, zero unnecessary shadows or gradients. |

### 1.2 Original Synthesis of Creative References
- **Apple product storytelling:** Unbroken single-stage scroll narrative, crisp frame-to-copy synchronization, whisper-quiet hairlines.
- **Oura health technology:** Calm organic-luxury restraint, warm neutral grounds paired with deep forest authority.
- **Headspace emotional warmth:** Approachable character framing, empathetic chapter phrasing, unhurried breath in Mental Sanctuary (`Ch 05`).
- **Aesop editorial typography:** Sharp scale contrast between bold display headlines, quiet uppercase tracked eyebrows, and restrained `32–34ch` body columns separated by thin horizontal rules (`1px solid #E4D9CE`).
- **Function Health clinical presentation:** Structured clinical oversight slots, crisp legal/governance footer, frictionless yet reassuring onboarding checklist.

### 1.3 Brand Naming & Voice Rules
- **Wordmark:** Always lowercase **`domainfit`** with the custom 3-segment rounded-triangle `o` glyph. Never substitute a standard typed `o`.
- **Prose brand name:** Standardize consistently to **`domainfit`** (lowercase) across headings, body copy, HTML `<title>`, and modal copy — replacing the current mismatch between `domainfit` (logo) and `Domain Fit` (title/body).
- **Primary CTA phrasing:** **`Book Free 15-Min Orientation`** (desktop/full buttons) and **`Book Free`** (scrolled compact mobile header pill). Replaces `"Book 15 min free Orientation"`.
- **Tone:** Calm, respectful, evidence-minded, never hype-driven or guilt-inducing.

---

## 2. Final Colour System & Frame Calibration

### 2.1 Why the Baseline Palette Was Refined
Sampling 30 frames across `public/stickman-v2/scene-01..10` revealed the actual visual palette inside the unchanged animation artwork:

| Sampled Artwork Element | Median Hex | Observed Range (R / G / B) | Design Insight |
|---|---|---|---|
| **Studio Wall (text zone)** | **`#FCF1E9`** | `249–255 / 237–248 / 211–238` | Warm linen ivory — cooler/cleaner than `#F8F1DE` (which looks visibly yellow next to the frames). |
| **Studio Floor** | **`#FAE9D7`** | `242–254 / 223–247 / 186–231` | Soft sandstone floor band anchoring characters. |
| **Line-Art Ink** | **`#342A20`** | `39–67 / 31–61 / 21–53` | Warm espresso charcoal outlines (never harsh `#000000`). |
| **Wristband / Checkmarks** | **`#72B9A5`** | — | Signature fresh mint-sage accent (use for artwork harmony only; fails text contrast). |
| **Coach Polo** | **`#7FB7A0`** | — | Muted sage apparel accent. |
| **Meditation Mat** | **`#A1B9A6`** | — | Soft eucalyptus tone. |
| **Wooden Bench / Desk** | **`#E2B88A`** | `192–219 / 156–183 / 116–159` | Warm oak timber grounding the beginning & ending chapters. |
| **Kitchen Tomato** | **`#CC3A22`** | — | Inspires darkened accessible error token (`#A32E22`). |

**Measured Euclidean RGB distance proof:**
- Old header `#F8F1DE` vs. median wall `#FCF1E9`: **Δ `11.7`** (`15.7` on Ch 01 `#FDF6EC`) — creates a noticeable yellow-cream band under the sticky header.
- Refined **`#FCF3EA` Linen Canvas** vs. median wall `#FCF1E9`: **Δ `2.2`** (`3.7` on Ch 01 `#FDF6EC`) — virtually seamless.
- Secondary **`#FCF0E2` Warm Cream** vs. Ch 10 edge `#FAEEE0`: **Δ `3.5`** — ideal closing `#orientation` handoff surface directly below Chapter 10.
- Old Ch 09 fill `#FFFEEF` vs. sunlit frame center `#F6DCB8`: **Δ `65.3`** — creates the harsh white-to-amber horizontal cliff on mobile.
- Refined Ch 09 **Sun Wash** (`#F6E2C3` mid-tone in `linear-gradient(118deg, #FEF6DB 0%, #F7DFBC 52%, #F6DDBF 100%)`) vs. `#F6DCB8`: **Δ `12.5`** — reduces color cliff **5×** to an unbroken morning glow.

### 2.2 Final CSS Design Tokens

```css
:root {
  /* Core Surfaces & Canvases */
  --df-bg-canvas:        #FCF3EA; /* Primary page, header, hero linen match (Δ 2.2 to wall) */
  --df-bg-secondary:     #FCF0E2; /* Closing #orientation & warm alternating band (Δ 3.5 to Ch 10) */
  --df-bg-sandstone:     #F6EBE0; /* Footer & tonal grounding band echoing floor #FAE9D7 */
  --df-bg-surface:       #FFFCF7; /* Warm Paper — booking modal, form inputs, elevated sheets */
  --df-bg-surface-alt:   #F4EAE0; /* Muted Linen — disabled fills, quiet tags, soft hovers */

  /* Ink & Neutrals */
  --df-ink-primary:      #1F2822; /* Botanical Charcoal — headlines, logo, strong labels */
  --df-ink-secondary:    #4A564D; /* Slate Sage — supporting body copy, nav links */
  --df-ink-tertiary:     #5E6A60; /* Quiet Moss — eyebrows alt, captions, placeholders, meta */
  --df-ink-espresso:     #342A20; /* Artwork outline reference */

  /* Brand Actions — Botanical Forest */
  --df-brand-primary:    #234F3D; /* Primary CTA, active progress rail, chapter eyebrows */
  --df-brand-hover:      #193D2E; /* Primary button hover & pressed-transition */
  --df-brand-pressed:    #132F23; /* Primary active / keyboard confirm */
  --df-brand-soft:       #E7EFEA; /* Mist Sage — focus halos, quiet status pill backgrounds */
  --df-brand-mid:        #3E7A65; /* Clinical Sage — non-text UI indicators & thin accents */
  --df-brand-mint-art:   #72B9A5; /* Decorative artwork echo ONLY (never text or small UI) */

  /* Warm Timber Accent */
  --df-accent-oak:       #8A5E34; /* Accessible timber text accent */
  --df-accent-oak-soft:  #F5E7D7; /* Soft warm highlight wash */

  /* Borders & Rules */
  --df-border-subtle:    #E4D9CE; /* Decorative hairlines, section & role dividers */
  --df-border-default:   #CFC2B5; /* Secondary outline & card frame borders */
  --df-border-input:     #8D8277; /* Form inputs (3.67:1 non-text contrast on #FFFCF7) */

  /* Semantic Status (Never overload brand forest green for errors/warnings) */
  --df-success:          #1E6548;
  --df-warning:          #8A530D;
  --df-error:            #A32E22; /* Tomato-harmonized accessible error */
  --df-info:             #1F556D;
  --df-on-brand:         #FFFCF7;

  /* Chapter 09 Sunlit Ambient Sky Wash */
  --df-sun-wash:         linear-gradient(118deg, #FEF6DB 0%, #F7DFBC 52%, #F6DDBF 100%);

  /* Header Surface */
  --df-header-bg:        rgba(252, 243, 234, 0.90);
  --df-header-bg-sun:    rgba(253, 243, 217, 0.72);
  --df-header-border:    rgba(31, 40, 34, 0.07);
}
```

### 2.3 Verified WCAG 2.1 Contrast Matrix

Every active text and control pairing meets **WCAG 2.1 AA** (most hit **AAA**), fully eliminating the legacy `#1b8a82` (`3.72:1`) and placeholder (`~3.01:1`) failures identified in `AUDIT.md`.

| Foreground → Background | Ratio | Rating | Permitted Use |
|---|---:|---|---|
| `#1F2822` on `#FCF3EA` (Canvas) | **13.83:1** | AAA | Headlines, wordmark, primary text |
| `#1F2822` on `#FFFCF7` (Surface) | **14.82:1** | AAA | Modal titles, input values |
| `#1F2822` on `#F6EBE0` (Sandstone) | **12.91:1** | AAA | Footer & secondary emphasis |
| `#1F2822` on `#F6DCB5` (Ch 09 sky) | **11.43:1** | AAA | Ch 09 headline on sunlit wash |
| `#4A564D` on `#FCF3EA` (Canvas) | **7.02:1** | AAA | Body & supporting copy |
| `#4A564D` on `#F6EBE0` (Sandstone) | **6.55:1** | AA | Footer & alternate section copy |
| `#4A564D` on `#F6DCB5` (Ch 09 sky) | **5.80:1** | AA | Ch 09 body copy on sunlit wash |
| `#5E6A60` on `#FCF3EA` (Canvas) | **5.17:1** | AA | Captions, metadata, dock labels |
| `#5E6A60` on `#FFFCF7` (Surface) | **5.54:1** | AA | Form placeholders & helper hints |
| `#FFFCF7` on `#234F3D` (Primary Btn) | **9.09:1** | AAA | Primary button text (all sizes) |
| `#FFFCF7` on `#193D2E` (Hover Btn) | **11.74:1** | AAA | Hover button text |
| `#FFFCF7` on `#132F23` (Pressed Btn) | **14.07:1** | AAA | Pressed button text |
| `#234F3D` on `#FCF3EA` (Canvas) | **8.48:1** | AAA | Eyebrows, links, active nav |
| `#234F3D` on `#E7EFEA` (Mist Sage) | **7.94:1** | AAA | Quiet pill badges & selected tags |
| `#234F3D` on `#F6DCB5` (Ch 09 sky) | **7.01:1** | AAA | Ch 09 chapter eyebrow |
| `#3E7A65` on `#FCF3EA` (Canvas) | **4.58:1** | AA | Subtle progress rail & non-text UI |
| `#8A5E34` on `#FCF3EA` (Canvas) | **5.13:1** | AA | Optional warm editorial accent |
| `#A32E22` on `#FFFCF7` (Surface) | **6.91:1** | AA | Inline form validation errors |
| `#1E6548` / `#8A530D` / `#1F556D` on `#FFFCF7` | **6.82 / 6.17 / 7.96:1** | AA–AAA | Success / Warning / Info states |
| `#8D8277` on `#FFFCF7` (Non-text border) | **3.67:1** | AA UI | Input border contrast (`>= 3.0:1`) |

*Note: `#F8F1DE` (the initial baseline suggestion) and `#FCF0E2` remain fully compatible with all ink and brand forest tokens (`13.45:1` / `13.50:1` for `#1F2822`, `8.25:1` for `#234F3D`). We adopt `#FCF3EA` as the primary header/canvas token because it matches the actual animation walls 4–5× more closely.*

---

## 3. Typography Hierarchy & Responsive Scaling

### 3.1 Font Family & Loading Strategy
- **Single unified typeface:** Self-hosted **`Creato Display`**.
- **Available self-hosted weights:** `400` (Regular), `500` (Medium), `700` (Bold), `900` (Black).
  - *Important constraint:* Weight **`800` (ExtraBold) is not present** in `public/fonts/`. Use **`900` (Black)** for all display/chapter headlines (`font-synthesis: none` to prevent browser faux-bolding).
- **Performance requirement:** Convert all four `.woff` files to **`.woff2`** (~30–40% smaller, < 65 KB total) and preload **`Bold` (`700`)**, **`Black` (`900`)**, and **`Medium` (`500`)** in `index.html`.
- **Line-wrapping discipline:** Apply `text-wrap: balance` on all headlines and `text-wrap: pretty` (plus non-breaking space `a&nbsp;time.` in Ch 07) on supporting copy to eliminate single-word orphans.

### 3.2 Responsive Type Scale

| Role | Element | Weight | Mobile (`360–430px`) | Tablet (`768px`) | Desktop (`1280–1920px`) | Line Height | Tracking | Colour |
|---|---|---:|---|---|---|---|---|---|
| **Hero Display** | `h1` (Ch 01 only) | 900 | `clamp(2.25rem, 9.7vw, 2.75rem)` *(36–44px)* | `clamp(2.75rem, 5.5vw, 3.375rem)` | `clamp(3rem, 4.4vw, 4.125rem)` *(48–66px)* | `1.04` mob / `1.03` desk | `-0.038em` | `--df-ink-primary` |
| **Chapter Heading** | `h2` (Ch 02–09) | 900 | `clamp(2.125rem, 9.2vw, 2.5rem)` *(34–40px)* | `clamp(2.5rem, 4.6vw, 3rem)` | `clamp(2.625rem, 3.6vw, 3.375rem)` *(42–54px)* | `1.06` mob / `1.05` desk | `-0.035em` | `--df-ink-primary` |
| **Panel Heading** | `h2` (Ch 10 narrow) | 900 | `clamp(2.125rem, 9vw, 2.4rem)` *(34–38px)* | `clamp(2.25rem, 4vw, 2.65rem)` | `clamp(2.25rem, 3vw, 2.85rem)` *(36–46px)* | `1.06` | `-0.035em` | `--df-ink-primary` |
| **Closing Headline** | `h2` (`#orientation`) | 900 | `clamp(2.125rem, 9vw, 2.5rem)` *(34–40px)* | `clamp(2.6rem, 5vw, 3.2rem)` | `clamp(2.75rem, 3.8vw, 3.625rem)` *(44–58px)* | `1.04` | `-0.035em` | `--df-ink-primary` |
| **Modal Title** | `h2` (Dialog) | 900 | `1.55rem` *(24.8px)* | `1.75rem` | `1.85rem` *(29.6px)* | `1.08` | `-0.030em` | `--df-ink-primary` |
| **Lead / Support** | `p` | 400 (500 Hero) | `1.03125rem` *(16.5px)* | `1.0625rem` *(17px)* | `1.125rem` *(18px)* | `1.55` | `-0.005em` | `--df-ink-secondary` |
| **Chapter Eyebrow** | `p` / `span` | 700 | `0.72rem` *(11.5px)* | `0.75rem` *(12px)* | `0.75rem` *(12px)* | `1.20` | `+0.10em` | `--df-brand-primary` |
| **Button Label** | `button` / `a` | 700 | `0.9375rem` *(15px)* | `0.9375rem` | `0.9375rem` *(15px)* | `1.00` | `-0.01em` | `--df-on-brand` |
| **Nav Link** | `a` | 500 | Hidden (in drawer) | `0.875rem` | `0.90rem` *(14.4px)* | `1.00` | `0` | `--df-ink-secondary` |
| **Micro / Trust Meta** | `p` / `span` | 500 | `0.78rem` *(12.5px)* | `0.8125rem` | `0.8125rem` *(13px)* | `1.45` | `0` | `--df-ink-tertiary` |

**Typography rules:**
- Comfortable reading measure: `max-width: 30ch` on mobile (`390px`), `max-width: 34ch` on desktop (`1440px`), `max-width: 15ch` on Closing Headline (`Your free 15-minute orientation.` breaks cleanly into 2 balanced lines).
- Use `font-variant-numeric: tabular-nums` on chapter counters (`01 / 10`), phone inputs, and timing labels.
- **Screen-reader spacing:** Insert a real space `" "` inside multi-line `<span className="line">` headlines so assistive technologies read `"Start where you are"` instead of `"Start whereyou are"`.

---

## 4. Spacing, Radii, Elevation & Borders

### 4.1 4px Base Spacing Scale
| Token | Value | Primary Application |
|---|---|---|
| `--df-s-1` | `4px` | Micro icon gaps, hairline offsets |
| `--df-s-2` | `8px` | Input label-to-control, eyebrow-to-headline micro spacing |
| `--df-s-3` | `12px` | Eyebrow-to-H1 (`12px`), trust line below CTA (`12px`) |
| `--df-s-4` | `16px` | Form field spacing, compact mobile nav gap, headline-to-body (`14–16px`) |
| `--df-s-5` | `20px` | Compact phone (`360px`) outer padding, modal mobile padding |
| `--df-s-6` | `24px` | **Standard mobile (`390–430px`) horizontal padding**, CTA top margin (`22–24px`), closing list gap |
| `--df-s-8` | `32px` | Modal desktop padding, tablet horizontal padding |
| `--df-s-10` | `40px` | Section inner gaps, button horizontal breathing |
| `--df-s-12` | `48px` | Primary button height (`48px`), closing section mobile padding |
| `--df-s-16` | `64px` | Desktop header height (`64px`), desktop editorial vertical spacing |
| `--df-s-20` | `80px` | Desktop closing vertical padding |
| `--df-s-24` | `96px` | Maximum desktop outer margin (`clamp(24px, 5.5vw, 96px)`) |

### 4.2 Shape (Border Radius)
- `--df-radius-xs: 6px` — Focus rings on text links, small tags
- `--df-radius-sm: 10px` — Form inputs, selects, textareas
- `--df-radius-md: 16px` — Orientation visual container (mobile), framed previews
- `--df-radius-lg: 24px` — Booking modal dialog
- `--df-radius-pill: 9999px` — All CTA buttons, header pills, active progress dot

### 4.3 Restrained Elevation & Hairlines
- **Zero drop shadows** on chapters, nav bars, text blocks, or role lists.
- **Hairline dividers (`1px solid #E4D9CE`)** separate header, clinical role rows, closing checklist/footer — inspired by Aesop & Function Health.
- **One permitted shadow token** (modal dialog only): `box-shadow: 0 24px 60px rgba(31, 40, 34, 0.14), 0 2px 6px rgba(31, 40, 34, 0.04)`.
- **Glassmorphism limit:** Header uses subtle frosted linen (`rgba(252, 243, 234, 0.90)` + `backdrop-filter: blur(8px)`) solely for text legibility when `#orientation` scrolls beneath it. Never blur decorative cards.

---

## 5. Component Specifications

### 5.1 Buttons & Interactive States
All buttons use `Creato Display` `700` Bold, `-0.01em` tracking, pill radius (`9999px`), and a smooth `180ms` color/transform transition.

| Variant | Default | Hover | Active / Pressed | Focus-Visible | Height / Padding |
|---|---|---|---|---|---|
| **Primary** | `#234F3D` fill / `#FFFCF7` text | `#193D2E` | `#132F23`, `translateY(1px)` | `0 0 0 3px #FFFCF7, 0 0 0 5px #234F3D` | `48px` (`52px` closing/modal), `0 24px` |
| **Header Compact** | `#234F3D` fill / `#FFFCF7` text | `#193D2E` | `#132F23` | Same double ring | `40px` visual (`44px` hit box on mobile), `0 16–18px` |
| **Secondary Outline** | Transparent / `1px solid #234F3D` / `#234F3D` text | `#E7EFEA` wash | `#D8E5DD` wash | Same double ring | `48px`, `0 24px` |
| **Quiet Ghost Text** | Transparent / `#1F2822` text | `#234F3D` + underline | `#132F23` | `2px solid #234F3D`, offset `3px` | `44px` min tap height, `0 8px` |
| **Disabled** | `#F4EAE0` fill / `#5E6A60` text | — | — | — | `cursor: not-allowed` |

### 5.2 Adaptive Header & Progress Hairline
- **Desktop (`>= 1024px`):** `64px` height, `clamp(32px, 5.5vw, 96px)` horizontal padding. Left: `domainfit` (`1.45–1.55rem`). Right: `Programme` · `Clinical Panel` · `Book Free 15-Min Orientation` (`40px` pill). Bottom edge: continuous **`2px` progress hairline** (`#E4D9CE` track / `#234F3D` fill scaled via `scaleX(progress)` — GPU-only, zero reflows).
- **Mobile Hero State (`< 820px`, `p <= 0.08`):** `56px` height, `24px` side padding (`20px` at `<= 375px`). Left: `domainfit` (`1.38rem`). Right: **minimalist 2-line chapter drawer button (`44×44px`)** — **NO duplicate CTA button on first paint**, giving the hero button total authority.
- **Mobile Scrolled State (`p > 0.08`):** Smoothly fades in compact **`Book Free`** pill (`36–40px` tall with `44px` invisible hit area) next to the `40–44px` chapter menu button.
- **Chapter 09 Tone Adaptation:** Smoothly tint header background toward `rgba(253, 243, 217, 0.72)` across `p = 0.84..0.91` so no pale stripe sits above the golden sunlit scene.

### 5.3 Chapter Eyebrow, Bottom Wayfinder Dock & Drawer
- **Eyebrow:** Above every headline — format `01 / 10  ·  CLINICALLY GUIDED`, uppercase `11.5–12px`, `tabular-nums`, `#234F3D`. Gives immediate clinical structure and orientation along a 10-chapter story.
- **Bottom Wayfinder Dock (Mobile `390×844`):** Quiet `20px` bottom strip inside the safe area:
  - Left: Contextual hint (`SCROLL TO EXPLORE —` on Ch 01 only; chapter duration/cue on Ch 05 `SUNDAY · 35 MIN`, etc., `#5E6A60` or `#4A3D2F` on Ch 09 sunlit floor).
  - Right: Minimal 5-group/10-dot indicator (`4px` dots, active stretched `16px` pill in `#234F3D`).
- **Desktop Side / Header Wayfinding:** Clicking the thin chapter menu or progress rail opens a clean jump list to all 10 chapters (`#top`, `#programme`, `#panel`, `#orientation`).

### 5.4 Clinical Advisory Panel Roles
- Keep `src/content/clinicalRoles.ts` free of invented names or unapproved credentials.
- Render strictly as a **quiet 2-column hairline-ruled list** (desktop) or **1–2 column compact hairline list** (mobile) beneath Ch 10 supporting copy — `0.875rem`, `#4A564D`, `1px solid #E4D9CE` dividers, zero bordered boxes or fake doctor avatars.
- Hide dev placeholder text completely in production builds.

### 5.5 Closing Orientation Section (`#orientation`) & Healthcare Footer
- Background: **`#FCF0E2` Warm Cream** (exact Δ `3.5` match from Ch 10 canvas bottom edge, zero visual seam).
- Headline: **`Your free 15-minute orientation.`** (`max-width: 15ch`, balanced 2-line break — fixes the legacy 3-line wrap).
- **3-bullet clinical clarity list** (`6px` `#234F3D` circular markers):
  1. Private 15-minute video conversation from home
  2. Understand coaching and clinical review for your week
  3. Zero payment or obligation required
- Media: `/orientation-slide.jpg` cropped cleanly (`object-position: 86% 42%`, `border-radius: 16–20px`, `1px solid #E4D9CE`, **no heavy drop shadow**).
- **Footer (`#F6EBE0` Sandstone):** `domainfit` wordmark + `"An initiative of Heracles Fitness"`, compact links (`Privacy Policy`, `Terms`, `Contact`), clinical disclaimer placeholder (once approved), and the **`Switch to static stills` / `Enable scroll animation`** button sized to **`min-height: 44px`**.

### 5.6 Booking Modal & Form Controls
- **Surface:** `#FFFCF7` Warm Paper, `border-radius: 24px`, `1px solid #E4D9CE`, `--df-shadow-modal`, `padding: 24px` mobile / `32px` desktop, `max-width: 440px`.
- **Header:** Eyebrow `FREE ONLINE SESSION`, heading `Book your 15-minute orientation`, **`44×44px` circular close button** (`×`).
- **Inputs:** `#FFFCF7` fill, **`1px solid #8D8277`** (3.67:1 non-text AA UI contrast), `10px` radius, `min-height: 48px`, `font-size: 1rem` (`16px` prevents iOS Safari zoom), placeholder `#5E6A60` (`5.54:1` contrast!).
  - **Focus state:** Border `#234F3D` + `box-shadow: 0 0 0 3px #E7EFEA`.
  - **Error state:** Border `#A32E22` + per-field `aria-invalid="true"` + linked inline `<p id="err-..." role="alert">` in `#A32E22` (`6.91:1`).
- **International readiness:** Split country-code `<select>` (`+91`, `+971`, `+44`, `+1`, etc.) + mobile input, plus city / auto-detected timezone field.
- **Submit & Fallback:** Full-width `52px` `#234F3D` pill (`Continue to WhatsApp`), followed by a quiet non-WhatsApp fallback link (`No WhatsApp? Request a direct call instead`) and privacy reassurance line (`Private & never shared`).
- **Keyboard & Focus:** Mandatory Tab/Shift+Tab focus trap inside dialog, `inert` applied to `<main>`/`<header>`/`<footer>`, `Escape` closes and restores focus to trigger button.

---

## 6. Responsive Layout Specifications

| Breakpoint Class | Target Viewports | Horizontal Pad | Header Height | Copy Placement | Illustration Strategy |
|---|---|---|---|---|---|
| **Small Phone** | `360×800` | `20px` | `56px` | Top editorial zone (`top: 90–116px`) | Lower stage (`bottom: 24–110px`), uncropped focal fit |
| **Standard Phone** | **`390×844`** *(Primary)* | **`24px`** | **`56px`** | **Top editorial zone (`top: 100–138px`)** | **Lifted lower stage closing blank void** |
| **Large Phone** | `430×932` | `24px` | `56px` | Top editorial zone (`top: 112–148px`) | Slightly larger vertical zoom (`+6–8%`), balanced dock |
| **Tablet (NEW)** | `768×1024` (Portrait) | `32px` | `60px` | Top-left editorial column (`max-width: 520px`) | Full-width bottom-anchored stage (`maxH: 62%`) |
| **Laptop** | `1280×800` | `clamp(32px, 5vw, 72px)` | `64px` | Left column (`36–39vw`, centered vertically via flexbox) | Right-aligned `16:9` stage (`maxH: 94%`) |
| **Desktop (Primary)** | **`1440×900`** | `80px` (`5.5vw`) | `64px` | Left column (`36–40%`, Ch 10 `29%`) | Full-height right stage (`maxH: 96%`, seamless edge fade) |
| **Wide Display** | `1920×1080` | `clamp(88px, 6vw, 128px)` | `64px` | Left column capped at `560px` | Right-anchored with wide linen wall continuation |

**Architectural rule (eliminates desktop hero collapse bug):** Never apply `transform: translateY(-50%)` on the same `<motion.div>` element that animates `style={{ y }}`. Position the static `.copy` wrapper with flexbox/grid alignment inside `.overlay` (`align-items: center`), and animate `y` / `opacity` exclusively on an inner `<motion.div>`.

**Mobile viewport height:** Use `100svh` for sticky stage geometry and `padding-bottom: max(20px, env(safe-area-inset-bottom))` for the bottom wayfinder dock so iOS home-indicator bars never overlap dots or scroll hints.

---

## 7. Chapter-by-Chapter Composition & Pacing Recommendations

All 10 chapters share one equal-speed linear reel (`1,149` frames, 10 equal slices) with **zero modifications to video files**. To fix the pacing defects found in `AUDIT.md`, rebalance copy windows so every chapter offers at least **`3.6%–4.5%` full-opacity reading dwell** (minimum `~560px` on `390×844`), and ensure Ch 10 exits cleanly by `p = 0.996`.

| Ch | Eyebrow Label | Headline | Desktop Placement | Mobile `390×844` Composition | Wall / Floor / Wash | Notes & Fixes |
|---:|---|---|---|---|---|---|
| **01** | `01 / 10 · Clinically Guided` | **Start where you are** *(H1)* | Left-center (inner flex motion — fixes `top: 482px` bug) + Scroll cue | `top: 100px`, single Hero CTA + trust meta, bench lifted `bottom: 28px`, dock `Scroll to explore` | `#FCF3EA` / `#F9E7CF` | No duplicate header button while `p <= 0.08`. |
| **02** | `02 / 10 · First Step` | **Free 15-minute online orientation** | Top-left (`top: 12%`) | `top: 112px`, `portraitZoom: 1.52`, `portraitY: 0.90` | `#FBF1E8` / `#F1DCC5` | Tighten preceding blank gap from `0.050` → `0.036`. |
| **03** | `03 / 10 · Personal Plan` | **One-to-one coaching for your goals** | Top-left (`top: 12%`) | `top: 118px`, `portraitZoom: 1.32`, `portraitY: 0.88` | `#FEF5EC` / `#E9D8C7` | Lift illustration gently to cut dead mid-wall space. |
| **04** | `04 / 10 · Training` | **Personalised workouts, five days a week** | Left-center | `top: 108px`, `portraitZoom: 1.85`, `portraitY: 0.94` | `#FCEFE7` / `#F7E4D4` | Keep triangle dumbbells prominent & uncropped. |
| **05** | `05 / 10 · Mental Sanctuary` | **Weekly Mental Sanctuary** | Left-center, quiet breathing room | `top: 120px`, centered mat (`h: 375px`, whole mat visible!), dock `Sunday · 35 min` | `#FBF0E6` / `#F6E5D0` | **Extend hold dwell `0.020 → 0.038`** (`472–581` + early subsampled mat frames). |
| **06** | `06 / 10 · Nutrition` | **Your kitchen, your nutrition plan** | Left-center | `top: 118px`, `portraitZoom: 1.30` (reduces right-side cabinet slicing) | `#FCF0E7` / `#FBEEDF` | Reduce `featherTop` `0.14 → 0.07` so cabinet top doesn't look misty. |
| **07** | `07 / 10 · Daily Consistency` | **Daily habit tracking** | **Bottom-left cleared band** (`bottom: 6–8%`, compact `max-width: 48%`, sitting cleanly below board & away from stickman!) | `top: 138px`, **full 4-box board + full stickman** (`w: 428px`), lifted `bottom: 146px` over floor ext `#F7E7D7` | `#FDF3EA` / `#F7E7D7` | Fixes orphan `"time."` via `a&nbsp;time.` and fixes desktop floor-line collision. |
| **08** | `08 / 10 · Accountability` | **Regular follow-ups and feedback** | Top-left (`max-width: 32vw` — clears stickman head) | `top: 136px`, `portraitZoom: 1.22`, lifted above floor ext | `#FDF3E9` / `#F8E9D9` | Keeps `TUE/WED/THU` calendar crisp and closes blank chasm. |
| **09** | `09 / 10 · Lasting Outcomes` | **Healthy and happy** | Left-center | `top: 120px`, warm continuous sky gradient (**zero white cliff!**), dock `#4A3D2F` | **`--df-sun-wash`** / `#E9C4A0` | Replaces `#FFFEFF/#FFFEEF` with directional sunlit gradient (`Δ 12.5`). |
| **10** | `10 / 10 · Clinical Oversight` | **The clinical advisory panel** | Left-center **narrow `29%` column** + ruled role list | `top: 116px`, structured role list, `w: 490px` clearing right chair bezel | `#FAEEE0` / `#FBEDE0` | **Fix exit:** fade cleanly `[0.978, 0.996]` before `#orientation` unpin; mirror `.chapter-clinical-panel` in `StillChapter`. |

**Static Mode (`?static=1` & reduced motion):** Render each static chapter using the exact same `<canvas>` crop/feather renderer (single painted frame, zero animation queue) OR matched CSS `object-position` + floor-extension bands so Ch 10 never collides with the stickman's head and mobile stills show zero hard horizontal rectangle seams.

---

## 8. Motion Principles & Text Transition Language

### 8.1 Core Motion Character
Motion should feel like **turning thick cotton editorial pages in a calm room** — weighted, unhurried, predictable, and reversible.

| Motion Role | Library / Mechanism | Parameters |
|---|---|---|
| **Scroll-linked reel** | `requestAnimationFrame` + HTML5 `<canvas>` | Linear `1:1` scroll-to-frame mapping (`1,149` frames), immediate landmark snap on jump-scrolls (fix `fi <= target` bug). |
| **Editorial text entrance** | Motion (`useTransform`, GPU `transform` + `opacity` only) | Rise `28–36px` desktop / `16–20px` mobile over `Δp ≈ 0.016`; ease **`[0.22, 1, 0.36, 1]`** (gentle exponential deceleration, zero bounce). |
| **Stagger choreography** | Linked scroll progress offsets | Eyebrow leads by `-0.004`, Line 1 (`0`), Line 2 (`+0.003`), Body (`+0.006`). Never use long time-based delays disconnected from scroll. |
| **Editorial text exit** | Motion (`useTransform`) | Gentle upward lift (`-18px` mob / `-28px` desk) + opacity fade over `Δp ≈ 0.014`; ease **`[0.32, 0, 0.67, 0]`**. Fully gone before morph midpoint. |
| **UI micro-interactions** | Pure CSS transitions | Hover/active colour `180ms ease`; mobile scrolled header pill fade `240ms cubic-bezier(0.22, 1, 0.36, 1)`. |
| **Booking modal** | `AnimatePresence` | Backdrop `200ms`; sheet `280ms` (`opacity: 0→1`, `y: 20→0`, `scale: 0.985→1`), ease `[0.22, 1, 0.36, 1]`. |
| **Reduced motion** | OS media query default | Respect `prefers-reduced-motion: reduce` by defaulting to `staticMode = true` (`StillChapter` single-frame calm fades), while keeping `"Enable scroll animation"` opt-in available. |

**Strict prohibitions:** No bouncy spring overshoots, no rotating/skewing text, no parallax fighting canvas motion, no flashing progress bars, no auto-playing audio or unsolicited popups, and zero layout-property (`top`, `height`, `margin`) animations during scroll.

---

## 9. Accessibility Standards (WCAG 2.1 AA Minimum)

1. **Heading & landmark hierarchy:** Exactly **one `<h1>`** (Chapter 01 Hero `"Start where you are"`), `<h2>` for Chapters 02–10 and `#orientation`. Single `<header>`, `<nav>`, `<main>`, `<footer>`, plus skip link (`48px` accessible focus banner).
2. **Active-only overlay exposure:** Inactive `ChapterOverlay` layers (`opacity === 0`) MUST receive `aria-hidden="true"` and `inert` so screen readers never read 10 overlapping headings at once.
3. **Colour contrast:** Every active text pair passes `>= 4.5:1` (`>= 7.0:1` for primary body/actions); all input borders pass `>= 3.0:1` (`#8D8277` = `3.67:1`).
4. **Touch targets:** Minimum **`44×44px`** clickable area on mobile header menu button, close `×` button, footer static toggle, and secondary links; **`48–52px`** on all primary CTAs and form inputs.
5. **Modal keyboard discipline:** Full `Tab` / `Shift+Tab` focus trap, background `inert`, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, `Escape` dismissal, focus restoration to invoking button.
6. **Form semantics:** Explicit `<label htmlFor>`, `autoComplete`, per-field inline errors using `aria-invalid` + `aria-describedby` + `role="alert"`, international phone formatting, non-WhatsApp fallback.
7. **Reduced motion:** Honor `prefers-reduced-motion: reduce` automatically on first load (replacing `<MotionConfig reducedMotion="never">`).
8. **Concatenation hygiene:** Real spaces between stacked headline `<span>` lines so copy-paste and screen readers preserve word boundaries.

---

## 10. Visual Design Preview & Rendered Captures

Open the standalone interactive preview directly in any browser (zero build step, zero changes to production code):
- **Live Isolated HTML Preview:** [design-preview/index.html](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/design-preview/index.html)

**Verified Rendered Band Screenshots (Playwright @ `1440px`, all 4 `Creato Display` weights loaded):**
- Cover & Logo Lockups: [preview-01-cover.png](file:///C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/design-preview-shots/preview-01-cover.png)
- Colour Palette & Frame Calibration Proof: [preview-02-palette.png](file:///C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/design-preview-shots/preview-02-palette.png)
- Typography Specimen: [preview-03-type.png](file:///C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/design-preview-shots/preview-03-type.png)
- Components, Headers & Booking Modal: [preview-04-components.png](file:///C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/design-preview-shots/preview-04-components.png)
- Desktop `1440×900` Compositions: [preview-05-desktop.png](file:///C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/design-preview-shots/preview-05-desktop.png)
- Mobile Exact `390×844` Phone Frames: [preview-06-mobile.png](file:///C:/Users/ASHIK/.gemini/antigravity/brain/55c0c224-bc10-4cd3-80a4-c91cf2677530/scratch/design-preview-shots/preview-06-mobile.png)

---

## 11. Implementation Handoff Checklist (Next Phase — Do Not Execute Yet)

1. Approve final palette (`#FCF3EA` / `#FCF0E2` / `#234F3D` / `#1F2822`), CTA phrasing (`Book Free 15-Min Orientation`), and brand casing (`domainfit`).
2. Supply approved clinical advisory role names for [clinicalRoles.ts](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/src/content/clinicalRoles.ts) plus legal links / non-WhatsApp contact fallback for the footer & modal.
3. Combine this design system with **Phase 1 technical hardening** from [AUDIT.md](file:///c:/Users/ASHIK/Desktop/DR.RAGESH%20S/AUDIT.md) (WebP derivative build pipeline, dead-asset archiving, landmark bug fix, WOFF2 font conversion, `prefers-reduced-motion`, modal focus trap, hero flex centering, Ch 09 sun wash, Ch 10 exit & static-mode parity).
